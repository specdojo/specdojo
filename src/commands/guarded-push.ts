import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import type { Command } from "commander";
import { AGENT_ROLE_ENV } from "../shared/agent-role.js";
import { CrossProcessMutex } from "../shared/cross-process-lock.js";
import { gitEnvironment } from "../shared/git-environment.js";
import { registerLifecyclePoolPath } from "../register/lifecycle-lock.js";
import { gitExecutionPath, runGitChild } from "./git.js";

export type GuardedPushOptions = {
  project: string;
  branch?: string;
  remote?: string;
  expect?: string;
  dryRun?: boolean;
  cwd?: string;
};

function assertBranch(project: string, branch: string): void {
  if (
    branch !== `project/${project}/develop` &&
    !(branch.startsWith(`feature/${project}/`) && branch.length > `feature/${project}/`.length)
  ) {
    throw new Error(`Branch outside guarded-push scope: ${branch}`);
  }
  // Reject refspecs and option-like input before invoking Git. Git checks the remaining syntax.
  if (
    /[\s:+*?\[\\~^]/u.test(branch) ||
    [...branch].some((character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127)
  ) {
    throw new Error(`Invalid branch: ${branch}`);
  }
}

function git(cwd: string, args: string[], input?: string): string {
  const result = spawnSync("git", ["--no-replace-objects", ...args], {
    cwd,
    env: gitEnvironment(),
    encoding: "utf8",
    input,
    stdio: [input === undefined ? "ignore" : "pipe", "pipe", "pipe"],
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    // Remote URLs can contain credentials; do not echo Git's stderr or the arguments.
    throw new Error(`guarded-push: git ${args[0]} failed (exit ${result.status})`);
  }
  return result.stdout.trim();
}

function pushEndpoint(root: string, remote: string): string {
  const urls = git(root, ["remote", "get-url", "--push", "--all", remote]).split(/\r?\n/u);
  if (urls.length !== 1 || !urls[0]) {
    throw new Error("guarded-push requires exactly one push URL for the named remote");
  }
  const url = urls[0];
  // A local path must not be interpreted as another configured remote name by `push`.
  return /^[a-z][a-z0-9+.-]*:\/\//iu.test(url) || /^[^/]+:/u.test(url) ? url : resolve(root, url);
}

const COMMIT_ID = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/u;
const SHOWN_BASE_BRANCHES = 5;

function fetchObjects(root: string, endpoint: string, commits: string[]): void {
  // Fetch objects only, never remote-tracking refs or FETCH_HEAD. This also handles stale
  // tracking refs and a push URL different from the fetch URL, including during dry-run.
  git(root, [
    "fetch",
    "--no-tags",
    "--no-recurse-submodules",
    "--no-write-fetch-head",
    "--no-auto-maintenance",
    "--",
    endpoint,
    ...commits,
  ]);
}

type RemoteHead = { name: string; commit: string };

function remoteHeads(root: string, endpoint: string): RemoteHead[] {
  const advertisement = git(root, ["ls-remote", "--refs", "--heads", "--", endpoint]);
  if (!advertisement) return [];
  return advertisement
    .split(/\r?\n/u)
    .map((line) => {
      const [commit, ref, ...rest] = line.split("\t");
      if (
        rest.length > 0 ||
        !commit ||
        !COMMIT_ID.test(commit) ||
        !ref?.startsWith("refs/heads/") ||
        ref.length === "refs/heads/".length
      ) {
        throw new Error("Unexpected remote branch advertisement");
      }
      return { name: ref.slice("refs/heads/".length), commit };
    })
    .sort((left, right) => (left.name < right.name ? -1 : left.name > right.name ? 1 : 0));
}

function missingCommits(root: string, commits: string[]): string[] {
  const output = git(
    root,
    ["cat-file", "--batch-check=%(objectname) %(objecttype)"],
    `${commits.join("\n")}\n`,
  );
  const present = new Set(
    output
      .split(/\r?\n/u)
      .filter((line) => line.endsWith(" commit"))
      .map((line) => line.slice(0, line.indexOf(" "))),
  );
  return commits.filter((commit) => !present.has(commit));
}

/**
 * For a branch the remote does not have yet, count only commits that no remote branch
 * contains, and name the remote branches used as the base.
 */
function newBranchRange(
  root: string,
  endpoint: string,
  remote: string,
  tip: string,
): { range: string; count: string } {
  const heads = remoteHeads(root, endpoint);
  if (heads.length === 0) {
    return {
      range: `(new branch) ${tip}; ${remote} has no branches, so the full history is counted`,
      count: git(root, ["rev-list", "--count", tip, "--"]),
    };
  }
  const bases = [...new Set(heads.map((head) => head.commit))];
  const missing = missingCommits(root, bases);
  if (missing.length > 0) fetchObjects(root, endpoint, missing);
  const count = git(root, ["rev-list", "--count", tip, "--not", ...bases, "--"]);
  const names = heads.slice(0, SHOWN_BASE_BRANCHES).map((head) => head.name);
  const more = heads.length - names.length;
  const listed = `${names.join(", ")}${more > 0 ? `, +${more} more` : ""}`;
  const noun = heads.length === 1 ? "branch" : "branches";
  return {
    range: `(new branch) ${tip}, excluding commits on ${heads.length} ${remote} ${noun} (${listed})`,
    count,
  };
}

export async function runGuardedPush(options: GuardedPushOptions): Promise<number> {
  // Check before even resolving cwd/config/locks, and before the first Git process.
  if (Object.hasOwn(process.env, AGENT_ROLE_ENV)) {
    throw new Error("guarded-push is forbidden during executor/reporter execution");
  }
  if (!/^[a-z0-9][a-z0-9-]*$/u.test(options.project)) {
    throw new Error("guarded-push requires an explicit project ID");
  }
  const remote = options.remote ?? "origin";
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._/-]*$/u.test(remote)) {
    throw new Error("guarded-push requires a named remote, not a URL or Git options");
  }
  if (options.branch !== undefined) assertBranch(options.project, options.branch);
  if (options.expect !== undefined && !COMMIT_ID.test(options.expect)) {
    throw new Error(
      "guarded-push --expect requires a full lowercase commit SHA (40 or 64 hex digits)",
    );
  }
  const root = git(options.cwd ?? process.cwd(), ["rev-parse", "--show-toplevel"]);
  const executionPath = gitExecutionPath(root, options.project);
  const mutex = new CrossProcessMutex(
    registerLifecyclePoolPath(executionPath),
    { actor: "specdojo-guarded-push", label: "guarded push" },
    {
      onWait: () =>
        process.stderr.write("Waiting for the exec-lifecycle lock held by another operation\n"),
    },
  );
  return mutex.runExclusive(async () => {
    const branch = options.branch ?? git(root, ["symbolic-ref", "--quiet", "--short", "HEAD"]);
    assertBranch(options.project, branch);
    const ref = `refs/heads/${branch}`;
    git(root, ["check-ref-format", ref]);
    const tip = git(root, ["rev-parse", "--verify", `${ref}^{commit}`]);
    if (options.expect !== undefined && options.expect !== tip) {
      const count =
        missingCommits(root, [options.expect]).length === 0
          ? git(root, ["rev-list", "--count", `${options.expect}...${tip}`, "--"])
          : "unavailable (expected commit is not present locally)";
      throw new Error(
        `guarded-push tip mismatch\nExpected: ${options.expect}\nActual: ${tip}\nCommits between (symmetric difference): ${count}`,
      );
    }
    const endpoint = pushEndpoint(root, remote);
    const advertisement = git(root, ["ls-remote", "--refs", "--heads", "--", endpoint, ref]);
    const entries = advertisement ? advertisement.split(/\r?\n/u) : [];
    if (entries.length > 1 || (entries.length === 1 && entries[0].split("\t")[1] !== ref)) {
      throw new Error("Unexpected remote branch advertisement");
    }
    const base = entries[0]?.split("\t")[0];
    if (base) {
      if (!COMMIT_ID.test(base)) {
        throw new Error("Invalid remote commit ID");
      }
      fetchObjects(root, endpoint, [base]);
      const check = spawnSync(
        "git",
        ["--no-replace-objects", "merge-base", "--is-ancestor", base, tip],
        {
          cwd: root,
          env: gitEnvironment(),
          stdio: "ignore",
        },
      );
      if (check.error) throw check.error;
      if (check.status !== 0) throw new Error("guarded-push refuses a non-fast-forward push");
    }
    const { range, count } = base
      ? {
          range: `${base}..${tip}`,
          count: git(root, ["rev-list", "--count", `${base}..${tip}`, "--"]),
        }
      : newBranchRange(root, endpoint, remote, tip);
    process.stdout.write(
      `Branch: ${branch}\nRemote: ${remote}\nRange: ${range}\nCommits: ${count}\n`,
    );
    if (options.dryRun) {
      process.stdout.write(`Tip: ${tip}\nDry run: nothing pushed\n`);
      return 0;
    }
    // Pin the checked commit and destination. Using the resolved URL avoids remote.*.push /
    // mirror / receivepack; explicit flags suppress configured tag/submodule side pushes.
    // Ordinary Git/server fast-forward checks reject concurrent incompatible remote updates.
    return runGitChild(
      [
        "--no-replace-objects",
        "push",
        "--no-force",
        "--no-follow-tags",
        "--recurse-submodules=no",
        "--",
        endpoint,
        `${tip}:${ref}`,
      ],
      root,
      true,
    );
  });
}

export function registerGuardedPushCommand(program: Command): void {
  program
    .command("guarded-push")
    .allowExcessArguments(false)
    .description("Push one project develop/feature branch without rewriting remote history")
    .requiredOption("--project <id>", "Project whose branch scope and lifecycle lock are used")
    .option("--branch <branch>", "Local and remote branch (defaults to current branch)")
    .option("--remote <name>", "Configured remote with exactly one push URL", "origin")
    .option("--expect <sha>", "Refuse to push unless the local tip equals this full commit SHA")
    .option("--dry-run", "Check and display the range without pushing")
    .action(async (options: GuardedPushOptions) => {
      try {
        process.exitCode = await runGuardedPush(options);
      } catch (error) {
        process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
        process.exitCode = 1;
      }
    });
}
