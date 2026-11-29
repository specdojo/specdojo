import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { gitEnvironment } from "../../../../src/shared/git-environment.js";

const hookPath = join(process.cwd(), "templates/lefthook/tools/specdojo-pre-commit.mjs");
const tempDirs: string[] = [];

function git(cwd: string, args: string[]): void {
  const result = spawnSync("git", args, { cwd, env: gitEnvironment(), encoding: "utf8" });
  expect(result.status, result.stderr).toBe(0);
}

function createRepo(branch: string, projectConfig: Record<string, unknown> | undefined): string {
  const repoRoot = mkdtempSync(join(tmpdir(), "specdojo-pre-commit-hook-"));
  tempDirs.push(repoRoot);
  git(repoRoot, ["init", "-q", "-b", branch]);
  if (projectConfig) {
    mkdirSync(join(repoRoot, ".specdojo"));
    writeFileSync(
      join(repoRoot, ".specdojo/specdojo.config.json"),
      JSON.stringify({
        version: 1,
        projects: {
          "prj-0001": {
            project_register_path: "register",
            catalog_path: "catalog",
            ...projectConfig,
          },
        },
      }),
      "utf8",
    );
  }
  for (const file of ["register/pjr-0001.md", "catalog/dct-a.yaml"]) {
    mkdirSync(join(repoRoot, dirname(file)), { recursive: true });
    writeFileSync(join(repoRoot, file), "x\n", "utf8");
  }
  git(repoRoot, ["add", "."]);
  return repoRoot;
}

function runHook(repoRoot: string, command: string) {
  const result = spawnSync(process.execPath, [hookPath, command], {
    cwd: repoRoot,
    env: gitEnvironment(),
    encoding: "utf8",
  });
  return { status: result.status, stdout: result.stdout };
}

afterEach(() => {
  for (const dir of tempDirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

describe("specdojo-pre-commit register sync branch skip", () => {
  it.each(["register-build", "catalog-validate"])(
    "skips %s on the default sync branch",
    (command) => {
      const repoRoot = createRepo("project/prj-0001/sync/register", { sync: { enabled: true } });

      const actual = runHook(repoRoot, command);

      expect(actual.status).toBe(0);
      expect(actual.stdout).toContain(`skipped ${command}`);
    },
  );

  it("skips on a sync branch renamed in the configuration", () => {
    const repoRoot = createRepo("custom/events", {
      sync: { enabled: true, branches: { "exec-events": { branch: "custom/events" } } },
    });

    expect(runHook(repoRoot, "register-build").stdout).toContain("skipped register-build");
  });

  it("skips on the legacy register_sync branch", () => {
    const repoRoot = createRepo("project/prj-0001/register", { register_sync: { enabled: true } });

    expect(runHook(repoRoot, "catalog-validate").stdout).toContain("skipped catalog-validate");
  });

  it.each(["develop", "feature/prj-0001/x"])("still runs the checks on %s", (branch) => {
    const repoRoot = createRepo(branch, { sync: { enabled: true } });

    const actual = runHook(repoRoot, "register-build");

    expect(actual.stdout).not.toContain("skipped register-build");
    expect(actual.stdout).toContain("unavailable");
  });

  it("still runs the checks when the configuration is missing", () => {
    const repoRoot = createRepo("project/prj-0001/sync/register", undefined);

    expect(runHook(repoRoot, "register-build").stdout).not.toContain("skipped register-build");
  });
});
