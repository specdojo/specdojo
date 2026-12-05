import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { dump } from "js-yaml";
import { runGrade, type GradeRunOptions } from "../../../src/grade/run.js";
import { gitOutput } from "../../../src/shared/git.js";
import { mergeWorktreeIntoCurrent } from "../../../src/exec/worktree-ops-merge.js";
import { withExecLifecycleMutex } from "../../../src/exec/run/schedule-task.js";
import {
  GRADE_RUN_DOCUMENT,
  GRADE_RUN_MARKERS,
  writeGradeRunFixture,
} from "../../helpers/grade-run-fixture.js";

const originalCwd = process.cwd();
let root: string;
let workspace: string;
const git = (cwd: string, ...args: string[]) => gitOutput(cwd, args).trim();
const request: GradeRunOptions = {
  target: "deliverable",
  project: "test",
  paths: [GRADE_RUN_DOCUMENT],
  runId: "commit-test",
  commit: true,
};
const executePlan = vi.fn(async () => ({
  actor: "grader",
  command: "test",
  execution: {
    result: "success" as const,
    exitCode: 0,
    stdout: `${GRADE_RUN_MARKERS}[DONE_CRITERIA]\nDC-001: satisfied: Content verified.\n[END DONE_CRITERIA]\n`,
    stderr: "",
  },
}));
const runtime = { executePlan, resolveActor: () => "grader" };

beforeEach(() => {
  workspace = mkdtempSync(join(tmpdir(), "specdojo-grade-commit-"));
  root = join(workspace, "repo");
  mkdirSync(root);
  writeGradeRunFixture(root);
  writeFileSync(join(root, ".gitignore"), "execution/grade/generated/\n");
  writeFileSync(
    join(root, "catalog/dct-docs.yaml"),
    dump({
      id: "test:dct-docs",
      type: "catalog",
      status: "draft",
      rulebook: "none",
      base_path: ".",
      groups: [
        {
          title: "Documents",
          deliverables: [
            {
              local_id: "example-rulebook",
              name: "Document",
              kind: "document",
              path: GRADE_RUN_DOCUMENT,
              done_criteria: [{ text: "Content verified", roles: ["QE"], viewpoint: "vp-content" }],
            },
          ],
        },
      ],
    }),
  );
  git(root, "init");
  git(root, "add", ".");
  git(root, "commit", "-m", "initial");
  process.chdir(root);
  executePlan.mockClear();
});
afterEach(() => {
  process.chdir(originalCwd);
  vi.restoreAllMocks();
  rmSync(workspace, { recursive: true, force: true });
});

