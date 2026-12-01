import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  applyRunDirectoryShortening,
  formatRunDirectoryShortening,
  planRunDirectoryShortening,
} from "../../../src/exec/shorten-run-dirs.js";
import { validateRunRecordLayout } from "../../../src/exec/validate-records.js";
import { findRunRecord, resolveRunRecordRef } from "../../../src/shared/run-records.js";

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

const LEGACY = "pjr-ab12-20261130T134900Z-6fa94ebb";
const SHORT = "20261130T134900Z-6fa94ebb";

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "specdojo-shorten-run-dirs-"));
  roots.push(root);
  const executionPath = join(root, "execution");
  const write = (relativePath: string, content: string) => {
    const path = join(executionPath, relativePath);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content, "utf8");
  };
  const read = (relativePath: string) => readFileSync(join(executionPath, relativePath), "utf8");
  const legacyRef = `execution/runs/register/PJR-AB12/${LEGACY}`;
  write(
    `runs/register/PJR-AB12/${LEGACY}/plan.md`,
    `---\nspecdojo:\n  task_id: PJR-AB12\n---\n\n- result: \`${legacyRef}/result.md\`\n`,
  );
  write(`runs/register/PJR-AB12/${LEGACY}/result.md`, "---\nspecdojo:\n  task_id: PJR-AB12\n---\n");
  write(
    `runs/register/PJR-AB12/${LEGACY}/evidence.json`,
    `${JSON.stringify({ log_refs: [{ path: `${legacyRef}/executor.log` }] }, null, 2)}\n`,
  );
  write(`runs/register/PJR-AB12/${LEGACY}/executor.log`, `wrote ${legacyRef}/result.md\n`);
  write(
    "exec/events/PJR-AB12.json",
    `{"result_ref":"runs/register/PJR-AB12/${LEGACY}/result.md"}\n`,
  );
  // A run named only by its task ID has nothing to drop and stays where it is.
  write("runs/schedule/T-TEST-doc-010/T-TEST-doc-010/plan.md", "---\n---\n");
  write("runs/schedule/T-TEST-doc-010/T-TEST-doc-010/result.md", "---\n---\n");
  return { root, executionPath, read };
}

describe("planRunDirectoryShortening", () => {
  it("plans the short directory and reference updates without writing", () => {
    const f = fixture();

    const plan = planRunDirectoryShortening(f.root, f.executionPath);

    expect(plan.moves).toEqual([
      {
        from: `execution/runs/register/PJR-AB12/${LEGACY}`,
        to: `execution/runs/register/PJR-AB12/${SHORT}`,
      },
    ]);
    expect(plan.updates.map((update) => update.path).sort()).toEqual([
      "execution/exec/events/PJR-AB12.json",
      `execution/runs/register/PJR-AB12/${LEGACY}/evidence.json`,
      `execution/runs/register/PJR-AB12/${LEGACY}/plan.md`,
    ]);
    expect(plan.longestBefore.length - plan.longestAfter.length).toBe("pjr-ab12-".length);
    expect(existsSync(join(f.executionPath, "runs", "register", "PJR-AB12", LEGACY))).toBe(true);
    expect(formatRunDirectoryShortening(plan, true)).toMatch(
      /^\[dry-run\] run directories: 1 moved, 0 skipped; reference files updated: 3\n/u,
    );
  });

  it("skips a run whose short directory already exists", () => {
    const f = fixture();
    mkdirSync(join(f.executionPath, "runs", "register", "PJR-AB12", SHORT), { recursive: true });

    const plan = planRunDirectoryShortening(f.root, f.executionPath);

    expect(plan.moves).toEqual([]);
    expect(plan.skipped).toEqual([
      {
        path: `execution/runs/register/PJR-AB12/${LEGACY}`,
        reason: `destination exists: ${SHORT}`,
      },
    ]);
  });
});

describe("applyRunDirectoryShortening", () => {
  it("moves the run, rewrites path references and keeps log bodies", () => {
    const f = fixture();

    applyRunDirectoryShortening(f.root, planRunDirectoryShortening(f.root, f.executionPath));

    const run = `runs/register/PJR-AB12/${SHORT}`;
    expect(existsSync(join(f.executionPath, "runs", "register", "PJR-AB12", LEGACY))).toBe(false);
    expect(f.read(`${run}/plan.md`)).toContain(`execution/${run}/result.md`);
    expect(JSON.parse(f.read(`${run}/evidence.json`))).toEqual({
      log_refs: [{ path: `execution/${run}/executor.log` }],
    });
    expect(f.read("exec/events/PJR-AB12.json")).toContain(`"${run}/result.md"`);
    expect(f.read(`${run}/executor.log`)).toContain(LEGACY);
    expect(findRunRecord(f.executionPath, "plan", LEGACY)).toBe(
      join(f.executionPath, run, "plan.md"),
    );
    expect(validateRunRecordLayout({ repoRoot: f.root, executionPath: f.executionPath })).toEqual(
      [],
    );
  });

  it("keeps sync branch files unchanged and reads their legacy references through", () => {
    const f = fixture();
    const isEvent = (path: string) => path.startsWith("execution/exec/events/");

    const plan = planRunDirectoryShortening(f.root, f.executionPath, undefined, {
      keepReferences: isEvent,
    });
    applyRunDirectoryShortening(f.root, plan);

    expect(plan.keptReferences).toEqual(["execution/exec/events/PJR-AB12.json"]);
    expect(plan.updates.map((update) => update.path)).not.toContain(
      "execution/exec/events/PJR-AB12.json",
    );
    expect(f.read("exec/events/PJR-AB12.json")).toContain(`${LEGACY}/result.md`);
    expect(
      resolveRunRecordRef(
        join(f.executionPath, "runs", "register", "PJR-AB12", LEGACY, "result.md"),
      ),
    ).toBe(join(f.executionPath, "runs", "register", "PJR-AB12", SHORT, "result.md"));
    expect(formatRunDirectoryShortening(plan, false)).toContain(
      "sync branch files left unchanged (legacy references are read through): 1\n",
    );
  });

  it("leaves an empty run directory in place and reports it", () => {
    const f = fixture();
    const empty = "pjr-ab12-20261201T000000Z-00000000";
    mkdirSync(join(f.executionPath, "runs", "register", "PJR-AB12", empty), { recursive: true });

    const plan = planRunDirectoryShortening(f.root, f.executionPath);
    applyRunDirectoryShortening(f.root, plan);

    expect(plan.emptyRuns).toEqual([`execution/runs/register/PJR-AB12/${empty}`]);
    expect(plan.moves.map((move) => move.from)).toEqual([
      `execution/runs/register/PJR-AB12/${LEGACY}`,
    ]);
    expect(existsSync(join(f.executionPath, "runs", "register", "PJR-AB12", empty))).toBe(true);
    expect(formatRunDirectoryShortening(plan, true)).toContain(
      "empty run directories left in place: 1\n",
    );
  });

  it("finds nothing to move on a second run", () => {
    const f = fixture();
    applyRunDirectoryShortening(f.root, planRunDirectoryShortening(f.root, f.executionPath));

    const again = planRunDirectoryShortening(f.root, f.executionPath);

    expect(again.moves).toEqual([]);
    expect(again.updates).toEqual([]);
  });
});
