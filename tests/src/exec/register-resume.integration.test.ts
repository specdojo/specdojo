import { Command } from "commander";
import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { registerExecCommands } from "../../../src/exec/exec.js";
import type { ExecEvidence } from "../../../src/exec/evidence.js";
import { listRunRecords } from "../../../src/exec/run-records.js";
import { gitEnvironment } from "../../../src/exec/worktree.js";
import * as worktreeModule from "../../../src/exec/worktree.js";
import type { PipelineState } from "../../../src/exec/pipeline-state.js";

// PJR-6VFN / PJR-PG6W: `exec run --register --worktree --resume` の E2E 検証。executor が
// 成功した直後に reporter だけが失敗した run と、保護機構で executor が block された run を、
// worktree と未コミット成果を保持したまま再開できること、再開できない条件では破壊的操作を
// 行わずに拒否することを、実際の CLI 経路（register start/review/wait の実プロセス起動を含む）
// で確認する。
//
// 一時リポジトリの構成方法（node_modules のシンボリックリンクと process.argv[1] の差し替え）は
// exec-register-pipeline-e2e.integration.test.ts と同じ理由による。

const REAL_REPO_ROOT = join(__dirname, "..", "..", "..");
const originalCwd = process.cwd();
const originalArgv1 = process.argv[1];
const ENV_KEYS = ["SPECDOJO_PROJECT", "SPECDOJO_SCHEDULE_PATH", "SPECDOJO_EXECUTION_PATH"];
const originalEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));

function clearProjectEnv(): void {
  for (const key of ENV_KEYS) delete process.env[key];
}

async function runExec(args: string[]): Promise<void> {
  clearProjectEnv();
  process.exitCode = undefined;
  const program = new Command();
  program.exitOverride();
  registerExecCommands(program);
  await program.parseAsync(["node", "specdojo", "exec", ...args]);
}

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: gitEnvironment() }).trim();
}

const PROJECT_BASE = "docs/ja/projects/test";
const REGISTER_REL = `${PROJECT_BASE}/controls/project-register`;
const SCHEDULE_REL = `${PROJECT_BASE}/schedule`;
const EXECUTION_REL = `${PROJECT_BASE}/execution`;
const TICKET_REL = `${REGISTER_REL}/pjr-cd34-resume-test.md`;
// register 由来のタスクは、既知の成果物ディレクトリ外（リポジトリ直下など）の新規ファイルを
// agent の一時ファイルとして commit しない（PJR-FFPK）。成果物は docs/ 配下へ置く。
const ARTIFACT_NAME = "docs/pipeline-artifact.md";
const REPORTER_FAILURE_MARKER = "fail-reporter";
const PROTECTED_WRITE_MARKER = "write-protected-config";
// PJR-GENJ: wait の後に統合先で直す修正。親検証はこのファイルの有無で成否が決まる。
const FIX_NAME = "docs/integration-fix.md";
const OVERLAP_NAME = "docs/resume-overlap.md";

const CONFIG = {
  version: 1,
  current_project: "test",
  projects: {
    test: {
      base_path: "docs/ja/projects/test",
      catalog_path: "010-deliverables-catalog",
      schedule_path: "schedule",
      execution_path: "execution",
      project_register_path: "controls/project-register",
      members_path: "pm-members.yaml",
      run: { register_date_timezone: "UTC" },
    },
  },
};

function buildIndex(): string {
  return [
    "---",
    "specdojo:",
    "  id: test:pjr-index",
    "  type: project",
    "  status: ready",
    "---",
    "",
    "# プロジェクト登録簿",
    "",
    "## 1. 登録項目一覧: `./generated/pjr-index.md`",
    "",
  ].join("\n");
}

function buildTicket(): string {
  return [
    "---",
    "specdojo:",
    "  id: test:pjr-cd34-resume-test",
    "  type: project",
    "  status: draft",
    "  rulebook: specdojo:pjr-rulebook",
    "  part_of:",
    "    - test:pjr-index",
    "  item_type: todo",
    "  item_status: open",
    "  priority: medium",
    "  owner: ARC",
    '  registered_at: "2026-08-01T00:00:00Z"',
    '  due_on: "2026-08-31"',
    "---",
    "",
    "# PJR-CD34 resume test item",
    "",
    "## 1. 概要",
    "",
    "reporter 再開の E2E 検証用ダミー項目。",
    "",
    "## 2. 完了条件",
    "",
    "- ダミーの完了条件。",
    "",
    "## 3. 作業内容",
    "",
    "| No | 作業 | 担当 | 状態 | メモ |",
    "| --- | --- | --- | --- | --- |",
    "| 1 | ダミー作業 | ARC | open | - |",
    "",
    "## 4. 対応結果",
    "",
    "-",
    "",
    "## 5. 関連ドキュメント",
    "",
    "-",
    "",
  ].join("\n");
}