describe("grade run --commit", () => {
  it.each([false, true])(
    "waits for integration and rechecks the subject (changed: %s)",
    async (changed) => {
      const path = join(workspace, "exec");
      const branch = "exec/test";
      git(root, "worktree", "add", "-b", branch, path);
      writeFileSync(join(path, "executor.txt"), "executor output\n");
      if (changed)
        writeFileSync(
          join(path, GRADE_RUN_DOCUMENT),
          `${readFileSync(join(path, GRADE_RUN_DOCUMENT), "utf8")}\nChanged.\n`,
        );
      git(path, "add", ".");
      git(path, "commit", "-m", "executor output");
      writeFileSync(join(root, "unrelated.txt"), "staged\n");
      git(root, "add", "unrelated.txt");
      writeFileSync(join(root, "unrelated.txt"), "working\n");
      const index = git(root, "diff", "--cached", "--binary");
      let unlock!: () => void;
      let acquired!: () => void;
      let waited!: () => void;
      const gate = new Promise<void>((resolve) => {
        unlock = resolve;
      });
      const held = new Promise<void>((resolve) => {
        acquired = resolve;
      });
      const waiting = new Promise<void>((resolve) => {
        waited = resolve;
      });
      vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
        if (String(chunk).includes("grade commit: waiting")) waited();
        return true;
      });
      const executionPath = join(root, "execution");
      const integration = withExecLifecycleMutex(undefined, executionPath, {
        actor: "runner",
        label: "integrate",
      }).runExclusive(async () => {
        acquired();
        await gate;
        await mergeWorktreeIntoCurrent({
          context: { repoRoot: root, executionPath, schedulePath: join(root, "schedule") },
          worktree: { path, branch, name: "test", created: true },
          taskId: "T-test",
        });
      });
      await held;
      const grading = runGrade(request, runtime);
      try {
        await Promise.race([
          waiting,
          grading.then(() => {
            throw new Error("grade bypassed lifecycle lock");
          }),
        ]);
        expect(executePlan).toHaveBeenCalledTimes(1);
        expect(existsSync(join(root, "execution/grade/results"))).toBe(false);
      } finally {
        unlock();
      }
      await integration;
      if (changed) {
        await expect(grading).rejects.toThrow("grading context changed");
        expect(git(root, "log", "-1", "--format=%s")).not.toBe("chore(grade): record commit-test");
      } else {
        await grading;
        const committed = git(
          root,
          "diff-tree",
          "--no-commit-id",
          "--name-only",
          "-r",
          "HEAD",
        ).split("\n");
        expect(committed).toHaveLength(2);
        expect(committed.some((file) => file.startsWith("execution/grade/results/"))).toBe(true);
        expect(committed.some((file) => file.startsWith("execution/grade/criteria/"))).toBe(true);
        expect(git(root, "log", "-1", "--format=%s")).toBe("chore(grade): record commit-test");
      }
      expect(git(root, "diff", "--cached", "--binary")).toBe(index);
      expect(readFileSync(join(root, "unrelated.txt"), "utf8")).toBe("working\n");
    },
  );

  it("keeps default output uncommitted and can commit it on resume without another evaluation", async () => {
    const head = git(root, "rev-parse", "HEAD");
    await runGrade({ ...request, commit: false }, runtime);
    expect(git(root, "rev-parse", "HEAD")).toBe(head);
    await runGrade(request, runtime);
    expect(executePlan).toHaveBeenCalledTimes(1);
    expect(git(root, "log", "-1", "--format=%s")).toBe("chore(grade): record commit-test");
    const committed = git(root, "rev-parse", "HEAD");
    await runGrade(request, runtime);
    expect(git(root, "rev-parse", "HEAD")).toBe(committed);
  });

  it.each(["pre-commit", "commit-msg"])(
    "preserves both sidecars and the original index after %s rejects a commit, then resumes",
    async (hookName) => {
      writeFileSync(join(root, "unrelated.txt"), "staged\n");
      git(root, "add", "unrelated.txt");
      writeFileSync(join(root, "unrelated.txt"), "working\n");
      const index = git(root, "diff", "--cached", "--binary");
      const head = git(root, "rev-parse", "HEAD");
      const hook = join(root, ".git/hooks", hookName);
      writeFileSync(hook, "#!/bin/sh\necho intentional-grade-failure >&2\nexit 1\n");
      chmodSync(hook, 0o755);
      await expect(runGrade(request, runtime)).rejects.toThrow("intentional-grade-failure");
      expect(git(root, "rev-parse", "HEAD")).toBe(head);
      expect(git(root, "diff", "--cached", "--binary")).toBe(index);
      expect(readFileSync(join(root, "unrelated.txt"), "utf8")).toBe("working\n");
      const untracked = git(
        root,
        "ls-files",
        "--others",
        "--exclude-standard",
        "execution/grade",
      ).split("\n");
      expect(untracked).toEqual([
        expect.stringMatching(/^execution\/grade\/criteria\/.*-done-criteria\.yaml$/),
        expect.stringMatching(/^execution\/grade\/pipeline\/.*\.json$/),
        expect.stringMatching(/^execution\/grade\/results\/.*\.yaml$/),
      ]);
      // A rejected commit also leaves retry state; only criteria and results are commit targets.
      const pipeline = untracked[1]!;
      expect(JSON.parse(readFileSync(join(root, pipeline), "utf8"))).toMatchObject({
        document: GRADE_RUN_DOCUMENT,
        last_run_id: request.runId,
        stage_failed: 1,
        consecutive_failures: 1,
      });
      const sidecars = [untracked[0]!, untracked[2]!];
      const contents = sidecars.map((file) => readFileSync(join(root, file), "utf8"));
      expect(contents[0]).toContain("Content verified");
      expect(contents[1]).toContain("graded_by: grader");
      rmSync(hook);
      await runGrade(request, runtime);
      expect(executePlan).toHaveBeenCalledTimes(1);
      expect(
        git(root, "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD").split("\n"),
      ).toEqual(sidecars);
      expect(sidecars.map((file) => gitOutput(root, ["show", `HEAD:${file}`]))).toEqual(contents);
      expect(existsSync(join(root, pipeline))).toBe(false);
      expect(git(root, "ls-files", "--others", "--exclude-standard", "execution/grade")).toBe("");
      expect(git(root, "diff", "--cached", "--binary")).toBe(index);
      expect(readFileSync(join(root, "unrelated.txt"), "utf8")).toBe("working\n");
    },
  );
});
