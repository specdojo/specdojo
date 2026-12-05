import { describe, expect, it } from "vitest";
import {
  emptyExecutorRunFailure,
  executorOutcomeFailure,
  knownNoOutputLines,
  noProductChangeWarnings,
  targetedProductRepos,
  toolPermissionDenials,
} from "../../../src/exec/executor-outcome-checks.js";

const OPENCODE_DENIAL =
  'Error: The user has specified a rule which prevents you from using this specific tool call. {"permission":"external_directory","action":"deny","pattern":"*"}';

function plan(frontmatter: string[], body: string): string {
  return [
    "---",
    "specdojo:",
    "  task_id: PJR-AB12",
    "  mode: edit",
    ...frontmatter,
    "---",
    "",
    "# Edit Plan",
    "",
    body,
    "",
  ].join("\n");
}

describe("toolPermissionDenials", () => {
  it("returns each distinct opencode and Claude Code denial line once", () => {
    const output = [
      OPENCODE_DENIAL,
      OPENCODE_DENIAL,
      "Permission to use Edit has been denied.",
      "Claude requested permissions to write to /tmp/x, but you haven't granted it yet.",
    ].join("\n");

    expect(toolPermissionDenials(output)).toEqual([
      OPENCODE_DENIAL,
      "Permission to use Edit has been denied.",
      "Claude requested permissions to write to /tmp/x, but you haven't granted it yet.",
    ]);
  });

  it("ignores shell permission errors and the report envelope", () => {
    const output = [
      "bash: ./run.sh: Permission denied",
      `<specdojo_executor_evidence>{"final_message":"${OPENCODE_DENIAL.replaceAll('"', "'")}"}</specdojo_executor_evidence>`,
    ].join("\n");

    expect(toolPermissionDenials(output)).toEqual([]);
  });
});

describe("targetedProductRepos", () => {
  it("detects a product target in the plan frontmatter targets", () => {
    const content = plan(["  targets:", "    - app2:docs/a.md"], "本文");

    expect(targetedProductRepos({ productNames: ["app1", "app2"], plan: content })).toEqual([
      "app2",
    ]);
  });

  it("detects a product target in the register hints", () => {
    const content = plan([], "本文");

    expect(
      targetedProductRepos({
        productNames: ["app1"],
        plan: content,
        hints: ["app1:src/a.ts"],
      }),
    ).toEqual(["app1"]);
  });

  it("detects a <repo>:<path> reference in the plan body", () => {
    const content = plan([], "- `app1:src/feature.ts` の不具合を直す");

    expect(targetedProductRepos({ productNames: ["app1", "app2"], plan: content })).toEqual([
      "app1",
    ]);
  });

  it("does not count a repository name followed by a description or a qualified id", () => {
    const content = plan([], "- app1: 説明だけ\n- [[test:app1:doc]] と myapp1:src/a.ts");

    expect(targetedProductRepos({ productNames: ["app1"], plan: content })).toEqual([]);
  });

  it("does not read the body of an approach plan", () => {
    const content = plan(["  approach: sample-authoring"], "手本 `app1:src/feature.ts`");

    expect(targetedProductRepos({ productNames: ["app1"], plan: content })).toEqual([]);
  });
});

describe("executorOutcomeFailure", () => {
  it("returns undefined without denials or unchanged targeted products", () => {
    expect(
      executorOutcomeFailure({ output: "done", unchangedTargetedRepos: [], resumeHint: "resume" }),
    ).toBeUndefined();
  });

  it("puts the missing product changes first and names the denial and the next action", () => {
    const reason = executorOutcomeFailure({
      output: OPENCODE_DENIAL,
      unchangedTargetedRepos: ["app1"],
      resumeHint: "specdojo exec run --resume",
    });

    expect(reason).toMatch(/^no product changes in app1 although the plan targets it; /u);
    expect(reason).toContain("1 tool permission denial(s) in executor output");
    expect(reason).toContain("executor reported complete; next: specdojo exec run --resume");
  });
});

describe("noProductChangeWarnings", () => {
  it("lists waiting register items and blocked tasks whose reason has the marker", () => {
    const lines = noProductChangeWarnings({
      registerItems: [
        { id: "PJR-ZZ99", status: "waiting", blockReason: "no product changes in app1" },
        { id: "PJR-AA11", status: "review", blockReason: "no product changes in app1" },
        { id: "PJR-BB22", status: "waiting", blockReason: "rate limit reached" },
      ],
      tasks: [
        { taskId: "T-1", state: "blocked", lastMsg: "no product changes in app2" },
        { taskId: "T-2", state: "doing", lastMsg: "no product changes in app2" },
      ],
    });

    expect(lines).toEqual([
      "PJR-ZZ99 (register, waiting): no product changes in app1",
      "T-1 (blocked): no product changes in app2",
    ]);
  });
});

describe("emptyExecutorRunFailure", () => {
  const AGY_STDERR =
    'jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied';
  const HINT = "specdojo exec run --register PJR-AB12 --worktree --resume --resume-from executor";

  it("rejects an edit run without changes or final message and quotes the known stderr", () => {
    const reason = emptyExecutorRunFailure({
      mode: "edit",
      evidence: { changes: [], attempt_changes: [], final_message: "" },
      stderr: `loading\n${AGY_STDERR}\n`,
      resumeHint: HINT,
    });

    expect(reason).toBe(
      "executor produced no changes and no output (0 changed files, empty final_message); " +
        `provider stderr: ${AGY_STDERR}; next: ${HINT}`,
    );
  });

  it("states that no known stderr was found when the provider printed none", () => {
    const reason = emptyExecutorRunFailure({
      mode: undefined,
      evidence: { changes: [], final_message: "  " },
      stderr: "",
      resumeHint: HINT,
    });

    expect(reason).toMatch(
      /^executor produced no changes and no output .*; no known provider stderr; next: /u,
    );
  });

  it("passes a run whose final message explains that nothing needed to change", () => {
    const reason = emptyExecutorRunFailure({
      mode: "edit",
      evidence: { changes: [], final_message: "変える必要が無かった。" },
      stderr: AGY_STDERR,
      resumeHint: HINT,
    });

    expect(reason).toBeUndefined();
  });

  it("passes a run that changed files during this attempt", () => {
    const reason = emptyExecutorRunFailure({
      mode: "edit",
      evidence: {
        changes: [],
        attempt_changes: [{ path: "docs/a.md", status: " M" }],
        final_message: "",
      },
      stderr: "",
      resumeHint: HINT,
    });

    expect(reason).toBeUndefined();
  });

  it("uses the attempt delta, not changes left by an earlier attempt", () => {
    const reason = emptyExecutorRunFailure({
      mode: "edit",
      evidence: {
        changes: [{ path: "docs/a.md", status: " M" }],
        attempt_changes: [],
        final_message: "",
      },
      stderr: "",
      resumeHint: HINT,
    });

    expect(reason).toMatch(/^executor produced no changes and no output/u);
  });

  it("does not apply to review runs", () => {
    const reason = emptyExecutorRunFailure({
      mode: "review",
      evidence: { changes: [], final_message: "" },
      stderr: "",
      resumeHint: HINT,
    });

    expect(reason).toBeUndefined();
  });
});

describe("knownNoOutputLines", () => {
  it("returns distinct agy no-output lines and ignores unrelated stderr", () => {
    const line = "jetski: no output produced — auto-denied";

    expect(knownNoOutputLines(`warning: slow\n${line}\n${line}\n`)).toEqual([line]);
    expect(knownNoOutputLines("Error: permission denied\n")).toEqual([]);
  });
});