// executor は worktree 内に成果物を1件書き、保護対象マーカーがあれば agent-members.yaml も変更する。
// reporter は失敗マーカーがある間だけ失敗するため、各再開段と保護機構の block を再現できる。
function fakeAgentScript(markerPath: string, protectedWriteMarkerPath: string): string {
  return `
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";

function arg(name) {
  const index = process.argv.indexOf("--" + name);
  return index >= 0 ? (process.argv[index + 1] ?? "") : "";
}

const nickname = arg("nickname");
const role = nickname.startsWith("exec-") ? "executor" : "reporter";
const prompt = readFileSync(0, "utf8");

if (role === "executor") {
  writeFileSync(${JSON.stringify(ARTIFACT_NAME)}, "# executor artifact\\n", "utf8");
  if (existsSync("docs/move-sources")) {
    mkdirSync("archive/ja/product/trash", { recursive: true });
    for (const name of readdirSync("docs/move-sources")) {
      renameSync("docs/move-sources/" + name, "archive/ja/product/trash/" + name);
    }
    writeFileSync("archive/ja/product/trash/links.json", "{}\\n");
  }
  if (existsSync(${JSON.stringify(protectedWriteMarkerPath)})) {
    const membersPath = ".specdojo/agent-members.yaml";
    const members = readFileSync(membersPath, "utf8");
    writeFileSync(membersPath, members.replace("    priority: 1", "    priority: 2"), "utf8");
  }
  const resumedWithCoverage = prompt.includes("incomplete lower bound, not an upper bound");
  process.stdout.write(
    "<specdojo_executor_evidence>" +
      JSON.stringify({
        final_message: existsSync(${JSON.stringify(FIX_NAME)})
          ? "統合先の修正を取り込んで ${ARTIFACT_NAME} を確認した。"
          : "${ARTIFACT_NAME} を追加した。",
        validations: [{ command: "npm run test:unit", status: "passed", summary: "全テスト成功。" }],
        ...(resumedWithCoverage
          ? {
              target_coverage: [
                {
                  target: ${JSON.stringify(ARTIFACT_NAME)},
                  status: "changed",
                  path: ${JSON.stringify(ARTIFACT_NAME)},
                  reason: "",
                },
              ],
            }
          : {}),
      }) +
      "</specdojo_executor_evidence>\\n",
  );
  process.exit(0);
}

if (existsSync(${JSON.stringify(markerPath)})) {
  process.stderr.write("blocked: reporter unavailable\\n");
  process.exit(1);
}

const evidenceTag = "<specdojo_executor_evidence>";
const evidenceStart = prompt.lastIndexOf(evidenceTag) + evidenceTag.length;
const evidenceEnd = prompt.indexOf("</specdojo_executor_evidence>", evidenceStart);
const evidence = JSON.parse(prompt.slice(evidenceStart, evidenceEnd).trim());
process.stdout.write(
  JSON.stringify({
    schema_version: 1,
    mode: "edit",
    summary: ["reporter 再開で result を記入した。"],
    changed_files: evidence.changes.map(({ path }) => ({
      path,
      summary: "変更内容を result に記録した。",
    })),
    handoff: [],
    approach: "plan と executor evidence だけを根拠に結果を構成した。",
  }),
);
process.exit(0);
`;
}

type Fixture = {
  root: string;
  markerPath: string;
  protectedWriteMarkerPath: string;
  worktreeBase: string;
};

function withRepo(fn: (fixture: Fixture) => Promise<void> | void): Promise<void> {
  return (async () => {
    const root = mkdtempSync(join(tmpdir(), "specdojo-register-resume-e2e-"));
    const markerPath = join(root, REPORTER_FAILURE_MARKER);
    const protectedWriteMarkerPath = join(root, PROTECTED_WRITE_MARKER);
    // worktree の既定基準パスは複数 fixture で共有されるため、fixture ごとに専用の基準
    // ディレクトリを作って --worktree-base で明示する。reporter 失敗の検証では worktree を
    // 意図的に残すので、共有パスを使うと孤児 worktree が後続テストの checkpoint を壊す。
    const worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-register-resume-wt-"));
    try {
      mkdirSync(join(root, ".specdojo"), { recursive: true });
      writeFileSync(
        join(root, ".specdojo", "specdojo.config.json"),
        `${JSON.stringify(CONFIG, null, 2)}\n`,
        "utf8",
      );
      // 登録簿の派生ビュー（generated/）は実リポジトリと同じく非追跡の生成物として扱う。
      // 追跡すると root の再生成と exec branch の merge 経路が重なり、統合が拒否される。
      writeFileSync(join(root, ".gitignore"), "docs/**/generated/*\n", "utf8");
      mkdirSync(join(root, REGISTER_REL, "generated"), { recursive: true });
      mkdirSync(join(root, `${PROJECT_BASE}/controls/generated`), { recursive: true });
      mkdirSync(join(root, SCHEDULE_REL), { recursive: true });
      mkdirSync(join(root, EXECUTION_REL, "exec", "events"), { recursive: true });
      writeFileSync(join(root, REGISTER_REL, "pjr-index.md"), buildIndex(), "utf8");
      writeFileSync(join(root, TICKET_REL), buildTicket(), "utf8");
      cpSync(
        join(REAL_REPO_ROOT, "docs/ja/specdojo/exec-templates"),
        join(root, "docs/ja/specdojo/exec-templates"),
        { recursive: true },
      );
      // register add は個票の雛形として templates 配下の pjr-*-template.md を読む。
      cpSync(
        join(REAL_REPO_ROOT, "docs/ja/specdojo/templates"),
        join(root, "docs/ja/specdojo/templates"),
        { recursive: true },
      );
      symlinkSync(join(REAL_REPO_ROOT, "node_modules"), join(root, "node_modules"));

      writeFileSync(
        join(root, "fake-agent.mjs"),
        fakeAgentScript(markerPath, protectedWriteMarkerPath),
        "utf8",
      );
      writeFileSync(
        join(root, PROJECT_BASE, "pm-members.yaml"),
        [
          "id: test:pm-members",
          "type: project",
          "status: draft",
          "title: Members",
          "rulebook: specdojo:pm-members-rulebook",
          "version: 1",
          "project_id: test",
          "members: []",
          "",
        ].join("\n"),
        "utf8",
      );
      writeFileSync(
        join(root, ".specdojo", "agent-members.yaml"),
        [
          "version: 1",
          "members:",
          "  - nickname: exec-1",
          "    display_name: exec-1",
          "    email: null",
          "    roles: []",
          "    type: agent",
          "    provider: opencode",
          "    mode: edit",
          "    stage_role: executor",
          "    capabilities: []",
          "    proficiency: normal",
          "    priority: 1",
          "  - nickname: report-1",
          "    display_name: report-1",
          "    email: null",
          "    roles: []",
          "    type: agent",
          "    provider: opencode",
          "    mode: review",
          "    stage_role: reporter",
          "    capabilities: []",
          "    proficiency: normal",
          "    priority: 1",
          "",
        ].join("\n"),
        "utf8",
      );
      writeFileSync(
        join(root, ".specdojo", "exec-defaults.yaml"),
        [
          "providers:",
          "  opencode:",
          `    command_template: "node ${join(root, "fake-agent.mjs")} --nickname {nickname}"`,
          "",
        ].join("\n"),
        "utf8",
      );

      git(root, "init");
      git(root, "add", "-A");
      git(root, "commit", "-m", "initial");

      process.chdir(root);
      process.argv[1] = join(REAL_REPO_ROOT, "src", "specdojo.ts");
      await fn({ root, markerPath, protectedWriteMarkerPath, worktreeBase });
    } finally {
      process.chdir(originalCwd);
      process.argv[1] = originalArgv1;
      try {
        rmSync(root, { recursive: true, force: true });
      } finally {
        rmSync(worktreeBase, { recursive: true, force: true });
      }
    }
  })();
}

// executor は成功し reporter は失敗する1回目の実行。worktree と未コミット成果が残る。
async function runWithFailingReporter(markerPath: string, worktreeBase: string): Promise<void> {
  writeFileSync(markerPath, "fail\n", "utf8");
  await runExec([
    "run",
    "--project",
    "test",
    "--register",
    "PJR-CD34",
    "--executor-by",
    "exec-1",
    "--reporter-by",
    "report-1",
    "--worktree",
    "--worktree-base",
    worktreeBase,
  ]);
}

async function runWithProtectedExecutor(
  protectedWriteMarkerPath: string,
  worktreeBase: string,
): Promise<void> {
  writeFileSync(protectedWriteMarkerPath, "write protected config\n", "utf8");
  await runExec([
    "run",
    "--project",
    "test",
    "--register",
    "PJR-CD34",
    "--executor-by",
    "exec-1",
    "--reporter-by",
    "report-1",
    "--worktree",
    "--worktree-base",
    worktreeBase,
  ]);
}

function setExecutorPriority(root: string, priority: number): void {
  const membersPath = join(root, ".specdojo", "agent-members.yaml");
  const members = readFileSync(membersPath, "utf8");
  writeFileSync(
    membersPath,
    members.replace("    priority: 1", `    priority: ${priority}`),
    "utf8",
  );
}

function worktreePathFor(root: string): string | null {
  const listing = git(root, "worktree", "list", "--porcelain");
  const line = listing
    .split("\n")
    .find((entry) => entry.startsWith("worktree ") && entry.includes("PJR-CD34"));
  return line ? line.slice("worktree ".length) : null;
}

afterEach(() => {
  process.chdir(originalCwd);
  process.argv[1] = originalArgv1;
  clearProjectEnv();
  for (const [key, value] of Object.entries(originalEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  process.exitCode = undefined;
  vi.restoreAllMocks();
});

describe("exec run --register --worktree --resume", () => {
  it(
    "refuses integration without a successful executor before changing either checkout",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        const stderr: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          stderr.push(String(chunk));
          return true;
        });
        await runWithFailingReporter(markerPath, worktreeBase);
        const worktreePath = worktreePathFor(root)!;
        const runsDir = join(worktreePath, EXECUTION_REL, "runs/register/PJR-CD34");
        const runId = readdirSync(runsDir)[0];
        const statePath = join(runsDir, runId, "pipeline-state.json");
        const state = JSON.parse(readFileSync(statePath, "utf8")) as PipelineState;
        state.stages.executor.status = "pending";
        state.stages.reporter.status = "succeeded";
        writeFileSync(statePath, JSON.stringify(state));
        const rootHead = git(root, "rev-parse", "HEAD");
        const worktreeHead = git(worktreePath, "rev-parse", "HEAD");
        const rootStatus = git(root, "status", "--porcelain");
        const worktreeStatus = git(worktreePath, "status", "--porcelain");
        stderr.length = 0;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);
        expect(process.exitCode).toBe(1);
        expect(stderr.join("")).toContain("integration requires a succeeded executor stage");
        expect(git(root, "rev-parse", "HEAD")).toBe(rootHead);
        expect(git(worktreePath, "rev-parse", "HEAD")).toBe(worktreeHead);
        expect(git(root, "status", "--porcelain")).toBe(rootStatus);
        expect(git(worktreePath, "status", "--porcelain")).toBe(worktreeStatus);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: waiting");
      });
    },
  );

  it.each(["recorded", "legacy"])(
    "resumes %s preparation after an older run was integrated, then runs executor and parent validation before reporting",
    { timeout: 180_000 },
    async (format) => {
      await withRepo(async ({ root, worktreeBase }) => {
        const stdout: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          stdout.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        writeFileSync(
          join(root, "package.json"),
          JSON.stringify({
            private: true,
            scripts: {
              "test:integration": `node -e "process.exit(require('fs').existsSync('${ARTIFACT_NAME}') ? 0 : 1)"`,
            },
          }),
        );
        const defaultsPath = join(root, ".specdojo/exec-defaults.yaml");
        writeFileSync(
          defaultsPath,
          `${readFileSync(defaultsPath, "utf8")}pipeline:\n  parent_validations:\n    - test-integration\n`,
        );
        git(root, "add", "package.json", ".specdojo/exec-defaults.yaml");
        git(root, "commit", "-m", "configure parent validation");
        const args = [
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ];
        await runExec(args);
        expect(process.exitCode ?? 0).toBe(0);
        expect(worktreePathFor(root)).toBeNull();
        const runsDir = join(root, EXECUTION_REL, "runs/register/PJR-CD34");
        const previousRun = readdirSync(runsDir)[0];
        const previousState = readFileSync(
          join(runsDir, previousRun, "pipeline-state.json"),
          "utf8",
        );

        writeFileSync(
          join(root, TICKET_REL),
          readFileSync(join(root, TICKET_REL), "utf8").replace(
            "item_status: review",
            "item_status: open",
          ),
        );
        rmSync(join(root, ARTIFACT_NAME));
        git(root, "add", TICKET_REL, ARTIFACT_NAME);
        git(root, "commit", "-m", "request another run");
        const builder = vi
          .spyOn(worktreeModule, "generateWorktreeArtifacts")
          .mockRejectedValueOnce(
            new Error("Worktree preparation failed: specdojo build exited with 1"),
          );
        await runExec(args);
        expect(process.exitCode).toBe(1);
        const worktreePath = worktreePathFor(root) ?? "";
        expect(worktreePath).not.toBe("");
        const runId = readdirSync(runsDir).find((id) => id !== previousRun)!;
        const stateRel = `${EXECUTION_REL}/runs/register/PJR-CD34/${runId}/pipeline-state.json`;
        const pending = JSON.parse(readFileSync(join(root, stateRel), "utf8")) as PipelineState;
        expect(pending.stages.prepare?.status).toBe("failed");
        expect(pending.stages.executor.status).toBe("pending");
        expect(existsSync(join(root, ARTIFACT_NAME))).toBe(false);
        expect(existsSync(join(worktreePath, ARTIFACT_NAME))).toBe(false);
        expect(
          existsSync(
            join(worktreePath, EXECUTION_REL, "runs/register/PJR-CD34", runId, "evidence.json"),
          ),
        ).toBe(false);
        builder.mockRestore();
        if (format === "legacy") {
          rmSync(join(root, stateRel));
          rmSync(join(worktreePath, stateRel));
          git(root, "add", stateRel);
          git(root, "commit", "-m", "simulate a legacy preparation checkpoint");
        }
        stdout.length = 0;
        await runExec([...args, "--resume"]);
        expect(process.exitCode ?? 0).toBe(0);
        // The directory drops the item ID; the run ID keeps it (PJR-ZXC8).
        expect(stdout.join("")).toContain(`Resuming preparation of run pjr-cd34-${runId}`);
        expect(stdout.join("")).not.toContain("before integrate resume");
        expect(readdirSync(runsDir).sort()).toEqual([previousRun, runId].sort());
        expect(readFileSync(join(runsDir, previousRun, "pipeline-state.json"), "utf8")).toBe(
          previousState,
        );
        const resumed = JSON.parse(readFileSync(join(root, stateRel), "utf8")) as PipelineState;
        expect(resumed.stages.prepare?.status).toBe("succeeded");
        expect(resumed.stages.executor.status).toBe("succeeded");
        expect(resumed.stages.reporter.status).toBe("succeeded");
        expect(resumed.stages.integrate?.status).toBe("succeeded");
        const evidence = JSON.parse(
          readFileSync(join(runsDir, runId, "evidence.json"), "utf8"),
        ) as ExecEvidence;
        expect(evidence.run_id).toBe(`pjr-cd34-${runId}`);
        expect(evidence.validations).toContainEqual(
          expect.objectContaining({
            source: "runner",
            command: "npm run test:integration",
            status: "passed",
          }),
        );
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        expect(existsSync(join(root, ARTIFACT_NAME))).toBe(true);
        expect(worktreePathFor(root)).toBeNull();
        expect(git(root, "status", "--porcelain")).toBe("");
      });
    },
  );

  it(
    "retains an untracked archive move and resumes after the human commits both sides",
    { timeout: 180_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        const stdout: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          stdout.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const source = "docs/move-sources";
        const destination = "archive/ja/product/trash";
        mkdirSync(join(root, source), { recursive: true });
        const names = Array.from(
          { length: 22 },
          (_, index) => `note-${String(index).padStart(2, "0")}.md`,
        );
        for (const name of names) writeFileSync(join(root, source, name), `# ${name}\n`);
        git(root, "add", source);
        git(root, "commit", "-m", "fixture: documents to archive");
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        expect(process.exitCode).toBe(1);
        const worktreePath = worktreePathFor(root) ?? "";
        expect(worktreePath).not.toBe("");
        const ticket = readFileSync(join(root, TICKET_REL), "utf8");
        expect(ticket).toContain("item_status: waiting");
        expect(ticket).toContain("block_reason:");
        expect(ticket).toContain("uncommitted=23");
        expect(ticket).toContain(`${destination}/links.json`);
        const runId = readdirSync(join(worktreePath, EXECUTION_REL, "runs/register/PJR-CD34"))[0];
        const runRel = `${EXECUTION_REL}/runs/register/PJR-CD34/${runId}`;
        expect(ticket).toContain(`${runRel}/integrate.log`);
        const statePath = join(worktreePath, runRel, "pipeline-state.json");
        const state = JSON.parse(readFileSync(statePath, "utf8"));
        expect(state.stages.integrate.status).toBe("failed");
        expect(state.stages.executor.attempts).toBe(1);
        expect(state.stages.reporter.attempts).toBe(1);
        const log = readFileSync(join(worktreePath, runRel, "integrate.log"), "utf8");
        for (const name of names) {
          expect(log).toContain(`${destination}/${name}`);
          expect(readFileSync(join(root, source, name), "utf8")).toBe(`# ${name}\n`);
          expect(readFileSync(join(worktreePath, destination, name), "utf8")).toBe(`# ${name}\n`);
        }
        const status = git(worktreePath, "status", "--porcelain", "-uall");
        expect(status).toContain(` D ${source}/${names[1]}`);
        expect(status).toContain(`?? ${destination}/${names[0]}`);
        expect(stdout.join("")).toMatch(
          /PJR-CD34\s+failure\s+transition=waiting\s+commit=incomplete\s+uncommitted=23/,
        );

        // Simulate explicit human approval: commit only the reviewed move and links, then resume.
        git(worktreePath, "add", "-A", "--", source, destination);
        git(worktreePath, "commit", "-m", "archive documents approved by human");
        stdout.length = 0;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);
        expect(process.exitCode ?? 0).toBe(0);
        expect(worktreePathFor(root)).toBeNull();
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        for (const name of names) {
          expect(existsSync(join(root, source, name))).toBe(false);
          expect(readFileSync(join(root, destination, name), "utf8")).toBe(`# ${name}\n`);
        }
        expect(git(root, "ls-tree", "-r", "--name-only", "HEAD")).toContain(
          `${destination}/links.json`,
        );
        const resumed = JSON.parse(readFileSync(join(root, runRel, "pipeline-state.json"), "utf8"));
        expect(resumed.stages.integrate).toMatchObject({ status: "succeeded", attempts: 2 });
        expect(resumed.stages.executor.attempts).toBe(1);
        expect(resumed.stages.reporter.attempts).toBe(1);
        expect(stdout.join("")).not.toContain("uncommitted=");
      });
    },
  );

  it(
    "resumes only the reporter stage and completes the item without re-running the executor",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runWithFailingReporter(markerPath, worktreeBase);

        // reporter 失敗後: 項目は waiting、worktree と executor の未コミット成果が残る。
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: waiting");
        const worktreePath = worktreePathFor(root);
        expect(worktreePath).not.toBeNull();
        expect(existsSync(join(worktreePath ?? "", ARTIFACT_NAME))).toBe(true);
        expect(existsSync(join(root, ARTIFACT_NAME))).toBe(false);

        const evidenceDir = join(root, EXECUTION_REL, "runs", "register", "PJR-CD34");
        const runDirsAfterFirstRun = readdirSync(
          join(worktreePath ?? "", EXECUTION_REL, "runs", "register", "PJR-CD34"),
        );
        expect(runDirsAfterFirstRun).toHaveLength(1);
        const runRel = `${EXECUTION_REL}/runs/register/PJR-CD34/${runDirsAfterFirstRun[0]}`;
        const executorLog = readFileSync(join(worktreePath ?? "", runRel, "executor.log"), "utf8");
        const originalEvidence = JSON.parse(
          readFileSync(join(worktreePath ?? "", runRel, "evidence.json"), "utf8"),
        ) as { log_refs: Array<{ kind: string; path: string }> };
        const executorRefs = originalEvidence.log_refs.filter(
          (ref) => ref.path === `${runRel}/executor.log`,
        );
        expect(executorRefs).toHaveLength(1);

        // reporter を復旧させてから、reporter 段だけを再開する。
        rmSync(markerPath, { force: true });
        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");

        // executor の成果と reporter の result が統合ブランチへ merge されている。
        expect(existsSync(join(root, ARTIFACT_NAME))).toBe(true);
        const resultFiles = listRunRecords(join(root, EXECUTION_REL), "result");
        expect(resultFiles).toHaveLength(1);
        const result = readFileSync(resultFiles[0], "utf8");
        expect(result).toContain("status: complete");
        expect(result).toContain("reporter 再開で result を記入した。");
        expect(result).not.toContain("_TODO_");

        // executor は再実行されず、run は1件のままで worktree は撤去されている。
        expect(readdirSync(evidenceDir)).toHaveLength(1);
        const tracked = git(root, "ls-tree", "-r", "--name-only", "HEAD").split("\n");
        const runPrefix = `${EXECUTION_REL}/runs/register/PJR-CD34/${runDirsAfterFirstRun[0]}`;
        for (const name of [
          "plan.md",
          "result.md",
          "evidence.json",
          "executor.log",
          "pipeline-state.json",
        ]) {
          expect(tracked).toContain(`${runPrefix}/${name}`);
        }
        expect(worktreePathFor(root)).toBeNull();
        const resumedEvidence = JSON.parse(
          readFileSync(join(root, runRel, "evidence.json"), "utf8"),
        ) as {
          log_refs: Array<{ kind: string; path: string }>;
        };
        expect(
          resumedEvidence.log_refs.filter((ref) => ref.path === `${runRel}/executor.log`),
        ).toEqual(executorRefs);
        expect(readFileSync(join(root, executorRefs[0].path), "utf8")).toBe(executorLog);
      });
    },
  );

  // PJR-97KE: 夜間の job は job の worktree の中から子の run を起動する。子の run が止まると wait の
  // 記録は job の branch にしか入らない。日中に本体から再開し、統合まで通ること、後で job の branch を
  // 本体へ統合しても衝突しないことを確かめる。
  it(
    "resumes from the main checkout a run stopped inside a job worktree without conflicting with the later job merge",
    { timeout: 180_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        const stdout: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          stdout.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const jobBranch = "exec/test-JBR-night-fixture";
        const jobPath = join(worktreeBase, "job");
        git(root, "worktree", "add", "-b", jobBranch, jobPath);

        process.chdir(jobPath);
        await runWithFailingReporter(markerPath, worktreeBase);
        expect(process.exitCode).toBe(1);
        expect(readFileSync(join(jobPath, TICKET_REL), "utf8")).toContain("item_status: waiting");
        // The job commits its own output after the child run, as runJobWorktreeMode does.
        writeFileSync(join(jobPath, "docs/job-output.md"), "# job output\n", "utf8");
        git(jobPath, "add", "docs/job-output.md");
        git(jobPath, "commit", "-m", "chore(routine): job output");

        process.chdir(root);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: open");
        expect(worktreePathFor(root)).not.toBeNull();
        rmSync(markerPath, { force: true });
        process.exitCode = undefined;
        stdout.length = 0;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(stdout.join("")).toContain(`merged the wait records of PJR-CD34 from ${jobBranch}`);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        expect(existsSync(join(root, ARTIFACT_NAME))).toBe(true);
        // Only the job commit holding the wait records is brought in, not the later job output.
        expect(existsSync(join(root, "docs/job-output.md"))).toBe(false);
        expect(worktreePathFor(root)).toBeNull();
        const resultFiles = listRunRecords(join(root, EXECUTION_REL), "result");
        expect(resultFiles).toHaveLength(1);
        expect(readFileSync(resultFiles[0], "utf8")).toContain("status: complete");

        // The later integration of the job branch shares the wait commit and does not conflict.
        git(root, "merge", "--no-ff", "-m", "chore(routine): merge job", jobBranch);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        expect(existsSync(join(root, "docs/job-output.md"))).toBe(true);
        expect(git(root, "status", "--porcelain", "--", PROJECT_BASE)).toBe("");
      });
    },
  );

  it(
    "merges a fix committed on the integration branch after the wait before re-running parent validations",
    { timeout: 180_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        // PJR-GHKD: 実運用と同じ相対 gitdir の linked worktree で、resume 前の同期を通す。
        git(root, "config", "worktree.useRelativePaths", "true");

        // 親検証（test-unit）は統合先で直す修正ファイルが無い間だけ失敗する。
        writeFileSync(
          join(root, "package.json"),
          `${JSON.stringify(
            {
              private: true,
              scripts: {
                "test:unit": `node -e "process.exit(require('fs').existsSync('${FIX_NAME}') ? 0 : 1)"`,
              },
            },
            null,
            2,
          )}\n`,
          "utf8",
        );
        writeFileSync(
          join(root, ".specdojo", "exec-defaults.yaml"),
          [
            "providers:",
            "  opencode:",
            `    command_template: "node ${join(root, "fake-agent.mjs")} --nickname {nickname}"`,
            "pipeline:",
            "  parent_validations:",
            "    - test-unit",
            "",
          ].join("\n"),
          "utf8",
        );
        writeFileSync(
          join(root, OVERLAP_NAME),
          "executor line\nshared 1\nshared 2\nshared 3\nshared 4\nshared 5\nshared 6\nshared 7\nintegration line\n",
          "utf8",
        );
        git(root, "add", "package.json", ".specdojo/exec-defaults.yaml");
        git(root, "add", OVERLAP_NAME);
        git(root, "commit", "-m", "configure parent validation");

        await runWithFailingReporter(markerPath, worktreeBase);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: waiting");
        const worktreePath = worktreePathFor(root) ?? "";
        expect(worktreePath).not.toBe("");
        const gitdir = readFileSync(join(worktreePath, ".git"), "utf8")
          .trim()
          .replace(/^gitdir:\s*/u, "");
        expect(isAbsolute(gitdir)).toBe(false);
        const evidenceDir = join(worktreePath, EXECUTION_REL, "runs", "register", "PJR-CD34");
        const runId = readdirSync(evidenceDir)[0];
        const readParentValidation = (): Record<string, unknown> | undefined => {
          const evidence = JSON.parse(
            readFileSync(join(evidenceDir, runId, "evidence.json"), "utf8"),
          ) as { validations: Record<string, unknown>[] };
          return evidence.validations.find((validation) => validation.source === "runner");
        };
        expect(readParentValidation()?.status).toBe("failed");

        // executor の未 commit 成果と、統合先の修正を同じファイルの別 hunk に作る。
        writeFileSync(
          join(worktreePath, OVERLAP_NAME),
          "executor changed\nshared 1\nshared 2\nshared 3\nshared 4\nshared 5\nshared 6\nshared 7\nintegration line\n",
          "utf8",
        );

        // wait の後に統合先で不具合を直す。worktree にはまだ無い。
        writeFileSync(join(root, FIX_NAME), "# fix on the integration branch\n", "utf8");
        writeFileSync(
          join(root, OVERLAP_NAME),
          "executor line\nshared 1\nshared 2\nshared 3\nshared 4\nshared 5\nshared 6\nshared 7\nintegration changed\n",
          "utf8",
        );
        git(root, "add", FIX_NAME, OVERLAP_NAME);
        git(root, "commit", "-m", "fix on the integration branch");
        expect(existsSync(join(worktreePath, FIX_NAME))).toBe(false);

        rmSync(markerPath, { force: true });
        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        expect(existsSync(join(root, ARTIFACT_NAME))).toBe(true);
        expect(readFileSync(join(root, OVERLAP_NAME), "utf8")).toBe(
          "executor changed\nshared 1\nshared 2\nshared 3\nshared 4\nshared 5\nshared 6\nshared 7\nintegration changed\n",
        );
        const mergedEvidence = JSON.parse(
          readFileSync(
            join(root, EXECUTION_REL, "runs", "register", "PJR-CD34", runId, "evidence.json"),
            "utf8",
          ),
        ) as { validations: Record<string, unknown>[] };
        expect(
          mergedEvidence.validations.find((validation) => validation.source === "runner"),
        ).toMatchObject({ id: "test-unit", status: "passed" });
        expect(worktreePathFor(root)).toBeNull();
      });
    },
  );

  it(
    "resumes a reporter-stage run from executor after syncing the integration branch",
    { timeout: 180_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runWithFailingReporter(markerPath, worktreeBase);
        const worktreePath = worktreePathFor(root) ?? "";
        expect(worktreePath).not.toBe("");
        const evidenceDir = join(worktreePath, EXECUTION_REL, "runs", "register", "PJR-CD34");
        const firstRunId = readdirSync(evidenceDir)[0];

        writeFileSync(join(root, FIX_NAME), "# human-applied integration fix\n", "utf8");
        git(root, "add", FIX_NAME);
        git(root, "commit", "-m", "apply protected setting on integration branch");

        rmSync(markerPath, { force: true });
        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
          "--resume-from",
          "executor",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        const runIds = readdirSync(join(root, EXECUTION_REL, "runs", "register", "PJR-CD34"));
        expect(runIds).toHaveLength(1);
        const resumedRunId = firstRunId;
        expect(
          existsSync(
            join(
              root,
              EXECUTION_REL,
              "runs",
              "register",
              "PJR-CD34",
              resumedRunId,
              "evidence.attempt-1.json",
            ),
          ),
        ).toBe(true);
        const resumedEvidence = JSON.parse(
          readFileSync(
            join(
              root,
              EXECUTION_REL,
              "runs",
              "register",
              "PJR-CD34",
              resumedRunId,
              "evidence.json",
            ),
            "utf8",
          ),
        ) as { final_message: string };
        expect(resumedEvidence.final_message).toContain("統合先の修正を取り込んで");
        expect(worktreePathFor(root)).toBeNull();
      });
    },
  );

  it(
    "resumes a failed parent-validation run from executor after syncing the integration branch",
    { timeout: 180_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        writeFileSync(
          join(root, "package.json"),
          `${JSON.stringify(
            {
              private: true,
              scripts: {
                "test:integration": `node -e "process.exit(require('fs').existsSync('${FIX_NAME}') ? 0 : 1)"`,
              },
            },
            null,
            2,
          )}\n`,
          "utf8",
        );
        const defaultsPath = join(root, ".specdojo", "exec-defaults.yaml");
        writeFileSync(
          defaultsPath,
          `${readFileSync(defaultsPath, "utf8")}pipeline:\n  parent_validations:\n    - test-integration\n`,
          "utf8",
        );
        git(root, "add", "package.json", ".specdojo/exec-defaults.yaml");
        git(root, "commit", "-m", "configure parent validation");

        await runWithFailingReporter(markerPath, worktreeBase);
        expect(process.exitCode).toBe(1);
        const worktreePath = worktreePathFor(root) ?? "";
        expect(worktreePath).not.toBe("");
        const evidenceDir = join(worktreePath, EXECUTION_REL, "runs", "register", "PJR-CD34");
        const firstRunId = readdirSync(evidenceDir)[0];
        const runRel = `${EXECUTION_REL}/runs/register/PJR-CD34/${firstRunId}`;
        const failedLog = "parent-validation-attempt-1-test-integration.log";
        const failedLogContent = readFileSync(join(worktreePath, runRel, failedLog), "utf8");
        expect(failedLogContent).toContain("exit code: 1");
        const failedEvidence = JSON.parse(
          readFileSync(join(worktreePath, runRel, "evidence.json"), "utf8"),
        ) as ExecEvidence;
        expect(failedEvidence.validations).toContainEqual(
          expect.objectContaining({
            source: "runner",
            command: "npm run test:integration",
            status: "failed",
          }),
        );

        writeFileSync(join(root, FIX_NAME), "# human-applied integration fix\n", "utf8");
        git(root, "add", FIX_NAME);
        git(root, "commit", "-m", "fix parent validation on integration branch");

        rmSync(markerPath, { force: true });
        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
          "--resume-from",
          "executor",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        const runIds = readdirSync(join(root, EXECUTION_REL, "runs", "register", "PJR-CD34"));
        expect(runIds).toHaveLength(1);
        expect(runIds[0]).toBe(firstRunId);
        const resumedDirectory = join(root, runRel);
        const archivedLog = failedLog.replace(".log", ".attempt-1.log");
        expect(existsSync(join(resumedDirectory, failedLog))).toBe(false);
        expect(readFileSync(join(resumedDirectory, archivedLog), "utf8")).toBe(failedLogContent);
        const archivedEvidence = JSON.parse(
          readFileSync(join(resumedDirectory, "evidence.attempt-1.json"), "utf8"),
        ) as ExecEvidence;
        expect(archivedEvidence.log_refs.map((ref) => ref.path)).toContain(
          `${runRel}/${archivedLog}`,
        );
        const resumedEvidence = JSON.parse(
          readFileSync(join(resumedDirectory, "evidence.json"), "utf8"),
        ) as ExecEvidence;
        expect(resumedEvidence.final_message).toContain("統合先の修正を取り込んで");
        expect(resumedEvidence.log_refs.map((ref) => ref.path)).not.toContain(
          `${runRel}/${failedLog}`,
        );
        expect(resumedEvidence.validations).toContainEqual(
          expect.objectContaining({
            source: "runner",
            command: "npm run test:integration",
            status: "passed",
          }),
        );
        expect(
          resumedEvidence.validations.some((validation) => validation.status === "failed"),
        ).toBe(false);
        expect(worktreePathFor(root)).toBeNull();
      });
    },
  );

  it(
    "resumes a protected-config block after the human applies the same change on the integration branch",
    { timeout: 180_000 },
    async () => {
      await withRepo(async ({ root, protectedWriteMarkerPath, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runWithProtectedExecutor(protectedWriteMarkerPath, worktreeBase);

        expect(process.exitCode).toBe(1);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: waiting");
        const worktreePath = worktreePathFor(root) ?? "";
        expect(worktreePath).not.toBe("");
        expect(
          readFileSync(join(worktreePath, ".specdojo", "agent-members.yaml"), "utf8"),
        ).toContain("    priority: 2");
        expect(readFileSync(join(root, ".specdojo", "agent-members.yaml"), "utf8")).toContain(
          "    priority: 1",
        );
        const firstRunId = readdirSync(
          join(worktreePath, EXECUTION_REL, "runs", "register", "PJR-CD34"),
        )[0];
        const firstState = JSON.parse(
          readFileSync(
            join(
              worktreePath,
              EXECUTION_REL,
              "runs",
              "register",
              "PJR-CD34",
              firstRunId,
              "pipeline-state.json",
            ),
            "utf8",
          ),
        ) as { stages: { executor: { status: string } } };
        expect(firstState.stages.executor.status).toBe("blocked");

        // 人が申し送りと同じ変更を統合先へ適用する。再開時の同期で worktree の同一差分が
        // 解消されるため、再実行した executor は保護対象を書き換えていないと判定される。
        rmSync(protectedWriteMarkerPath, { force: true });
        setExecutorPriority(root, 2);
        git(root, "add", ".specdojo/agent-members.yaml");
        git(root, "commit", "-m", "apply protected config as a human");

        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        expect(readFileSync(join(root, ".specdojo", "agent-members.yaml"), "utf8")).toContain(
          "    priority: 2",
        );
        expect(worktreePathFor(root)).toBeNull();
      });
    },
  );

  it(
    "refuses a protected-config resume when the human and executor changes conflict",
    { timeout: 180_000 },
    async () => {
      await withRepo(async ({ root, protectedWriteMarkerPath, worktreeBase }) => {
        const stderr: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          stderr.push(String(chunk));
          return true;
        });

        await runWithProtectedExecutor(protectedWriteMarkerPath, worktreeBase);
        expect(process.exitCode).toBe(1);
        const worktreePath = worktreePathFor(root) ?? "";
        expect(worktreePath).not.toBe("");
        const before = git(worktreePath, "rev-parse", "HEAD");

        rmSync(protectedWriteMarkerPath, { force: true });
        setExecutorPriority(root, 3);
        git(root, "add", ".specdojo/agent-members.yaml");
        git(root, "commit", "-m", "apply different protected config as a human");

        stderr.length = 0;
        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode).toBe(1);
        expect(stderr.join("")).toContain("uncommitted executor changes conflict with");
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: waiting");
        expect(worktreePathFor(root)).toBe(worktreePath);
        expect(git(worktreePath, "rev-parse", "HEAD")).toBe(before);
        expect(
          readFileSync(join(worktreePath, ".specdojo", "agent-members.yaml"), "utf8"),
        ).toContain("    priority: 2");
        expect(readFileSync(join(root, ".specdojo", "agent-members.yaml"), "utf8")).toContain(
          "    priority: 3",
        );
        expect(git(worktreePath, "stash", "list")).toBe("");
      });
    },
  );

  it(
    "refuses the resume without losing executor results when restoring them conflicts",
    { timeout: 180_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        const stderr: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          stderr.push(String(chunk));
          return true;
        });

        writeFileSync(join(root, OVERLAP_NAME), "base\n", "utf8");
        git(root, "add", OVERLAP_NAME);
        git(root, "commit", "-m", "add overlap fixture");

        await runWithFailingReporter(markerPath, worktreeBase);
        const worktreePath = worktreePathFor(root) ?? "";
        expect(worktreePath).not.toBe("");
        const before = git(worktreePath, "rev-parse", "HEAD");
        writeFileSync(join(worktreePath, OVERLAP_NAME), "executor edit\n", "utf8");
        writeFileSync(join(root, OVERLAP_NAME), "integration edit\n", "utf8");
        git(root, "add", OVERLAP_NAME);
        git(root, "commit", "-m", "conflicting integration edit");

        rmSync(markerPath, { force: true });
        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode).toBe(1);
        expect(stderr.join("")).toContain("uncommitted executor changes conflict with");
        expect(stderr.join("")).toContain(`resolve it in ${worktreePath}`);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: waiting");
        expect(worktreePathFor(root)).toBe(worktreePath);
        expect(git(worktreePath, "rev-parse", "HEAD")).toBe(before);
        expect(readFileSync(join(worktreePath, OVERLAP_NAME), "utf8")).toBe("executor edit\n");
        expect(existsSync(join(worktreePath, ARTIFACT_NAME))).toBe(true);
        expect(git(worktreePath, "stash", "list")).toBe("");
      });
    },
  );

  it(
    "refuses to re-run the whole item while a succeeded executor result is uncommitted",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        const stderr: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          stderr.push(String(chunk));
          return true;
        });

        await runWithFailingReporter(markerPath, worktreeBase);
        const worktreePath = worktreePathFor(root);
        expect(worktreePath).not.toBeNull();

        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        expect(stderr.join("")).toContain("refusing to re-run PJR-CD34");
        expect(process.exitCode).toBe(1);
        // worktree と executor の成果、項目の状態はいずれも壊されない。
        expect(worktreePathFor(root)).toBe(worktreePath);
        expect(existsSync(join(worktreePath ?? "", ARTIFACT_NAME))).toBe(true);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: waiting");
      });
    },
  );

  it(
    "restarts a stale running executor in the existing worktree and completes the pipeline",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, markerPath, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runWithFailingReporter(markerPath, worktreeBase);
        const worktreePath = worktreePathFor(root);
        expect(worktreePath).not.toBeNull();

        const taskEvidenceDir = join(
          worktreePath ?? "",
          EXECUTION_REL,
          "runs",
          "register",
          "PJR-CD34",
        );
        const interruptedRunId = readdirSync(taskEvidenceDir)[0];
        const interruptedRunDir = join(taskEvidenceDir, interruptedRunId);
        const statePath = join(interruptedRunDir, "pipeline-state.json");
        const state = JSON.parse(readFileSync(statePath, "utf8")) as {
          updated_at: string;
          stages: {
            executor: Record<string, unknown>;
            reporter: Record<string, unknown>;
          };
        };
        state.updated_at = new Date().toISOString();
        state.stages.executor = {
          ...state.stages.executor,
          status: "running",
          attempts: 0,
          completed_at: null,
          artifact_ref: null,
        };
        state.stages.reporter = {
          ...state.stages.reporter,
          status: "pending",
          attempts: 0,
          started_at: null,
          completed_at: null,
          artifact_ref: null,
        };
        writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`, "utf8");
        rmSync(join(interruptedRunDir, "evidence.json"), { force: true });
        rmSync(join(interruptedRunDir, "executor.log"), { force: true });

        rmSync(markerPath, { force: true });
        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-CD34",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(readFileSync(join(root, TICKET_REL), "utf8")).toContain("item_status: review");
        expect(existsSync(join(root, ARTIFACT_NAME))).toBe(true);
        const mergedRuns = readdirSync(join(root, EXECUTION_REL, "runs", "register", "PJR-CD34"));
        expect(mergedRuns).toHaveLength(1);
        const resumedRunId = interruptedRunId;
        expect(resumedRunId).toBeDefined();
        expect(
          existsSync(
            join(
              root,
              EXECUTION_REL,
              "runs",
              "register",
              "PJR-CD34",
              resumedRunId ?? "",
              "evidence.json",
            ),
          ),
        ).toBe(true);
        const resultFiles = listRunRecords(join(root, EXECUTION_REL), "result");
        expect(resultFiles).toHaveLength(1);
        const result = readFileSync(resultFiles[0], "utf8");
        expect(result.match(/## 2\. 変更ファイル\n\n([\s\S]*?)\n\n## 3\./u)?.[1]).toBe(
          `- \`${ARTIFACT_NAME}\`: 変更内容を result に記録した。`,
        );
        expect(worktreePathFor(root)).toBeNull();
      });
    },
  );

  it("refuses to resume an item that has no exec worktree", { timeout: 60_000 }, async () => {
    await withRepo(async ({ worktreeBase }) => {
      const stderr: string[] = [];
      vi.spyOn(process.stdout, "write").mockImplementation(() => true);
      vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
        stderr.push(String(chunk));
        return true;
      });

      await runExec([
        "run",
        "--project",
        "test",
        "--register",
        "PJR-CD34",
        "--worktree",
        "--worktree-base",
        worktreeBase,
        "--resume",
      ]);

      expect(stderr.join("")).toContain("no exec worktree to resume for PJR-CD34");
      expect(process.exitCode).toBe(1);
    });
  });

  it("rejects --resume without --worktree", { timeout: 30_000 }, async () => {
    await withRepo(async () => {
      const stdout: string[] = [];
      vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
        stdout.push(String(chunk));
        return true;
      });
      vi.spyOn(process.stderr, "write").mockImplementation(() => true);

      await runExec(["run", "--project", "test", "--register", "PJR-CD34", "--resume"]);

      expect(stdout.join("")).toContain(
        "--resume and --force-restart require register worktree mode; use --worktree or configure run.register_execution: worktree.",
      );
      expect(process.exitCode).toBe(1);
    });
  });
});
