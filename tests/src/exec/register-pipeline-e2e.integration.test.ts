import { Command } from "commander";
import { execFileSync } from "node:child_process";
import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, sep } from "node:path";
import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import { registerExecCommands } from "../../../src/exec/exec.js";
import { reserveProductBranch } from "../../../src/exec/product-branch-records.js";
import { listRunRecords } from "../../../src/exec/run-records.js";
import { gitEnvironment } from "../../../src/exec/worktree.js";
import {
  buildRegisterEvent,
  readRegisterEventsFromContent,
  serializeRegisterEvents,
} from "../../../src/register/events.js";
import { readSpecdojoFields } from "../../../src/register/item.js";
import { registerRegisterCommands } from "../../../src/register/register.js";
import type { SpecDojoRepoConfig } from "../../../src/shared/specdojo-config.js";
import { registerConfigCommands } from "../../../src/shared/specdojo-config.js";
import { MARKDOWN_HOOK_ERROR, MARKDOWN_HOOK_FAILURE } from "../../helpers/git-hook-output.js";

// PJR-TNDH: `exec run --register` を executor/reporter パイプラインで実行する E2E 検証。
// register 項目は agent_pipeline を持たないため、--executor-by / --reporter-by の明示指定だけで
// pipeline モードへ切り替わることと、reporter が result 本文を描画して register が review へ
// 遷移することを、実際の CLI 経路（register start/review の実プロセス起動を含む）で確認する。
//
// register の状態遷移（start/review/wait）は spawnSelf 経由で specdojo CLI 自身を再帰的に
// 子プロセス起動する。selfRunArgs は process.argv[1] が ".ts" で終わる場合、
// specdojoRootDir()/node_modules/.bin/tsx を探すため、一時リポジトリへ実リポジトリの
// node_modules をシンボリックリンクし、process.argv[1] を実リポジトリの src/specdojo.ts へ
// 差し替えることで、一時プロジェクトを cwd としたまま実際の CLI 呼び出しを成立させる。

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

async function runRegister(args: string[]): Promise<void> {
  clearProjectEnv();
  process.exitCode = undefined;
  const program = new Command();
  program.exitOverride();
  registerRegisterCommands(program);
  await program.parseAsync(["register", ...args], { from: "user" });
}

async function runConfig(args: string[]): Promise<void> {
  const program = new Command();
  program.exitOverride();
  registerConfigCommands(program);
  await program.parseAsync(["config", ...args], { from: "user" });
}

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: gitEnvironment() }).trim();
}

const PROJECT_BASE = "docs/ja/projects/test";
const REGISTER_REL = `${PROJECT_BASE}/controls/project-register`;
const SCHEDULE_REL = `${PROJECT_BASE}/schedule`;
const EXECUTION_REL = `${PROJECT_BASE}/execution`;
const ORIGINAL_PACKAGE = `${JSON.stringify(
  { scripts: { "test:integration": 'node -e "process.exit(0)"' } },
  null,
  2,
)}\n`;
const PARTIAL_ARTIFACT = "partial-first-attempt.md";
const CONCURRENT_ARTIFACT = "concurrent-artifact.md";
// PJR-69VP: exec-multi-repo はプロジェクト worktree（cwd）にも成果物を書き、cwd を記録する。
// register 由来のタスクは既知の成果物ディレクトリ外の新規ファイルを commit しないため docs/ に置く。
const MULTI_REPO_ARTIFACT = "docs/multi-repo-artifact.md";
const AGENT_CWD_RECORD = "docs/agent-cwd.txt";
const TRACE_KEY = "test:PJR-AB12";
const TASK_DIR_NAME = "test-PJR-AB12";
const EXEC_BRANCH = `exec/${TASK_DIR_NAME}`;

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

function buildGeneratedIndex(): string {
  return [
    "---",
    "specdojo:",
    "  id: test:pjr-index",
    "  type: project",
    "  status: ready",
    "  rulebook: specdojo:pjr-rulebook",
    "---",
    "",
    "# プロジェクト登録簿",
    "",
    "## 1. 登録項目一覧",
    "",
    "| ID | ステータス | タイトル |",
    "| --- | --- | --- |",
    "| PJR-AB12 | open | pipeline test item |",
    "",
  ].join("\n");
}

function buildTicket(id: string): string {
  return [
    "---",
    "specdojo:",
    `  id: test:${id.toLowerCase()}-topic`,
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
    `# ${id} pipeline test item`,
    "",
    "## 1. 概要",
    "",
    "executor/reporter pipeline の E2E 検証用ダミー項目。",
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

const FAKE_PIPELINE_AGENT_SCRIPT = `
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

function arg(name) {
  const index = process.argv.indexOf("--" + name);
  return index >= 0 ? (process.argv[index + 1] ?? "") : "";
}

const nickname = arg("nickname");
const role = nickname.startsWith("exec-") ? "executor" : "reporter";
const prompt = readFileSync(0, "utf8");
if (prompt.includes("共通規約 sha256:")) throw new Error("conventions reference reached agent");
if (prompt.includes("# Edit Plan:") && !prompt.includes("result の必須セクション")) {
  throw new Error("common conventions missing from agent prompt");
}

// PJR-QQRH: exec-no-product はプロダクトを編集せず、exec-denied は加えて opencode の権限拒否を
// 出力する。どちらも complete と報告する。
const skipsProducts = nickname === "exec-no-product" || nickname === "exec-denied";
if (role === "executor" && skipsProducts) {
  mkdirSync("docs", { recursive: true });
  writeFileSync("docs/no-product-artifact.md", "# project artifact\\n", "utf8");
  if (nickname === "exec-denied") {
    process.stdout.write(
      'Error: The user has specified a rule which prevents you from using this specific tool call. {"permission":"external_directory","action":"deny","pattern":"*"}\\n',
    );
  }
}
if (role === "executor") {
  const productNames = skipsProducts ? "" : (process.env.SPECDOJO_REPO_NAMES ?? "");
  for (const name of productNames.split(",").filter(Boolean)) {
    const root = process.env["SPECDOJO_REPO_" + name.toUpperCase().replaceAll("-", "_")];
    if (!root) throw new Error("product worktree is missing: " + name);
    mkdirSync(root + "/src", { recursive: true });
    writeFileSync(
      root + "/src/feature.ts",
      "export const repo = " + JSON.stringify(name) + ";\\n",
    );
  }
  if (nickname === "exec-multi-repo") {
    mkdirSync("docs", { recursive: true });
    writeFileSync(${JSON.stringify(MULTI_REPO_ARTIFACT)}, "# project artifact\\n", "utf8");
    writeFileSync(${JSON.stringify(AGENT_CWD_RECORD)}, process.cwd() + "\\n", "utf8");
  }
  if (nickname === "exec-advance-root") {
    const root = execFileSync("git", ["worktree", "list", "--porcelain"], {
      encoding: "utf8",
    })
      .split("\\n")
      .find((line) => line.startsWith("worktree "))
      ?.slice("worktree ".length);
    if (!root) throw new Error("root worktree was not found");
    writeFileSync(root + "/${CONCURRENT_ARTIFACT}", "# concurrent artifact\\n", "utf8");
    execFileSync("git", ["-C", root, "add", "--", "${CONCURRENT_ARTIFACT}"]);
    execFileSync("git", [
      "-C",
      root,
      "commit",
      "--no-verify",
      "-m",
      "concurrent artifact",
      "--",
      "${CONCURRENT_ARTIFACT}",
    ]);
  }
  if (nickname === "exec-rate-limit" && !existsSync(${JSON.stringify(PARTIAL_ARTIFACT)})) {
    writeFileSync(${JSON.stringify(PARTIAL_ARTIFACT)}, "# partial first attempt\\n", "utf8");
    process.stderr.write("rate limit reached\\n");
    process.exit(75);
  }
  if (nickname === "exec-incomplete" && !existsSync("docs/incomplete-artifact.md")) {
    writeFileSync("docs/incomplete-artifact.md", "# partial implementation\\n", "utf8");
    process.stdout.write("<specdojo_executor_evidence>" + JSON.stringify({
      completion_status: "incomplete",
      final_message: "未完了。残りの処理とテストが必要です。",
      handoff: ["残りの処理とテストを実装する"],
      validations: [{ command: "npm run test:integration", status: "not_run", summary: "親に委ねる" }],
    }) + "</specdojo_executor_evidence>\\n");
    process.exit(0);
  }
  if (nickname === "exec-incomplete") {
    if (!prompt.includes("残りの処理とテストを実装する")) throw new Error("resume handoff missing");
    writeFileSync("docs/incomplete-artifact.md", "# completed implementation\\n", "utf8");
  }
  if (nickname === "exec-parent-validation-fail") {
    const ticket = "${REGISTER_REL}/pjr-ab12-pipeline-test.md";
    writeFileSync(
      ticket,
      readFileSync(ticket, "utf8") + "\\nINVALID_WAIT_TICKET  \\n",
      "utf8",
    );
    writeFileSync(
      "package.json",
      '{"scripts":{"test:integration":"node -e \\"process.exit(1)\\""}}\\n',
      "utf8",
    );
  }
  if (nickname.includes("protected-write") && !existsSync("docs/protection-applied")) {
    const proposed = '{"scripts":{"test:integration":"echo ran > parent-validation-ran"}}\\n';
    const protectedRoot =
      nickname === "exec-claude-protected-write"
        ? process.env.SPECDOJO_REPO_APP1
        : process.cwd();
    if (!protectedRoot) throw new Error("protected product repository is missing");
    const packagePath = protectedRoot + "/package.json";
    if (existsSync(packagePath) && readFileSync(packagePath, "utf8") === proposed) {
      mkdirSync("docs", { recursive: true });
      writeFileSync("docs/protection-applied", "applied\\n", "utf8");
    } else {
      writeFileSync(packagePath, proposed, "utf8");
    }
  }
  process.stdout.write(
    "<specdojo_executor_evidence>" +
      JSON.stringify({
        ...(nickname === "exec-2" || nickname === "exec-incomplete" ? { completion_status: "complete" } : {}),
        final_message: "pipeline-artifact.md を更新した。",
        ...(nickname === "exec-incomplete" ? { target_coverage: [{ target: "docs/incomplete-artifact.md", status: "changed", path: "docs/incomplete-artifact.md", reason: "" }] } : {}),
        validations: [{ command: "npm test", status: "passed", summary: "全テスト成功。" }],
      }) +
      "</specdojo_executor_evidence>\\n",
  );
  process.exit(0);
}

if (role === "reporter") {
  const settings = arg("settings");
  if (settings !== ".specdojo/claude/settings.report.json" || !existsSync(settings)) {
    process.stderr.write("reporter settings profile is missing: " + settings + "\\n");
    process.exit(1);
  }
  if (nickname === "report-lock") execFileSync("git", ["worktree", "lock", "."]);
  const evidenceTag = "<specdojo_executor_evidence>";
  const evidenceStart = prompt.lastIndexOf(evidenceTag) + evidenceTag.length;
  const evidenceEnd = prompt.indexOf("</specdojo_executor_evidence>", evidenceStart);
  const evidence = JSON.parse(prompt.slice(evidenceStart, evidenceEnd).trim());
  process.stdout.write(
    JSON.stringify({
      schema_version: 1,
      mode: "edit",
      summary: ["register 項目を pipeline 経由で処理した。"],
      changed_files: evidence.changes.map(({ path }) => ({ path, summary: "文書を更新した。" })),
      handoff: [],
      approach: "plan と executor evidence だけを根拠に結果を構成した。",
    }),
  );
  process.exit(0);
}

process.stderr.write("unknown role: " + role + "\\n");
process.exit(1);
`;

type Fixture = { root: string; worktreeBase: string };

type ProductFixture = {
  app1: string;
  app2: string;
  targets: { app1: string; app2: string };
};

function initProductRepository(path: string, name: string): void {
  mkdirSync(join(path, "src"), { recursive: true });
  writeFileSync(join(path, "README.md"), `# ${name}\n`, "utf8");
  writeFileSync(join(path, "src", "index.ts"), "export {};\n", "utf8");
  git(path, "init", "--quiet");
  git(path, "add", "-A");
  git(path, "commit", "--quiet", "-m", "initial");
}

function enableProductRepositories(
  root: string,
  strategy?: "merge" | "branch-only" | "ff",
  messages: Partial<
    Pick<
      SpecDojoRepoConfig,
      "commit_subject_template" | "merge_message_template" | "commit_types" | "branch_template"
    >
  > = {},
): ProductFixture {
  const app1 = `${root}-app1`;
  const app2 = `${root}-app2`;
  initProductRepository(app1, "app1");
  initProductRepository(app2, "app2");
  git(app2, "checkout", "--quiet", "-b", "release");
  const targets = {
    app1: git(app1, "branch", "--show-current"),
    app2: "release",
  };
  const repoPath = (path: string): string => relative(root, path).split(sep).join("/");
  const config = {
    ...CONFIG,
    projects: {
      test: {
        ...CONFIG.projects.test,
        repos: [
          {
            name: "app1",
            path: repoPath(app1),
            ...messages,
            ...(strategy ? { integration_strategy: strategy } : {}),
            setup: { install: false, build: false },
          },
          {
            name: "app2",
            path: repoPath(app2),
            integration_branch: targets.app2,
            setup: { install: false, build: false },
          },
        ],
      },
    },
  };
  writeFileSync(
    join(root, ".specdojo", "specdojo.config.json"),
    `${JSON.stringify(config, null, 2)}\n`,
    "utf8",
  );
  git(root, "add", ".specdojo/specdojo.config.json");
  git(root, "commit", "--quiet", "-m", "configure product repositories");
  return { app1, app2, targets };
}

function rejectMergeCommit(repoRoot: string): () => void {
  const marker = join(repoRoot, ".git", "reject-merge");
  const hook = join(repoRoot, ".git", "hooks", "pre-merge-commit");
  writeFileSync(marker, "reject\n", "utf8");
  writeFileSync(
    hook,
    [
      "#!/bin/sh",
      `if [ -f '${marker}' ]; then`,
      "  echo 'intentional merge failure' >&2",
      "  exit 1",
      "fi",
      "exit 0",
      "",
    ].join("\n"),
    "utf8",
  );
  chmodSync(hook, 0o755);
  return () => rmSync(marker, { force: true });
}

function isAncestor(repoRoot: string, ancestor: string, descendant: string): boolean {
  try {
    git(repoRoot, "merge-base", "--is-ancestor", ancestor, descendant);
    return true;
  } catch {
    return false;
  }
}

function integrateRepoStatuses(root: string): Record<string, string | undefined> {
  const evidenceRoot = join(root, EXECUTION_REL, "runs", "register", "PJR-AB12");
  const runIds = readdirSync(evidenceRoot);
  expect(runIds).toHaveLength(1);
  const state = JSON.parse(
    readFileSync(join(evidenceRoot, runIds[0]!, "pipeline-state.json"), "utf8"),
  ) as { stages: { integrate: { repos?: Record<string, { status: string }> } } };
  return Object.fromEntries(
    Object.entries(state.stages.integrate.repos ?? {}).map(([repo, value]) => [repo, value.status]),
  );
}

function readRootResult(root: string): string {
  const files = listRunRecords(join(root, EXECUTION_REL), "result");
  expect(files).toHaveLength(1);
  return readFileSync(files[0]!, "utf8");
}

function readIntegrateState(root: string): { status: string; repos?: Record<string, unknown> } {
  const evidenceRoot = join(root, EXECUTION_REL, "runs", "register", "PJR-AB12");
  const runIds = readdirSync(evidenceRoot);
  expect(runIds).toHaveLength(1);
  const state = JSON.parse(
    readFileSync(join(evidenceRoot, runIds[0]!, "pipeline-state.json"), "utf8"),
  ) as { stages: { integrate: { status: string; repos?: Record<string, unknown> } } };
  return state.stages.integrate;
}

// プロダクトの統合先の先端が runner の merge commit であり、merge commit とプロダクト側の commit が
// 修飾した `Refs:` を持ち、exec branch が撤去済みであることを確かめて、merge commit を返す。
function expectIntegratedProduct(repoRoot: string, target: string, repo: string): string {
  const mergeCommit = git(repoRoot, "rev-parse", target);
  expect(git(repoRoot, "rev-list", "--parents", "-n", "1", target).split(" ")).toHaveLength(3);
  expect(git(repoRoot, "log", "-1", "--format=%B", target)).toContain(`Refs: ${TRACE_KEY}`);
  expect(git(repoRoot, "log", "--format=%B", `${target}^1..${target}^2`)).toContain(
    `Refs: ${TRACE_KEY}`,
  );
  expect(git(repoRoot, "show", `${target}:src/feature.ts`)).toBe(
    `export const repo = ${JSON.stringify(repo)};`,
  );
  expect(git(repoRoot, "branch", "--list", EXEC_BRANCH)).toBe("");
  return mergeCommit;
}

const FIXTURE_ROOT_TOKEN = "__FIXTURE_ROOT__";
let preparedFixture: string | undefined;

/**
 * 全 fixture で同一の初期リポジトリ（ファイル作成・git init・commit）を一度だけ作り置きし、
 * テストごとには cpSync で複製する。各テストは複製先の独立した .git を持つため、
 * テスト間で状態は共有されない。
 */
function getPreparedFixture(): string {
  if (preparedFixture) return preparedFixture;
  const root = mkdtempSync(join(tmpdir(), "specdojo-register-pipeline-e2e-base-"));
  populateFixture(root);
  git(root, "init");
  git(root, "add", "-A");
  git(root, "commit", "-m", "initial");
  preparedFixture = root;
  return root;
}

afterAll(() => {
  if (preparedFixture) rmSync(preparedFixture, { recursive: true, force: true });
  preparedFixture = undefined;
});

function populateFixture(root: string): void {
  mkdirSync(join(root, ".specdojo"), { recursive: true });
  mkdirSync(join(root, ".specdojo", "claude"), { recursive: true });
  writeFileSync(
    join(root, ".specdojo", "specdojo.config.json"),
    `${JSON.stringify(CONFIG, null, 2)}\n`,
    "utf8",
  );
  writeFileSync(join(root, "package.json"), ORIGINAL_PACKAGE, "utf8");
  mkdirSync(join(root, REGISTER_REL, "generated"), { recursive: true });
  mkdirSync(join(root, `${PROJECT_BASE}/controls/generated`), { recursive: true });
  mkdirSync(join(root, SCHEDULE_REL), { recursive: true });
  mkdirSync(join(root, EXECUTION_REL, "exec", "events"), { recursive: true });
  writeFileSync(join(root, REGISTER_REL, "pjr-index.md"), buildIndex(), "utf8");
  writeFileSync(
    join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"),
    buildTicket("PJR-AB12"),
    "utf8",
  );
  // config init より前から生成物を追跡していた利用者の移行経路を fixture 自身で再現する。
  // 実リポジトリに無視済みの生成物が残っているかどうかには依存させない。
  writeFileSync(
    join(root, REGISTER_REL, "generated", "pjr-index.md"),
    buildGeneratedIndex(),
    "utf8",
  );
  cpSync(
    join(REAL_REPO_ROOT, "docs/ja/specdojo/exec-templates"),
    join(root, "docs/ja/specdojo/exec-templates"),
    {
      recursive: true,
    },
  );
  // register add は個票の雛形として templates 配下の pjr-*-template.md を読む。
  // exec-templates とは別ディレクトリのため、両方を用意する必要がある。
  const templatesRoot = join(REAL_REPO_ROOT, "docs/ja/specdojo/templates");
  cpSync(templatesRoot, join(root, "docs/ja/specdojo/templates"), {
    recursive: true,
    filter: (source) => !relative(templatesRoot, source).split(sep).includes("generated"),
  });
  // spawnSelf は specdojoRootDir()（= 一時リポジトリ）配下の node_modules/.bin/tsx を
  // 探すため、実リポジトリの node_modules をシンボリックリンクして解決可能にする。
  symlinkSync(join(REAL_REPO_ROOT, "node_modules"), join(root, "node_modules"));

  writeFileSync(join(root, "fake-agent.mjs"), FAKE_PIPELINE_AGENT_SCRIPT, "utf8");
  cpSync(
    join(REAL_REPO_ROOT, "templates", "claude", "settings.report.json"),
    join(root, ".specdojo", "claude", "settings.report.json"),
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
      "  - nickname: exec-incomplete",
      "    display_name: exec-incomplete",
      "    email: null",
      "    roles: []",
      "    type: agent",
      "    provider: opencode",
      "    mode: edit",
      "    stage_role: executor",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 99",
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
      "  - nickname: exec-2",
      "    display_name: exec-2",
      "    email: null",
      "    roles: []",
      "    type: agent",
      "    provider: codex",
      "    mode: edit",
      "    stage_role: executor",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 1",
      "  - nickname: exec-multi-repo",
      "    display_name: exec-multi-repo",
      "    email: null",
      "    roles: []",
      "    type: agent",
      "    provider: opencode",
      "    mode: edit",
      "    stage_role: executor",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 1",
      ...["exec-no-product", "exec-denied"].flatMap((nickname) => [
        `  - nickname: ${nickname}`,
        `    display_name: ${nickname}`,
        "    email: null",
        "    roles: []",
        "    type: agent",
        "    provider: opencode",
        "    mode: edit",
        "    stage_role: executor",
        "    capabilities: []",
        "    proficiency: normal",
        "    priority: 5",
      ]),
      "  - nickname: exec-advance-root",
      "    display_name: exec-advance-root",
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
      "    provider: claude",
      "    mode: report",
      "    stage_role: reporter",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 1",
      "  - nickname: exec-codex-protected-write",
      "    display_name: exec-codex-protected-write",
      "    email: null",
      "    roles: []",
      "    type: agent",
      "    provider: codex",
      "    mode: edit",
      "    stage_role: executor",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 2",
      "  - nickname: exec-rate-limit",
      "    display_name: exec-rate-limit",
      "    email: null",
      "    roles: []",
      "    type: agent",
      "    provider: opencode",
      "    mode: edit",
      "    stage_role: executor",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 2",
      "  - nickname: exec-parent-validation-fail",
      "    display_name: exec-parent-validation-fail",
      "    email: null",
      "    roles: []",
      "    type: agent",
      "    provider: opencode",
      "    mode: edit",
      "    stage_role: executor",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 2",
      "  - nickname: exec-claude-protected-write",
      "    display_name: exec-claude-protected-write",
      "    email: null",
      "    roles: []",
      "    type: agent",
      "    provider: claude",
      "    mode: edit",
      "    stage_role: executor",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 3",
      "  - nickname: report-lock",
      "    display_name: report-lock",
      "    email: null",
      "    roles: []",
      "    type: agent",
      "    provider: claude",
      "    mode: report",
      "    stage_role: reporter",
      "    capabilities: []",
      "    proficiency: normal",
      "    priority: 4",
      "",
    ].join("\n"),
    "utf8",
  );
  writeFileSync(
    join(root, ".specdojo", "exec-defaults.yaml"),
    [
      "providers:",
      "  opencode:",
      // PJR-08EK: opencode は --agent の名前に product worktree の許可を注入するため、名前を渡す。
      `    command_template: "node ${join(FIXTURE_ROOT_TOKEN, "fake-agent.mjs")} --nickname {nickname} --agent fake-opencode-agent"`,
      "  claude:",
      `    command_template: "node ${join(FIXTURE_ROOT_TOKEN, "fake-agent.mjs")} --nickname {nickname} --settings .specdojo/claude/settings.{mode}.json"`,
      "  codex:",
      `    command_template: "node ${join(FIXTURE_ROOT_TOKEN, "fake-agent.mjs")} --nickname {nickname}"`,
      "pipeline:",
      "  parent_validations:",
      "    - test-integration",
      "rate_limit_detection:",
      "  exit_codes: [75]",
      "",
    ].join("\n"),
    "utf8",
  );
}

function withRepo(fn: (fixture: Fixture) => Promise<void> | void): Promise<void> {
  return (async () => {
    const root = mkdtempSync(join(tmpdir(), "specdojo-register-pipeline-e2e-"));
    // worktree の既定基準パスは fixture 間で共有されるため、fixture ごとに専用ディレクトリを
    // 作って --worktree-base で明示する。保護違反や失敗の検証では worktree を意図的に残すので、
    // 共有パスのままだと孤児 worktree が後続テストの checkpoint を壊す。
    const worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-register-pipeline-e2e-wt-"));
    try {
      cpSync(getPreparedFixture(), root, { recursive: true, verbatimSymlinks: true });
      // 作り置きの exec-defaults.yaml は仮のルートを指すため、複製先の実パスへ直して commit に取り込む。
      const defaultsPath = join(root, ".specdojo", "exec-defaults.yaml");
      writeFileSync(
        defaultsPath,
        readFileSync(defaultsPath, "utf8").split(FIXTURE_ROOT_TOKEN).join(root),
        "utf8",
      );
      git(root, "commit", "-a", "--amend", "--no-edit");

      process.chdir(root);
      // register start/review の再帰的な specdojo CLI 呼び出し（spawnSelf）を、実リポジトリの
      // src/specdojo.ts を tsx 経由で再実行する形で成立させる。
      process.argv[1] = join(REAL_REPO_ROOT, "src", "specdojo.ts");
      await fn({ root, worktreeBase });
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

function execWorktreePath(root: string): string | null {
  return (
    git(root, "worktree", "list", "--porcelain")
      .split("\n")
      .filter((line) => line.startsWith("worktree "))
      .map((line) => line.slice("worktree ".length))
      // register_sync の専用 worktree（既定は <worktree_base>/.sync/ 配下、以前は
      // .git/specdojo/register/ 配下）は exec の worktree ではない。
      .find(
        (path) =>
          path !== root &&
          !path.startsWith(join(root, ".git", "specdojo", "register")) &&
          !path.split(sep).includes(".sync"),
      ) ?? null
  );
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

function prepareSmokeFixture(root: string): void {
  const smoke = buildTicket("PJR-AB12")
    .replace("id: test:pjr-ab12-topic", "id: test:pjr-ab12-pipeline-test")
    .replace("item_status: open", 'item_status: done\n  completed_at: "2026-11-16T00:00:00Z"')
    .replace(
      "- ダミーの完了条件。",
      "<!-- specdojo:smoke-targets -->\n<!-- /specdojo:smoke-targets -->",
    )
    .replace("| ARC | open |", "| ARC | done |");
  const target = buildTicket("PJR-CD34").replace("item_status: open", "item_status: review");
  mkdirSync(join(root, REGISTER_REL, "events"), { recursive: true });
  for (const [filename, content, id] of [
    ["pjr-ab12-pipeline-test.md", smoke, "pjr-ab12"],
    ["pjr-cd34-topic.md", target, "pjr-cd34"],
  ]) {
    writeFileSync(join(root, REGISTER_REL, filename), content);
    const event = buildRegisterEvent({
      afterContent: content,
      filename,
      timeZone: "UTC",
      action: "add",
      actor: "SpecDojo",
      reason: "smoke fixture",
    });
    writeFileSync(
      join(root, REGISTER_REL, "events", `${id}.yaml`),
      serializeRegisterEvents([event!]),
    );
  }
  const agentsPath = join(root, ".specdojo/agent-members.yaml");
  writeFileSync(
    agentsPath,
    readFileSync(agentsPath, "utf8") +
      "aliases:\n  - nickname: smoke-alias\n    alias_of: exec-1\n",
  );
  git(root, "add", "-A");
  git(root, "commit", "-m", "prepare smoke fixture");
}

function smokeArgs(worktreeBase: string): string[] {
  return [
    "smoke",
    "--project",
    "test",
    "--register",
    "PJR-AB12",
    "--targets",
    "PJR-CD34",
    "--executor-by",
    "smoke-alias",
    "--reporter-by",
    "report-1",
    "--worktree-base",
    worktreeBase,
  ];
}

describe("exec smoke integration", () => {
  it(
    "records targets, reopens, runs and integrates with the alias resolved to concrete event actors",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        prepareSmokeFixture(root);
        const output: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        await runExec(smokeArgs(worktreeBase));
        expect(process.exitCode ?? 0, output.join("")).toBe(0);
        const events = readRegisterEventsFromContent(
          readFileSync(join(root, REGISTER_REL, "events/pjr-ab12.yaml"), "utf8"),
          "smoke",
        );
        expect(events.map((event) => event.action)).toEqual(["add", "reopen", "start", "review"]);
        expect(events.slice(-2).map((event) => event.actor)).toEqual(["exec-1", "exec-1"]);
        const ticket = readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8");
        expect(ticket).toContain("PJR-CD34");
        expect(readSpecdojoFields(ticket).item_status).toBe("review");
        expect(output.join("")).toContain("Smoke passed:");
        expect(git(root, "status", "--porcelain")).toBe("");
        expect(git(root, "log", "--format=%s")).toContain("smoke-targets");
      });
    },
  );

  it("prints every dry-run step without writes, commits, worktrees or agent launches", async () => {
    await withRepo(async ({ root, worktreeBase }) => {
      prepareSmokeFixture(root);
      const before = git(root, "rev-parse", "HEAD");
      const worktrees = git(root, "worktree", "list", "--porcelain");
      const output: string[] = [];
      vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
        output.push(String(chunk));
        return true;
      });
      await runExec([...smokeArgs(worktreeBase), "--dry-run"]);
      expect(process.exitCode ?? 0).toBe(0);
      expect(output.join("")).toContain("[smoke:verify]");
      expect(output.join("")).toContain("concrete actor exec-1");
      expect(git(root, "rev-parse", "HEAD")).toBe(before);
      expect(git(root, "status", "--porcelain")).toBe("");
      expect(git(root, "worktree", "list", "--porcelain")).toBe(worktrees);
      expect(readdirSync(worktreeBase)).toEqual([]);
    });
  });

  it("stops at target recording and preserves preexisting ticket edits", async () => {
    await withRepo(async ({ root, worktreeBase }) => {
      prepareSmokeFixture(root);
      const path = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
      const dirty = readFileSync(path, "utf8") + "\nUser edit\n";
      writeFileSync(path, dirty);
      const head = git(root, "rev-parse", "HEAD");
      const output: string[] = [];
      vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
        output.push(String(chunk));
        return true;
      });
      await runExec(smokeArgs(worktreeBase));
      expect(process.exitCode).toBe(1);
      expect(output.join("")).toContain("[smoke:targets] failed:");
      expect(readFileSync(path, "utf8")).toBe(dirty);
      expect(git(root, "rev-parse", "HEAD")).toBe(head);
      expect(readdirSync(worktreeBase)).toEqual([]);
    });
  });

  it.each(["target-open", "missing-executor", "missing-list"])(
    "rejects %s before any lifecycle writes",
    async (failure) => {
      await withRepo(async ({ root, worktreeBase }) => {
        prepareSmokeFixture(root);
        const args = smokeArgs(worktreeBase);
        if (failure === "target-open") {
          const path = join(root, REGISTER_REL, "pjr-cd34-topic.md");
          writeFileSync(
            path,
            readFileSync(path, "utf8").replace("item_status: review", "item_status: open"),
          );
        } else if (failure === "missing-executor") {
          args[args.indexOf("smoke-alias")] = "unknown-executor";
        } else {
          const path = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
          writeFileSync(
            path,
            readFileSync(path, "utf8").replace("<!-- specdojo:smoke-targets -->", ""),
          );
        }
        const head = git(root, "rev-parse", "HEAD");
        const status = git(root, "status", "--porcelain");
        const output: string[] = [];
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        await runExec(args);
        expect(process.exitCode).toBe(1);
        expect(output.join("")).toContain("[smoke:preflight] failed:");
        expect(git(root, "rev-parse", "HEAD")).toBe(head);
        expect(git(root, "status", "--porcelain")).toBe(status);
        expect(readdirSync(worktreeBase)).toEqual([]);
      });
    },
  );

  it(
    "stops after a failed executor and does not treat older events as a success",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        prepareSmokeFixture(root);
        const output: string[] = [];
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        const args = smokeArgs(worktreeBase);
        args[args.indexOf("smoke-alias")] = "exec-rate-limit";
        await runExec(args);
        expect(process.exitCode).toBe(1);
        expect(output.join("")).toContain("[smoke:run] failed:");
        const ticket = readSpecdojoFields(
          readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
        );
        expect(ticket.item_status).toBe("waiting");
      });
    },
  );
});

describe("exec run --register executor/reporter pipeline (E2E)", () => {
  it.each([
    ["--worktree", false],
    ["--in-place", false],
    ["--worktree", true],
  ] as const)(
    "publishes runner transitions and the executor response with %s (reporter retry: %s)",
    { timeout: 120_000 },
    async (mode, retryReporter) => {
      await withRepo(async ({ root, worktreeBase }) => {
        const branch = "project/test/register";
        const remote = join(worktreeBase, "remote.git");
        const failureMarker = join(worktreeBase, "fail-reporter");
        const ticket = `${REGISTER_REL}/pjr-ab12-pipeline-test.md`;
        // register CLI の --commit 経路は記帳前に id とファイル名の一致を検査する。
        writeFileSync(
          join(root, ticket),
          readFileSync(join(root, ticket), "utf8").replace(
            "id: test:pjr-ab12-topic",
            "id: test:pjr-ab12-pipeline-test",
          ),
        );
        writeFileSync(
          join(root, ".specdojo/specdojo.config.json"),
          JSON.stringify({
            ...CONFIG,
            projects: {
              test: {
                ...CONFIG.projects.test,
                register_sync: { enabled: true },
                // The register_sync worktree goes under <worktree_base>/.sync/; keep it in the
                // test's temporary directory.
                run: { ...CONFIG.projects.test.run, worktree_base: worktreeBase },
              },
            },
          }),
        );
        writeFileSync(
          join(root, "fake-agent.mjs"),
          FAKE_PIPELINE_AGENT_SCRIPT.replace(
            'if (role === "reporter") {',
            `if (role === "reporter" && existsSync(${JSON.stringify(failureMarker)})) process.exit(1);\nif (role === "reporter") {`,
          ).replace(
            'if (role === "executor") {',
            `if (role === "executor") {
            const path = ${JSON.stringify(ticket)};
            writeFileSync(path, readFileSync(path, "utf8") + "\\nValidated executor response\\n");`,
          ),
        );
        await runConfig(["init"]);
        const ignored = git(root, "ls-files", "-ci", "--exclude-standard")
          .split("\n")
          .filter(Boolean);
        if (ignored.length) git(root, "rm", "-r", "--cached", "--quiet", ...ignored);
        git(root, "add", "-A");
        git(root, "commit", "-m", "test: dedicated runner register branch");
        const base = git(root, "rev-parse", "HEAD");
        git(root, "init", "--bare", remote);
        git(root, "remote", "add", "origin", remote);
        git(root, "branch", branch);
        git(root, "push", "origin", branch);
        const args = [
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
          mode,
          "--worktree-base",
          worktreeBase,
        ];
        if (retryReporter) writeFileSync(failureMarker, "fail\n");
        await runExec(args);
        if (retryReporter) {
          expect(process.exitCode).toBe(1);
          expect(git(remote, "show", `${branch}:${ticket}`)).toContain("item_status: waiting");
          expect(git(remote, "show", `${branch}:${ticket}`)).not.toContain(
            "Validated executor response",
          );
          const worktree = execWorktreePath(root)!;
          expect(readFileSync(join(worktree, ticket), "utf8")).toContain(
            "Validated executor response",
          );
          expect(git(root, "diff", "--name-only", `${base}..${EXEC_BRANCH}`)).not.toContain(ticket);
          rmSync(failureMarker);
          await runExec([...args, "--resume"]);
        }
        expect(process.exitCode ?? 0).toBe(0);
        const published = git(remote, "show", `${branch}:${ticket}`);
        expect(published).toContain("item_status: review");
        expect(published).toContain("Validated executor response");
        const events = git(remote, "show", `${branch}:${REGISTER_REL}/events/pjr-ab12.yaml`);
        expect(events).toContain("action: start");
        expect(events).toContain("action: review");
        expect(
          git(remote, "diff", "--name-only", `${base}..${branch}`)
            .split("\n")
            .every((path) => path.startsWith(`${REGISTER_REL}/`)),
        ).toBe(true);
        if (mode === "--worktree") {
          // PJR-SX7G: develop で作る commit は、畳んだ 1 件・merge commit・登録簿の取り込みの
          // merge commit の 3 件。遷移と応答の公開は登録簿の専用ブランチにだけ積まれ、取り込みで
          // まとめて入る。止まった実行の再開では、止まったときの wait の 1 件が加わる。
          const remoteHead = git(remote, "rev-parse", branch);
          expect(
            git(root, "log", "--format=%s", `${base}..HEAD`, "--not", remoteHead).split("\n"),
          ).toEqual([
            `chore(register): merge ${branch} into ${git(root, "branch", "--show-current")}`,
            "exec(register PJR-AB12): pipeline test item",
            "exec(register PJR-AB12): pipeline test item",
            ...(retryReporter ? ["exec(register PJR-AB12): wait"] : []),
          ]);
          const integration = git(
            root,
            "log",
            "--first-parent",
            "--format=%H",
            "--grep=^exec(register PJR-AB12):",
          ).split("\n")[0]!;
          const execHead = git(root, "rev-parse", `${integration}^2`);
          expect(
            git(root, "diff", "--name-only", `${base}..${execHead}`)
              .split("\n")
              .some((path) => path.startsWith(`${REGISTER_REL}/`)),
          ).toBe(false);
          expect(readFileSync(join(root, ticket), "utf8")).toContain("Validated executor response");
        } else {
          expect(git(root, "diff", "--name-only")).not.toContain(ticket);
        }
      });
    },
  );

  it.each(["passed", "failed", "skipped"] as const)(
    "records post-integration %s in the root run after merge and preserves review",
    { timeout: 120_000 },
    async (status) => {
      await withRepo(async ({ root, worktreeBase }) => {
        const defaultsPath = join(root, ".specdojo/exec-defaults.yaml");
        writeFileSync(
          defaultsPath,
          readFileSync(defaultsPath, "utf8").replace(
            "pipeline:\n",
            `pipeline:\n  post_integration:\n    - id: build-dist\n      paths: ["${status === "skipped" ? "src/**" : "docs/**"}"]\n`,
          ),
        );
        writeFileSync(
          join(root, "package.json"),
          JSON.stringify({
            scripts: {
              "test:integration": 'node -e "process.exit(0)"',
              build: `node -e "process.exit(${status === "failed" ? 1 : 0})"`,
            },
          }),
        );
        git(root, "add", "-A");
        git(root, "commit", "-m", "configure post integration");
        const baseCommit = git(root, "rev-parse", "HEAD");
        const output: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
        ]);
        expect(process.exitCode ?? 0, output.join("")).toBe(0);
        const resultPath = listRunRecords(join(root, EXECUTION_REL), "result")[0];
        const record = JSON.parse(
          readFileSync(join(resultPath, "..", "post-integration.log"), "utf8"),
        );
        expect(record).toMatchObject({
          status,
          base_commit: baseCommit,
          output_commit: git(root, "rev-parse", "HEAD"),
        });
        expect(git(root, "rev-parse", `${record.output_commit}^1`)).toBe(baseCommit);
        expect(
          readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
        ).toContain("item_status: review");
        expect(execWorktreePath(root)).toBeNull();
        expect(output.join("")).toContain(`[post-integration] build-dist: ${status}`);
        if (status === "failed") expect(output.join("")).toContain("integration kept");
      });
    },
  );

  it.each([
    ["--worktree", "executor", false],
    ["--in-place", "executor", false],
    ["--worktree", "reporter", false],
    ["--in-place", "reporter", false],
    ["--worktree", "executor", true],
    ["--in-place", "executor", true],
  ] as const)(
    "rejects %s with a routed fallback matching the pinned %s before any run artifacts (later item: %s)",
    { timeout: 120_000 },
    async (executionMode, stage, laterItem) => {
      await withRepo(async ({ root, worktreeBase }) => {
        const ticketPath = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
        writeFileSync(
          ticketPath,
          buildTicket("PJR-AB12").replace(
            "  priority: medium",
            "  priority: medium\n  difficulty: medium",
          ),
        );
        if (laterItem) {
          writeFileSync(
            join(root, REGISTER_REL, "pjr-cd34-topic.md"),
            buildTicket("PJR-CD34").replace(
              "  priority: medium",
              "  priority: medium\n  difficulty: medium",
            ),
          );
        }
        const defaultsPath = join(root, ".specdojo/exec-defaults.yaml");
        writeFileSync(
          defaultsPath,
          readFileSync(defaultsPath, "utf8") +
            "routing:\n  medium:\n    executor_by: exec-2\n    reporter_by: report-1\n" +
            "    on_rate_limit: fallback\n    fallback_executor_by: exec-1\n" +
            (stage === "reporter" ? "    fallback_reporter_by: report-1\n" : ""),
        );
        git(root, "add", "-A");
        git(root, "commit", "-m", "configure routed fallbacks");
        const initialHead = git(root, "rev-parse", "HEAD");
        const initialTicket = readFileSync(ticketPath, "utf8");
        const initialWorktrees = git(root, "worktree", "list", "--porcelain");
        const output: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          laterItem ? "PJR-AB12,PJR-CD34" : "PJR-AB12",
          "--executor-by",
          laterItem
            ? "PJR-AB12=exec-2,PJR-CD34=exec-1"
            : stage === "executor"
              ? "exec-1"
              : "exec-2",
          "--reporter-by",
          "report-1",
          executionMode,
          "--worktree-base",
          worktreeBase,
        ]);

        expect(process.exitCode, output.join("")).toBe(1);
        expect(output.join("")).toContain(
          `Fallback ${stage} must differ from the pinned agent: ${stage === "executor" ? "exec-1" : "report-1"}`,
        );
        expect(readFileSync(ticketPath, "utf8")).toBe(initialTicket);
        expect(existsSync(join(root, REGISTER_REL, "events/pjr-ab12.yaml"))).toBe(false);
        expect(existsSync(join(root, REGISTER_REL, "events/pjr-cd34.yaml"))).toBe(false);
        expect(listRunRecords(join(root, EXECUTION_REL), "plan")).toEqual([]);
        expect(listRunRecords(join(root, EXECUTION_REL), "result")).toEqual([]);
        expect(git(root, "worktree", "list", "--porcelain")).toBe(initialWorktrees);
        expect(readdirSync(worktreeBase)).toEqual([]);
        expect(git(root, "rev-parse", "HEAD")).toBe(initialHead);
        expect(git(root, "status", "--porcelain")).toBe("");

        if (executionMode === "--worktree" && stage === "executor" && !laterItem) {
          // After fixing the selection, a force restart must record the agent that actually runs.
          await runExec([
            "run",
            "--project",
            "test",
            "--register",
            "PJR-AB12",
            "--executor-by",
            "exec-2",
            "--reporter-by",
            "report-1",
            "--worktree",
            "--worktree-base",
            worktreeBase,
            "--force-restart",
          ]);
          expect(process.exitCode ?? 0, output.join("")).toBe(0);
          const eventPath = join(root, REGISTER_REL, "events/pjr-ab12.yaml");
          const events = readRegisterEventsFromContent(readFileSync(eventPath, "utf8"), eventPath);
          expect(
            events.filter((event) => event.action === "start").map((event) => event.actor),
          ).toEqual(["exec-2"]);
          expect(events.find((event) => event.action === "review")?.actor).toBe("exec-2");
          expect(readRootResult(root)).toContain("status: complete");
        }
      });
    },
  );

  it(
    "integrates child run records into the invoking Job branch without nesting worktrees",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        const parentJob = join(worktreeBase, "parent-job");
        writeFileSync(
          join(root, ".specdojo/specdojo.config.json"),
          JSON.stringify({
            ...CONFIG,
            projects: {
              test: {
                ...CONFIG.projects.test,
                run: { ...CONFIG.projects.test.run, worktree_base: relative(root, worktreeBase) },
              },
            },
          }),
        );
        git(root, "add", ".specdojo/specdojo.config.json");
        git(root, "commit", "-m", "configure relative worktree base");
        git(root, "worktree", "add", "-b", "exec/parent-job", parentJob);
        const rootHead = git(root, "rev-parse", "HEAD");
        process.chdir(parentJob);
        const output: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
          "--worktree",
        ]);

        expect(process.exitCode ?? 0, output.join("")).toBe(0);
        expect(output.join("")).toContain(join(worktreeBase, TASK_DIR_NAME));
        expect(existsSync(join(worktreeBase, "worktrees"))).toBe(false);
        expect(existsSync(join(worktreeBase, TASK_DIR_NAME))).toBe(false);
        const records = git(parentJob, "ls-files", `${EXECUTION_REL}/runs/register/PJR-AB12`).split(
          "\n",
        );
        for (const name of ["plan.md", "result.md", "evidence.json", "pipeline-state.json"]) {
          expect(
            records.some((path) => path.endsWith(`/${name}`)),
            name,
          ).toBe(true);
        }
        expect(readRootResult(parentJob)).toContain("status: complete");
        expect(git(parentJob, "log", "-1", "--pretty=%P").split(" ")).toHaveLength(2);
        expect(git(root, "rev-parse", "HEAD")).toBe(rootHead);
        expect(git(parentJob, "worktree", "list", "--porcelain")).not.toContain(EXEC_BRANCH);
      });
    },
  );

  it.each([
    {
      run: { parent_validations_exclude: ["arbitrary-command"] },
      error: "Unknown parent validation id",
    },
    {
      run: { parent_validations_exclude: ["test-unit"] },
      error: "test-unit is not present in shared pipeline.parent_validations",
    },
    {
      run: { parent_validations: [{ id: "test-integration", repo: "project" }] },
      error: "Duplicate parent validation id",
    },
    {
      run: {
        parent_validations_exclude: ["test-integration"],
        parent_validations: ["lint-md", { id: "lint-md", repo: "project" }],
      },
      error: "Duplicate parent validation id",
    },
  ])(
    "rejects invalid effective parent validations before starting agents: %j",
    async ({ run, error }) => {
      await withRepo(async ({ root, worktreeBase }) => {
        const stdout: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          stdout.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const ticketPath = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
        const ticketBefore = readFileSync(ticketPath, "utf8");
        const headBefore = git(root, "rev-parse", "HEAD");
        writeFileSync(
          join(root, ".specdojo", "specdojo.config.json"),
          JSON.stringify({
            ...CONFIG,
            projects: {
              test: { ...CONFIG.projects.test, run: { ...CONFIG.projects.test.run, ...run } },
            },
          }),
        );
        writeFileSync(
          join(root, "fake-agent.mjs"),
          'import { writeFileSync } from "node:fs"; writeFileSync("agent-launched", "unexpected"); process.exit(1);\n',
        );

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        expect(process.exitCode).toBe(1);
        expect(stdout.join("")).toContain(error);
        expect(existsSync(join(root, "agent-launched"))).toBe(false);
        expect(execWorktreePath(root)).toBeNull();
        expect(readFileSync(ticketPath, "utf8")).toBe(ticketBefore);
        expect(git(root, "rev-parse", "HEAD")).toBe(headBefore);
      });
    },
  );

  it.each([false, true])(
    "keeps incomplete work waiting without integration and resumes from executor (explicit=%s)",
    { timeout: 120_000 },
    async (explicit) => {
      await withRepo(async ({ root, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const args = [
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ];
        await runExec([...args, "--executor-by", "exec-incomplete", "--reporter-by", "report-1"]);
        expect(process.exitCode).toBe(1);
        const ticketPath = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
        const ticket = readFileSync(ticketPath, "utf8");
        expect(ticket).toContain("item_status: waiting");
        expect(ticket).toContain("未完了。残りの処理とテストが必要です。");
        expect(readSpecdojoFields(ticket).block_reason).toBe(
          "executor reported incomplete: 未完了。残りの処理とテストが必要です。",
        );
        expect(existsSync(join(root, "docs/incomplete-artifact.md"))).toBe(false);
        const worktree = execWorktreePath(root);
        expect(worktree).not.toBeNull();
        expect(readFileSync(join(worktree!, "docs/incomplete-artifact.md"), "utf8")).toContain(
          "partial implementation",
        );
        const evidenceDir = join(worktree!, EXECUTION_REL, "runs", "register", "PJR-AB12");
        const runId = readdirSync(evidenceDir)[0]!;
        const evidence = JSON.parse(
          readFileSync(join(evidenceDir, runId, "evidence.json"), "utf8"),
        );
        expect(evidence).toMatchObject({
          completion_status: "incomplete",
          stage: { status: "succeeded", exit_code: 0 },
        });
        const state = JSON.parse(
          readFileSync(join(evidenceDir, runId, "pipeline-state.json"), "utf8"),
        );
        expect(state.stages.executor.status).toBe("blocked");
        expect(state.stages.reporter.status).toBe("pending");
        expect(
          evidence.validations.every(
            (validation: { source: string }) => validation.source !== "runner",
          ),
        ).toBe(true);
        let editedPlan: string | undefined;
        const planRel = state.artifacts.plan_ref as string;
        expect(readFileSync(join(worktree!, planRel), "utf8")).toContain("共通規約 sha256:");
        if (explicit) {
          const originalPlan = readFileSync(join(worktree!, planRel), "utf8");
          editedPlan = originalPlan.replace(
            "`共通規約 sha256:",
            "## Additional Instructions\n\nPreserve this edited plan in resume.\n\n`共通規約 sha256:",
          );
          writeFileSync(join(worktree!, planRel), editedPlan, "utf8");
        }
        await runExec([...args, "--resume", ...(explicit ? ["--resume-from", "executor"] : [])]);
        expect(process.exitCode ?? 0).toBe(0);
        expect(readFileSync(ticketPath, "utf8")).toContain("item_status: review");
        expect(readFileSync(join(root, "docs/incomplete-artifact.md"), "utf8")).toContain(
          "completed implementation",
        );
        const mergedFiles = git(root, "diff", "--name-only", "HEAD^1..HEAD");
        if (explicit && editedPlan) {
          expect(readFileSync(join(root, planRel), "utf8")).toBe(editedPlan);
          expect(mergedFiles).toContain(planRel);
        } else {
          expect(mergedFiles).not.toContain(planRel);
        }
        expect(execWorktreePath(root)).toBeNull();
      });
    },
  );

  it(
    "keeps the failed checkpoint step and first error in the summary and block reason",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        const stdout: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          stdout.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const hookPath = join(root, ".git", "hooks", "pre-commit");
        writeFileSync(
          hookPath,
          [
            "#!/bin/sh",
            // checkpoint だけを拒否し、root の wait commit は通す。
            'case "$(git branch --show-current)" in',
            "exec/*)",
            "cat <<'HOOK_OUTPUT' >&2",
            MARKDOWN_HOOK_FAILURE,
            "HOOK_OUTPUT",
            "exit 1",
            ";;",
            "esac",
            "exit 0",
            "",
          ].join("\n"),
          "utf8",
        );
        chmodSync(hookPath, 0o755);

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        expect(process.exitCode).toBe(1);
        const expected = `lint Markdown documentation: ${MARKDOWN_HOOK_ERROR}`;
        const waitingTicket = readFileSync(
          join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"),
          "utf8",
        );
        expect(waitingTicket).toContain("item_status: waiting");
        expect(readSpecdojoFields(waitingTicket).block_reason).toContain(
          `checkpoint failed: Checkpoint commit failed: ${expected}`,
        );
        expect(stdout.join("")).toContain(expected);
        expect(stdout.join("")).not.toContain(
          "format documentation and configuration: Checking formatting",
        );
      });
    },
  );

  it(
    "resolves per-item --executor-by assignments in dry-run and rejects assignments outside the target",
    { timeout: 30_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        writeFileSync(
          join(root, REGISTER_REL, "pjr-cd34-pipeline-test.md"),
          buildTicket("PJR-CD34"),
          "utf8",
        );
        const ticketPath = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
        writeFileSync(
          ticketPath,
          readFileSync(ticketPath, "utf8").replace("pipeline test item", "pipeline\\_test item"),
          "utf8",
        );
        const stdout: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          stdout.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "PJR-CD34",
          "--executor-by",
          "PJR-AB12=exec-1,PJR-CD34=exec-claude-protected-write",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--parallel",
          "2",
          "--dry-run",
        ]);

        const dryRunOutput = stdout.join("");
        expect(dryRunOutput).toMatch(/PJR-AB12[\s\S]*executor: exec-1/);
        expect(dryRunOutput).toContain("[dry-run] register item: PJR-AB12 — pipeline_test item");
        expect(dryRunOutput).toMatch(/PJR-CD34[\s\S]*executor: exec-claude-protected-write/);
        expect(process.exitCode ?? 0).toBe(0);

        stdout.length = 0;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "PJR-AB12=exec-1,PJR-CD34=exec-claude-protected-write",
          "--reporter-by",
          "report-1",
          "--dry-run",
        ]);

        expect(stdout.join("")).toContain(
          "--executor-by item assignments include IDs outside the register execution target: PJR-CD34.",
        );
        expect(process.exitCode).toBe(1);
      });
    },
  );

  it(
    "resolves --executor-by/--reporter-by, runs both stages, and transitions the item to review",
    { timeout: 60_000 },
    async () => {
      await withRepo(async ({ root }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
        ]);

        const ticket = readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8");
        expect(ticket).toContain("item_status: review");

        const resultFiles = listRunRecords(join(root, EXECUTION_REL), "result");
        expect(resultFiles).toHaveLength(1);
        const result = readFileSync(resultFiles[0], "utf8");
        expect(result).toContain("status: complete");
        expect(result).toContain("register 項目を pipeline 経由で処理した。");
        expect(result).not.toContain("_TODO_");

        // executor evidence が記録されていること（reporter へ渡す根拠）。
        const evidenceDir = join(root, EXECUTION_REL, "runs", "register", "PJR-AB12");
        expect(existsSync(evidenceDir)).toBe(true);
        const runDirs = readdirSync(evidenceDir);
        expect(runDirs).toHaveLength(1);
        expect(existsSync(join(evidenceDir, runDirs[0], "pipeline-state.json"))).toBe(true);
        const evidence = JSON.parse(
          readFileSync(join(evidenceDir, runDirs[0], "evidence.json"), "utf8"),
        ) as { attempt_changes?: unknown };
        expect(evidence.attempt_changes).toEqual([]);

        expect(process.exitCode ?? 0).toBe(0);
      });
    },
  );

  it(
    "serializes ED0K/1GCD changes to the same function before branching, through integration",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        const output: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockReturnValue(true);
        const source = "docs/shared-run.ts";
        writeFileSync(join(root, source), "export function resume() { return []; }\n");
        for (const id of ["PJR-ED0K", "PJR-1GCD"]) {
          writeFileSync(
            join(root, REGISTER_REL, `${id.toLowerCase()}-pipeline-test.md`),
            buildTicket(id).replace(
              "- ダミーの完了条件。",
              `- \`${source}\` の resume 関数を変更する。`,
            ),
          );
        }
        writeFileSync(
          join(root, "fake-agent.mjs"),
          FAKE_PIPELINE_AGENT_SCRIPT.replace(
            'if (role === "executor") {',
            `if (role === "executor") {
            const source = ${JSON.stringify(source)};
            const current = readFileSync(source, "utf8");
            const before = nickname === "exec-1" ? "return [];" : 'return ["ED0K"];';
            const after = nickname === "exec-1" ? 'return ["ED0K"];' : 'return ["ED0K", "1GCD"];';
            if (!current.includes(before)) throw new Error("second executor did not inherit integrated ED0K");
            writeFileSync(source, current.replace(before, after));`,
          ),
        );
        await runConfig(["init"]);
        const trackedIgnored = git(root, "ls-files", "-ci", "--exclude-standard")
          .split("\n")
          .filter(Boolean);
        git(root, "rm", "-r", "--cached", "--quiet", ...trackedIgnored);
        git(root, "add", "-A");
        git(root, "commit", "-m", "prepare overlapping function edits");

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-ED0K",
          "PJR-1GCD",
          "--executor-by",
          "PJR-ED0K=exec-1,PJR-1GCD=exec-2",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--parallel",
          "2",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(readFileSync(join(root, source), "utf8")).toContain('return ["ED0K", "1GCD"];');
        expect(git(root, "diff", "--name-only", "--diff-filter=U")).toBe("");
        expect(output.join("")).toMatch(/\[scope\] waiting: PJR-1GCD — PJR-ED0K:.*shared-run\.ts/);
        const plan = listRunRecords(join(root, EXECUTION_REL), "plan").find((path) =>
          path.includes("PJR-1GCD"),
        );
        expect(readFileSync(plan!, "utf8")).toContain("変更範囲による実行待ち");
        expect(readFileSync(plan!, "utf8")).toContain("PJR-ED0K");
        for (const id of ["PJR-ED0K", "PJR-1GCD"])
          expect(
            readFileSync(join(root, REGISTER_REL, `${id.toLowerCase()}-pipeline-test.md`), "utf8"),
          ).toContain("item_status: review");
      });
    },
  );

  it(
    "runs independent register items with existing generated plans in parallel",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        writeFileSync(
          join(root, REGISTER_REL, "pjr-cd34-pipeline-test.md"),
          buildTicket("PJR-CD34"),
          "utf8",
        );
        const output: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        // 並行に走る 2 項目がどちらも登録簿の生成物を作り直すため、生成物を git で管理
        // していると統合で add/add の衝突になる。利用者と同じく config init で .gitignore
        // を用意し、案内どおり管理済みの生成物を git の管理から外す。
        await runConfig(["init"]);
        const trackedIgnored = git(root, "ls-files", "-ci", "--exclude-standard")
          .split("\n")
          .filter((line) => line.length > 0);
        expect(trackedIgnored).toContain(`${REGISTER_REL}/generated/pjr-index.md`);
        git(root, "rm", "-r", "--cached", "--quiet", ...trackedIgnored);
        // Both existing plans contain the shared prohibition mentioning pjr-index.md. It must
        // not become a shared scope and serialize otherwise independent register items.
        for (const id of ["PJR-AB12", "PJR-CD34"])
          await runExec(["plan", "--project", "test", "--register", id]);
        git(root, "add", "-A");
        git(root, "commit", "-m", "add second register item");

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "PJR-CD34",
          "--executor-by",
          "PJR-AB12=exec-1,PJR-CD34=exec-2",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--parallel",
          "2",
        ]);

        for (const [id, expectedExecutor] of [
          ["PJR-AB12", "exec-1"],
          ["PJR-CD34", "exec-2"],
        ] as const) {
          const ticketName =
            id === "PJR-AB12" ? "pjr-ab12-pipeline-test.md" : "pjr-cd34-pipeline-test.md";
          expect(readFileSync(join(root, REGISTER_REL, ticketName), "utf8")).toContain(
            "item_status: review",
          );
          const evidenceDir = join(root, EXECUTION_REL, "runs", "register", id);
          const runDirs = readdirSync(evidenceDir).filter((run) =>
            existsSync(join(evidenceDir, run, "pipeline-state.json")),
          );
          expect(runDirs).toHaveLength(1);
          const state = JSON.parse(
            readFileSync(join(evidenceDir, runDirs[0], "pipeline-state.json"), "utf8"),
          ) as { stages: { executor: { actor: string }; reporter: { actor: string } } };
          expect(state.stages.executor.actor).toBe(expectedExecutor);
          expect(state.stages.reporter.actor).toBe("report-1");
        }
        expect(output.join("")).not.toContain("[scope] waiting:");
        expect(process.exitCode ?? 0).toBe(0);
      });
    },
  );

  it(
    "keeps an invalid failed item isolated while another parallel item integrates",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        const secondTicket = "pjr-cd34-pipeline-test.md";
        writeFileSync(join(root, REGISTER_REL, secondTicket), buildTicket("PJR-CD34"), "utf8");
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        await runConfig(["init"]);
        const trackedIgnored = git(root, "ls-files", "-ci", "--exclude-standard")
          .split("\n")
          .filter((line) => line.length > 0);
        expect(trackedIgnored).toContain(`${REGISTER_REL}/generated/pjr-index.md`);
        git(root, "rm", "-r", "--cached", "--quiet", ...trackedIgnored);
        git(root, "add", "-A");
        git(root, "commit", "-m", "add second register item");

        // 失敗項目の未検証な個票本文が wait commit に混ざれば hook が拒否する。commit の
        // 同時実行も共通 marker で拒否し、lifecycle 区間が項目間で直列であることを確認する。
        const hookPath = join(root, ".git", "hooks", "pre-commit");
        writeFileSync(
          hookPath,
          [
            "#!/bin/sh",
            'common_dir="$(git rev-parse --path-format=absolute --git-common-dir)"',
            'active="$common_dir/specdojo-test-pre-commit-active"',
            'if ! mkdir "$active" 2>/dev/null; then',
            "  echo 'concurrent pre-commit detected' >&2",
            "  exit 1",
            "fi",
            "trap 'rmdir \"$active\"' EXIT HUP INT TERM",
            `ticket=${REGISTER_REL}/pjr-ab12-pipeline-test.md`,
            'if git diff --cached --name-only -- "$ticket" | grep -q . &&',
            '   git show ":$ticket" | grep -q "INVALID_WAIT_TICKET  $"; then',
            "  echo 'invalid failed ticket reached the integration branch' >&2",
            "  exit 1",
            "fi",
            "sleep 1",
            "",
          ].join("\n"),
          "utf8",
        );
        chmodSync(hookPath, 0o755);

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "PJR-CD34",
          "--executor-by",
          "PJR-AB12=exec-parent-validation-fail,PJR-CD34=exec-2",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--parallel",
          "2",
          "--on-failure",
          "continue",
        ]);

        const failedTicketPath = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
        expect(readFileSync(failedTicketPath, "utf8")).toContain("item_status: waiting");
        expect(readFileSync(failedTicketPath, "utf8")).not.toContain("INVALID_WAIT_TICKET");
        expect(readFileSync(join(root, REGISTER_REL, secondTicket), "utf8")).toContain(
          "item_status: review",
        );
        expect(git(root, "status", "--porcelain")).toBe("");

        const subjects = git(root, "log", "--format=%s");
        expect(subjects).toContain("exec(register PJR-AB12): wait");
        expect(subjects).toContain("exec(register PJR-CD34): pipeline test item");
        const failedWorktree = git(root, "worktree", "list", "--porcelain")
          .split("\n")
          .filter((line) => line.startsWith("worktree "))
          .map((line) => line.slice("worktree ".length))
          .find((path) => path !== root);
        expect(failedWorktree).toBeDefined();
        const preserved = readFileSync(
          join(failedWorktree ?? "", REGISTER_REL, "pjr-ab12-pipeline-test.md"),
          "utf8",
        );
        expect(preserved).toContain("item_status: waiting");
        expect(preserved).toContain("INVALID_WAIT_TICKET");
        expect(process.exitCode).toBe(1);
      });
    },
  );

  it(
    "runs the same pipeline in --worktree mode and merges the result back",
    { timeout: 60_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const firstParentBefore = Number(
          git(root, "rev-list", "--first-parent", "--count", "HEAD"),
        );
        const commitsBefore = Number(git(root, "rev-list", "--count", "HEAD"));

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        const ticket = readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8");
        expect(ticket).toContain("item_status: review");
        // PJR-SX7G: start・成果物・review の commit は畳んだ 1 件になり、merge commit と合わせて 2 件。
        expect(Number(git(root, "rev-list", "--count", "HEAD"))).toBe(commitsBefore + 2);
        const folded = git(root, "log", "-1", "--format=%B", "HEAD^2");
        expect(folded.split("\n")[0]).toBe("exec(register PJR-AB12): pipeline test item");
        expect(folded).toContain("Folded-Exec-Commits: exec(register PJR-AB12): start");
        expect(folded).toContain("Folded-Exec-Commits: exec(register PJR-AB12): review");

        const resultFiles = listRunRecords(join(root, EXECUTION_REL), "result");
        expect(resultFiles).toHaveLength(1);
        const result = readFileSync(resultFiles[0], "utf8");
        expect(result).toContain("status: complete");
        expect(result).toContain("register 項目を pipeline 経由で処理した。");
        expect(result).not.toContain("_TODO_");

        const evidenceDir = join(root, EXECUTION_REL, "runs", "register", "PJR-AB12");
        expect(existsSync(evidenceDir)).toBe(true);
        expect(readdirSync(evidenceDir)).toHaveLength(1);

        // worktree は成功時に merge back 後、撤去される。
        const worktrees = git(root, "worktree", "list", "--porcelain");
        expect(worktrees).not.toContain("PJR-AB12");
        expect(Number(git(root, "rev-list", "--first-parent", "--count", "HEAD"))).toBe(
          firstParentBefore + 1,
        );
        expect(git(root, "log", "-1", "--pretty=%s")).toBe(
          "exec(register PJR-AB12): pipeline test item",
        );
        expect(git(root, "log", "-1", "--pretty=%B")).toContain("Transition: start → review");
        expect(git(root, "rev-list", "--parents", "-1", "HEAD").split(" ")).toHaveLength(3);

        expect(process.exitCode ?? 0).toBe(0);
      });
    },
  );

  it(
    "rejects --register with only one of --executor-by/--reporter-by",
    { timeout: 30_000 },
    async () => {
      await withRepo(async () => {
        const stdout: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          stdout.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        // run action の catch がエラーを stdout + exitCode=1 に変換するため（他の run
        // バリデーションエラーと同じ規約）、reject ではなくこの2点で検証する。
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
        ]);

        expect(stdout.join("")).toContain(
          "--register pipeline execution requires both --executor-by and --reporter-by, either explicitly or from the item's difficulty route.",
        );
        expect(process.exitCode).toBe(1);
      });
    },
  );

  it(
    "resumes a hook-rejected merge without reverting changes added after branch creation",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const firstParentBefore = Number(
          git(root, "rev-list", "--first-parent", "--count", "HEAD"),
        );
        const rejectMarker = join(root, ".git", "reject-merge-commit");
        const hookPath = join(root, ".git", "hooks", "pre-commit");
        writeFileSync(rejectMarker, "reject\n", "utf8");
        writeFileSync(
          hookPath,
          [
            "#!/bin/sh",
            // 自動 merge の pre-merge-commit 時点では MERGE_HEAD が未作成のため、pre-merge-commit
            // から環境変数付きで exec された場合だけ統合 commit を落とす（task commit は通す）。
            `if [ -f '${rejectMarker}' ] && [ "$SPECDOJO_TEST_MERGE_COMMIT" = "1" ]; then`,
            "  printf '\\033[31m╭── hook output ──╮\\033[0m\\n' >&2",
            "  cat <<'HOOK_OUTPUT' >&2",
            MARKDOWN_HOOK_FAILURE,
            "HOOK_OUTPUT",
            "  printf '╰─────────────────╯\\n' >&2",
            "  exit 1",
            "fi",
            "exit 0",
            "",
          ].join("\n"),
          "utf8",
        );
        chmodSync(hookPath, 0o755);
        const preMergeHookPath = join(root, ".git", "hooks", "pre-merge-commit");
        writeFileSync(
          preMergeHookPath,
          '#!/bin/sh\nSPECDOJO_TEST_MERGE_COMMIT=1 exec "$(git rev-parse --git-path hooks/pre-commit)"\n',
          "utf8",
        );
        chmodSync(preMergeHookPath, 0o755);

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-advance-root",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        expect(process.exitCode).toBe(1);
        expect(() => git(root, "rev-parse", "--verify", "MERGE_HEAD")).toThrow();
        expect(Number(git(root, "rev-list", "--first-parent", "--count", "HEAD"))).toBe(
          firstParentBefore + 2,
        );
        expect(readFileSync(join(root, CONCURRENT_ARTIFACT), "utf8")).toBe(
          "# concurrent artifact\n",
        );
        const worktreePath = execWorktreePath(root);
        expect(worktreePath).not.toBeNull();
        expect(git(root, "branch", "--list", "exec/test-PJR-AB12")).toContain("exec/test-PJR-AB12");
        const waitingTicket = readFileSync(
          join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"),
          "utf8",
        );
        expect(waitingTicket).toContain("item_status: waiting");
        expect(waitingTicket).toContain(`lint Markdown documentation: ${MARKDOWN_HOOK_ERROR}`);
        expect(waitingTicket).not.toContain("\u001b[31m");
        expect(waitingTicket).not.toContain("╭── hook output");

        const evidenceRoot = join(
          worktreePath ?? "",
          EXECUTION_REL,
          "runs",
          "register",
          "PJR-AB12",
        );
        const runIds = readdirSync(evidenceRoot);
        expect(runIds).toHaveLength(1);
        const integrateLog = readFileSync(join(evidenceRoot, runIds[0]!, "integrate.log"), "utf8");
        expect(integrateLog).toContain("\u001b[31m╭── hook output ──╮\u001b[0m");
        expect(integrateLog).toContain("--- merge --abort ---\nexit: 0");

        rmSync(rejectMarker);
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(execWorktreePath(root)).toBeNull();
        expect(Number(git(root, "rev-list", "--first-parent", "--count", "HEAD"))).toBe(
          firstParentBefore + 3,
        );
        expect(readFileSync(join(root, CONCURRENT_ARTIFACT), "utf8")).toBe(
          "# concurrent artifact\n",
        );
        expect(git(root, "diff", "--name-only", "HEAD^1", "HEAD")).not.toContain(
          CONCURRENT_ARTIFACT,
        );
        expect(
          readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
        ).toContain("item_status: review");
        const mergedEvidenceRoot = join(root, EXECUTION_REL, "runs", "register", "PJR-AB12");
        const mergedRunIds = readdirSync(mergedEvidenceRoot);
        expect(mergedRunIds).toEqual(runIds);
        const mergedState = JSON.parse(
          readFileSync(join(mergedEvidenceRoot, mergedRunIds[0]!, "pipeline-state.json"), "utf8"),
        ) as {
          stages: Record<string, { status: string; attempts: number }>;
        };
        expect(mergedState.stages.integrate).toMatchObject({ status: "succeeded", attempts: 2 });
        expect(mergedState.stages.executor).toMatchObject({ status: "succeeded", attempts: 1 });
        expect(mergedState.stages.reporter).toMatchObject({ status: "succeeded", attempts: 1 });
      });
    },
  );

  it(
    "stops before register start when a template name belongs to a different item",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        const stdout: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          stdout.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const products = enableProductRepositories(root, undefined, {
          branch_template: "feature/{topic}",
        });
        const ticket = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
        const before = readFileSync(ticket, "utf8");
        const head = git(root, "rev-parse", "HEAD");
        try {
          reserveProductBranch(products.app1, "test:PJR-OTHER", "feature/pipeline-test");
          git(products.app1, "branch", "feature/pipeline-test");
          const tip = git(products.app1, "rev-parse", "feature/pipeline-test");
          await runExec([
            "run",
            "--project",
            "test",
            "--register",
            "PJR-AB12",
            "--executor-by",
            "exec-multi-repo",
            "--reporter-by",
            "report-1",
            "--worktree",
            "--worktree-base",
            worktreeBase,
          ]);
          expect(process.exitCode).toBe(1);
          expect(stdout.join("\n")).toMatch(/change topic.*--branch/);
          expect(readFileSync(ticket, "utf8")).toBe(before);
          expect(git(root, "rev-parse", "HEAD")).toBe(head);
          expect(git(products.app1, "rev-parse", "feature/pipeline-test")).toBe(tip);
          expect(execWorktreePath(root)).toBeNull();
        } finally {
          rmSync(products.app1, { recursive: true, force: true });
          rmSync(products.app2, { recursive: true, force: true });
        }
      });
    },
  );

  // PJR-69VP: プロジェクトリポジトリ 1 つとプロダクトリポジトリ 2 つ（app2 は integration_branch を
  // 宣言）で、1 つの項目が 3 つのリポジトリを変更する run が、worktree の作成から統合・trace の
  // 記録・撤去まで通ることを確かめる。
  it.each([
    { strategy: undefined, templates: false },
    { strategy: "branch-only", templates: false },
    { strategy: undefined, templates: true },
    { strategy: "branch-only", templates: true },
    { strategy: "merge", templates: true, branchTemplate: "feature/{topic}" },
    { strategy: "branch-only", templates: true, branchTemplate: "{type}/{topic}" },
    { strategy: "ff", templates: true, branchTemplate: "feature/{topic}" },
    { strategy: "ff", templates: false, branchOverride: "feature/explicit" },
  ] as Array<{
    strategy?: "merge" | "branch-only" | "ff";
    templates: boolean;
    branchTemplate?: string;
    branchOverride?: string;
  }>)(
    "changes three repositories with app1 options %j and records the qualified Refs and the trace",
    { timeout: 120_000 },
    async ({ strategy, templates, branchTemplate, branchOverride }) => {
      await withRepo(async ({ root, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const products = enableProductRepositories(root, strategy, {
          ...(branchTemplate ? { branch_template: branchTemplate } : {}),
          ...(templates
            ? {
                commit_subject_template: "{type}({scope}): {title}",
                merge_message_template: "Merge branch '{branch}' into {target}\n\nTopic: {topic}",
                commit_types: { todo: "fix" },
              }
            : {}),
        });
        const app1Branch =
          branchOverride ??
          branchTemplate?.replace("{topic}", "pipeline-test").replace("{type}", "fix") ??
          EXEC_BRANCH;
        const app1Before = git(products.app1, "rev-parse", products.targets.app1);

        try {
          await runExec([
            "run",
            "--project",
            "test",
            "--register",
            "PJR-AB12",
            "--executor-by",
            "exec-multi-repo",
            "--reporter-by",
            "report-1",
            "--worktree",
            "--worktree-base",
            worktreeBase,
            ...(branchOverride ? ["--branch", `app1=${branchOverride}`] : []),
          ]);

          expect(process.exitCode ?? 0).toBe(0);
          expect(
            readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
          ).toContain("item_status: review");

          // agent の cwd は <worktree_base>/<task>/project/。プロダクトは同じタスクの隣に置かれる。
          expect(readFileSync(join(root, AGENT_CWD_RECORD), "utf8")).toBe(
            `${join(realpathSync(worktreeBase), TASK_DIR_NAME, "project")}\n`,
          );
          expect(readFileSync(join(root, MULTI_REPO_ARTIFACT), "utf8")).toBe(
            "# project artifact\n",
          );

          let app1Merge: string | null = null;
          if (strategy === "branch-only") {
            expect(git(products.app1, "rev-parse", products.targets.app1)).toBe(app1Before);
            expect(git(products.app1, "branch", "--list", app1Branch)).toContain(app1Branch);
            expect(git(products.app1, "show", `${app1Branch}:src/feature.ts`)).toContain("app1");
            expect(git(products.app1, "log", "-1", "--format=%B", app1Branch)).toContain(
              `Refs: ${TRACE_KEY}`,
            );
          } else if (strategy === "ff") {
            app1Merge = git(products.app1, "rev-parse", products.targets.app1);
            expect(git(products.app1, "show", `${app1Merge}:src/feature.ts`)).toContain("app1");
            expect(
              git(products.app1, "rev-list", "--parents", "-n", "1", app1Merge).split(" "),
            ).toHaveLength(2);
          } else {
            app1Merge = expectIntegratedProduct(products.app1, products.targets.app1, "app1");
          }
          const app2Merge = expectIntegratedProduct(products.app2, products.targets.app2, "app2");

          const app1Tip = app1Merge
            ? strategy === "ff"
              ? app1Merge
              : `${app1Merge}^2`
            : app1Branch;
          const legacyMessage = `exec(register PJR-AB12): pipeline test item\n\nRefs: ${TRACE_KEY}`;
          expect(git(products.app1, "log", "-1", "--format=%B", app1Tip)).toBe(
            templates ? `fix: pipeline test item\n\nRefs: ${TRACE_KEY}` : legacyMessage,
          );
          if (app1Merge && strategy !== "ff") {
            expect(git(products.app1, "log", "-1", "--format=%B", app1Merge)).toBe(
              templates
                ? `Merge branch '${app1Branch}' into ${products.targets.app1}\n\nTopic: pipeline-test\n\nRefs: ${TRACE_KEY}`
                : legacyMessage,
            );
          }
          // Per-repository settings must not affect app2 or project bookkeeping.
          expect(git(products.app2, "log", "-1", "--format=%B", app2Merge)).toBe(legacyMessage);
          expect(git(products.app2, "log", "-1", "--format=%B", `${app2Merge}^2`)).toBe(
            legacyMessage,
          );

          // プロジェクト側は merge commit 1 件で、修飾した Refs を持つ（PJR-30SW）。
          const projectMessage = git(root, "log", "-1", "--format=%B");
          expect(projectMessage.split("\n")[0]).toBe("exec(register PJR-AB12): pipeline test item");
          expect(projectMessage).toContain("Transition: start → review");
          expect(projectMessage).toContain(`Refs: ${TRACE_KEY}`);
          expect(projectMessage).not.toMatch(/^Refs: PJR-AB12$/m);
          expect(git(root, "rev-list", "--parents", "-n", "1", "HEAD").split(" ")).toHaveLength(3);

          // result にはプロダクトの統合先の commit snapshot が記録される。
          const result = readRootResult(root);
          expect(result).toContain("status: complete");
          expect(result).toMatch(/^## \d+\. トレーサビリティ$/m);
          if (app1Merge) expect(result).toContain(`\`${app1Merge}\``);
          else {
            expect(result).toContain(`\`${app1Branch}\``);
            expect(result).toContain(`\`${TRACE_KEY}\``);
            expect(result).toContain("not applicable (not integrated)");
            expect(result).toContain("`branch-only` の行は未統合です");
          }
          expect(result).toContain(`\`${app2Merge}\``);
          expect(result).toContain(`\`${products.targets.app2}\``);

          const integrate = readIntegrateState(root);
          expect(integrate.status).toBe("succeeded");
          expect(integrateRepoStatuses(root)).toEqual({
            app1: strategy === "branch-only" ? "branch-only" : "merged",
            app2: "merged",
            project: "merged",
          });

          // 全 worktree と project branch は撤去され、branch-only の product branch は残る。
          expect(existsSync(join(worktreeBase, TASK_DIR_NAME))).toBe(false);
          expect(execWorktreePath(root)).toBeNull();
          expect(git(root, "branch", "--list", EXEC_BRANCH)).toBe("");
          expect(git(products.app2, "branch", "--list", EXEC_BRANCH)).toBe("");
          if (strategy !== "branch-only")
            expect(git(products.app1, "branch", "--list", app1Branch)).toBe("");
        } finally {
          rmSync(products.app1, { recursive: true, force: true });
          rmSync(products.app2, { recursive: true, force: true });
        }
      });
    },
  );

  // PJR-QQRH: executor が complete と報告しても、プロダクトを対象にする項目でプロダクトに変更が
  // 無い場合と、出力にツールの権限による拒否がある場合は review に進めず waiting にする。
  // プロダクトを対象にしない項目は、プロダクトに変更が無くても従来どおり review に進む。
  const falseSuccessCases: Array<{
    name: string;
    executor: "exec-no-product" | "exec-denied";
    targetsProduct: boolean;
    expectedStatus: "waiting" | "review";
    expectedReason?: RegExp;
  }> = [
    {
      name: "waits when a product-targeting item leaves the product unchanged",
      executor: "exec-no-product",
      targetsProduct: true,
      expectedStatus: "waiting",
      expectedReason: /no product changes in app1/u,
    },
    {
      name: "waits when the executor output shows a tool permission denial",
      executor: "exec-denied",
      targetsProduct: false,
      expectedStatus: "waiting",
      expectedReason: /tool permission denial/u,
    },
    {
      name: "reaches review when an item that does not target a product leaves it unchanged",
      executor: "exec-no-product",
      targetsProduct: false,
      expectedStatus: "review",
    },
  ];

  for (const testCase of falseSuccessCases) {
    it(testCase.name, { timeout: 120_000 }, async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        const output: string[] = [];
        vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
          output.push(String(chunk));
          return true;
        });
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const products = enableProductRepositories(root);
        const ticketPath = join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md");
        if (testCase.targetsProduct) {
          writeFileSync(
            ticketPath,
            readFileSync(ticketPath, "utf8").replace(
              "## 2. 完了条件",
              "## 2. 入力\n\n- `app1:src/feature.ts` の不具合を直す\n\n## 3. 完了条件",
            ),
            "utf8",
          );
          git(root, "add", "--", ticketPath);
          git(root, "commit", "--quiet", "-m", "target app1");
        }
        const app1Before = git(products.app1, "rev-parse", products.targets.app1);

        try {
          await runExec([
            "run",
            "--project",
            "test",
            "--register",
            "PJR-AB12",
            "--executor-by",
            testCase.executor,
            "--reporter-by",
            "report-1",
            "--worktree",
            "--worktree-base",
            worktreeBase,
          ]);

          const ticket = readFileSync(ticketPath, "utf8");
          expect(ticket).toContain(`item_status: ${testCase.expectedStatus}`);
          expect(git(products.app1, "rev-parse", products.targets.app1)).toBe(app1Before);
          if (testCase.expectedStatus === "review") {
            expect(process.exitCode ?? 0).toBe(0);
            expect(ticket).not.toContain("block_reason:");
            return;
          }
          expect(process.exitCode).toBe(1);
          expect(readSpecdojoFields(ticket).block_reason).toMatch(testCase.expectedReason!);
          expect(execWorktreePath(root)).not.toBeNull();
          expect(output.join("")).toMatch(
            new RegExp(
              `Register run summary:[\\s\\S]*PJR-AB12[^\\n]*reason=[^\\n]*${testCase.expectedReason!.source}`,
              "u",
            ),
          );

          output.length = 0;
          await runExec(["status", "--project", "test"]);
          const status = output.join("");
          if (testCase.executor === "exec-no-product") {
            expect(status).toContain("warnings (no product changes):");
            expect(status).toMatch(/PJR-AB12 \(register, waiting\): no product changes in app1/u);
          } else {
            expect(status).not.toContain("warnings (no product changes):");
          }
        } finally {
          rmSync(products.app1, { recursive: true, force: true });
          rmSync(products.app2, { recursive: true, force: true });
        }
      });
    });
  }

  // PJR-69VP: repos を宣言しない構成（同一リポジトリ構成を含む）の回帰。worktree は
  // <worktree_base>/<task>/ 直下に置かれ、Refs は修飾形、result は trace の章を持たず、
  // pipeline state はリポジトリ別の統合状態を持たない。
  it(
    "keeps the single-repository layout and result when no repos are declared",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-multi-repo",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(
          readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
        ).toContain("item_status: review");
        expect(readFileSync(join(root, AGENT_CWD_RECORD), "utf8")).toBe(
          `${join(realpathSync(worktreeBase), TASK_DIR_NAME)}\n`,
        );
        expect(readFileSync(join(root, MULTI_REPO_ARTIFACT), "utf8")).toBe("# project artifact\n");
        const projectMessage = git(root, "log", "-1", "--format=%B");
        expect(projectMessage).toContain("Transition: start → review");
        expect(projectMessage).toContain(`Refs: ${TRACE_KEY}`);
        expect(readRootResult(root)).not.toContain("トレーサビリティ");
        const integrate = readIntegrateState(root);
        expect(integrate.status).toBe("succeeded");
        expect(integrate.repos).toBeUndefined();
        expect(existsSync(join(worktreeBase, TASK_DIR_NAME))).toBe(false);
        expect(git(root, "branch", "--list", EXEC_BRANCH)).toBe("");
      });
    },
  );

  // PJR-9KST: 部分統合が waiting に戻った後の `--resume` で、root に再記帳した
  // 個票・event・派生ビューが project の事前検査を妨げないことを、3 つの失敗位置で確かめる。
  const multiRepoFailurePositions: Array<{
    failing: "app1" | "app2" | "project";
    integratedBefore: ReadonlyArray<"app1" | "app2">;
    expectedStatuses: Record<"app1" | "app2" | "project", string>;
  }> = [
    {
      failing: "app1",
      integratedBefore: [],
      expectedStatuses: { app1: "failed", app2: "pending", project: "pending" },
    },
    {
      failing: "app2",
      integratedBefore: ["app1"],
      expectedStatuses: { app1: "merged", app2: "failed", project: "pending" },
    },
    {
      failing: "project",
      integratedBefore: ["app1", "app2"],
      expectedStatuses: { app1: "merged", app2: "merged", project: "failed" },
    },
  ];

  for (const position of multiRepoFailurePositions) {
    it(
      `releases resumed register bookkeeping when the ${position.failing} merge failed`,
      { timeout: 180_000 },
      async () => {
        await withRepo(async ({ root, worktreeBase }) => {
          vi.spyOn(process.stdout, "write").mockImplementation(() => true);
          vi.spyOn(process.stderr, "write").mockImplementation(() => true);
          const products = enableProductRepositories(root, undefined, {
            branch_template: "feature/{topic}",
          });
          const productRoots = { app1: products.app1, app2: products.app2 };
          const failingRoot =
            position.failing === "project" ? root : productRoots[position.failing];
          const allowMerge = rejectMergeCommit(failingRoot);

          try {
            await runExec([
              "run",
              "--project",
              "test",
              "--register",
              "PJR-AB12",
              "--executor-by",
              "exec-1",
              "--reporter-by",
              "report-1",
              "--worktree",
              "--worktree-base",
              worktreeBase,
            ]);

            expect(process.exitCode).toBe(1);
            expect(
              readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
            ).toContain("item_status: waiting");
            const worktreePath = execWorktreePath(root);
            expect(worktreePath).not.toBeNull();
            expect(integrateRepoStatuses(worktreePath ?? "")).toEqual(position.expectedStatuses);
            // PJR-69VP: 失敗後も、タスクの全リポジトリの worktree が残る。
            for (const repo of ["project", "app1", "app2"]) {
              expect(existsSync(join(worktreeBase, TASK_DIR_NAME, repo))).toBe(true);
            }
            expect(isAncestor(root, EXEC_BRANCH, "HEAD")).toBe(false);

            const mergedBefore = new Map<"app1" | "app2", string>();
            for (const repo of ["app1", "app2"] as const) {
              const merged = isAncestor(
                productRoots[repo],
                repo === "app1" ? "feature/pipeline-test" : EXEC_BRANCH,
                products.targets[repo],
              );
              expect(merged).toBe(position.integratedBefore.includes(repo));
              if (merged) {
                mergedBefore.set(
                  repo,
                  git(productRoots[repo], "rev-parse", products.targets[repo]),
                );
              }
            }

            allowMerge();
            await runExec([
              "run",
              "--project",
              "test",
              "--register",
              "PJR-AB12",
              "--worktree",
              "--worktree-base",
              worktreeBase,
              "--resume",
            ]);

            expect(process.exitCode ?? 0).toBe(0);
            expect(execWorktreePath(root)).toBeNull();
            expect(
              readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
            ).toContain("item_status: review");
            expect(integrateRepoStatuses(root)).toEqual({
              app1: "merged",
              app2: "merged",
              project: "merged",
            });
            for (const [repo, commit] of mergedBefore) {
              expect(git(productRoots[repo], "rev-parse", products.targets[repo])).toBe(commit);
            }
            // PJR-69VP: 再開後も Refs は修飾形で、result の trace には各プロダクトの merge commit が入る。
            const app1Merge = expectIntegratedProduct(products.app1, products.targets.app1, "app1");
            const app2Merge = expectIntegratedProduct(products.app2, products.targets.app2, "app2");
            expect(git(root, "log", "-1", "--format=%B")).toContain(`Refs: ${TRACE_KEY}`);
            const result = readRootResult(root);
            expect(result).toContain(`\`${app1Merge}\``);
            expect(result).toContain(`\`${app2Merge}\``);
            expect(existsSync(join(worktreeBase, TASK_DIR_NAME))).toBe(false);
          } finally {
            allowMerge();
            rmSync(products.app1, { recursive: true, force: true });
            rmSync(products.app2, { recursive: true, force: true });
          }
        });
      },
    );
  }

  it(
    "resumes cleanup without a second merge when removal fails after integration",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);
        const firstParentBefore = Number(
          git(root, "rev-list", "--first-parent", "--count", "HEAD"),
        );

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
          "--reporter-by",
          "report-lock",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        expect(process.exitCode).toBe(1);
        expect(Number(git(root, "rev-list", "--first-parent", "--count", "HEAD"))).toBe(
          firstParentBefore + 1,
        );
        expect(
          readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
        ).toContain("item_status: review");
        const worktreePath = execWorktreePath(root);
        expect(worktreePath).not.toBeNull();
        git(root, "worktree", "unlock", worktreePath ?? "");

        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(execWorktreePath(root)).toBeNull();
        expect(Number(git(root, "rev-list", "--first-parent", "--count", "HEAD"))).toBe(
          firstParentBefore + 1,
        );
        expect(git(root, "log", "-1", "--pretty=%s")).toBe(
          "exec(register PJR-AB12): pipeline test item",
        );
      });
    },
  );

  it.each([
    ["exec-codex-protected-write", false],
    ["exec-claude-protected-write", true],
  ] as const)(
    "blocks %s distinctly and resumes the executor after the handoff is applied",
    async (executor, productProtected) => {
      await withRepo(async ({ root, worktreeBase }) => {
        const products = productProtected ? enableProductRepositories(root) : undefined;
        try {
          vi.spyOn(process.stdout, "write").mockImplementation(() => true);
          const stderr: string[] = [];
          vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
            stderr.push(String(chunk));
            return true;
          });
          const firstParentBefore = Number(
            git(root, "rev-list", "--first-parent", "--count", "HEAD"),
          );

          await runExec([
            "run",
            "--project",
            "test",
            "--register",
            "PJR-AB12",
            "--executor-by",
            executor,
            "--reporter-by",
            "report-1",
            "--worktree",
            "--worktree-base",
            worktreeBase,
          ]);

          const ticket = readFileSync(
            join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"),
            "utf8",
          );
          expect(ticket).toContain("item_status: waiting");
          expect(ticket).toContain("block_reason:");
          expect(ticket).not.toContain("conclusion:");
          expect(readFileSync(join(root, "package.json"), "utf8")).toContain(
            '"test:integration": "node -e \\"process.exit(0)\\""',
          );
          expect(existsSync(join(root, "parent-validation-ran"))).toBe(false);
          expect(stderr.join("")).toContain(
            productProtected
              ? "blocked: agent-config-write: protected configuration changes detected; paths=app1:package.json"
              : "blocked: agent-config-write: protected configuration changes detected; paths=package.json",
          );
          expect(process.exitCode).toBe(1);
          expect(Number(git(root, "rev-list", "--first-parent", "--count", "HEAD"))).toBe(
            firstParentBefore + 1,
          );
          expect(git(root, "log", "-1", "--pretty=%s")).toBe("exec(register PJR-AB12): wait");

          const worktreePath = execWorktreePath(root);
          expect(worktreePath).not.toBeNull();
          const evidenceDir = join(
            worktreePath ?? "",
            EXECUTION_REL,
            "runs",
            "register",
            "PJR-AB12",
          );
          const blockedRunId = readdirSync(evidenceDir)[0];
          const blockedState = JSON.parse(
            readFileSync(join(evidenceDir, blockedRunId, "pipeline-state.json"), "utf8"),
          ) as { stages: { executor: { status: string } } };
          expect(blockedState.stages.executor.status).toBe("blocked");

          // 確認なしでは非対話実行を拒否し、統合先を変更しない。
          process.exitCode = undefined;
          await runExec(["handoff", "apply", "--project", "test", "--register", "PJR-AB12"]);
          expect(process.exitCode).toBe(1);
          const protectedRoot = products?.app1 ?? root;
          const protectedPackage = join(protectedRoot, "package.json");
          if (productProtected) expect(existsSync(protectedPackage)).toBe(false);
          else expect(readFileSync(protectedPackage, "utf8")).toBe(ORIGINAL_PACKAGE);

          // 人または orchestrator が申し送りの提案差分を確認して、統合先へ 1 コマンドで commit する。
          process.exitCode = undefined;
          await runExec([
            "handoff",
            "apply",
            "--project",
            "test",
            "--register",
            "PJR-AB12",
            "--yes",
          ]);
          expect(process.exitCode ?? 0).toBe(0);
          expect(readFileSync(protectedPackage, "utf8")).toContain(
            '"test:integration":"echo ran > parent-validation-ran"',
          );
          expect(git(protectedRoot, "log", "-1", "--pretty=%s")).toBe(
            "exec(handoff PJR-AB12): apply protected configuration",
          );
          expect(git(protectedRoot, "log", "-1", "--pretty=%B")).toContain("Refs: test:PJR-AB12");

          const beforeResume = Number(git(root, "rev-list", "--first-parent", "--count", "HEAD"));
          process.exitCode = undefined;
          await runExec([
            "run",
            "--project",
            "test",
            "--register",
            "PJR-AB12",
            "--worktree",
            "--worktree-base",
            worktreeBase,
            "--resume",
          ]);

          expect(process.exitCode ?? 0).toBe(0);
          expect(
            readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
          ).toContain("item_status: review");
          expect(existsSync(join(root, "docs", "protection-applied"))).toBe(true);
          const result = readRootResult(root);
          const changedFiles = result.match(/## 2\. 変更ファイル\n\n([\s\S]*?)\n\n## 3\./u)?.[1];
          expect(changedFiles).toContain("`docs/protection-applied`");
          if (productProtected) {
            expect(changedFiles).toContain("`app1:src/feature.ts`");
            expect(changedFiles).toContain("`app2:src/feature.ts`");
          } else {
            expect(changedFiles).toBe("- `docs/protection-applied`: 文書を更新した。");
          }
          expect(execWorktreePath(root)).toBeNull();
          expect(Number(git(root, "rev-list", "--first-parent", "--count", "HEAD"))).toBe(
            beforeResume + 1,
          );
          expect(git(root, "log", "-1", "--pretty=%B")).toContain("Transition: start → review");
        } finally {
          if (products) {
            rmSync(products.app1, { recursive: true, force: true });
            rmSync(products.app2, { recursive: true, force: true });
          }
        }
      });
    },
    120_000,
  );

  it(
    "blocks a resumed target-less register executor that omits the first-attempt change lower bound and keeps it resumable",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-rate-limit",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);

        expect(process.exitCode).toBe(1);
        const worktreePath = execWorktreePath(root);
        expect(worktreePath).not.toBeNull();
        const evidenceDir = join(worktreePath ?? "", EXECUTION_REL, "runs", "register", "PJR-AB12");
        const firstRunId = readdirSync(evidenceDir)[0];
        const firstEvidence = JSON.parse(
          readFileSync(join(evidenceDir, firstRunId, "evidence.json"), "utf8"),
        ) as { attempt_changes?: Array<{ path: string }> };
        expect(firstEvidence.attempt_changes).toEqual([{ path: PARTIAL_ARTIFACT, status: "??" }]);

        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
        ]);

        expect(process.exitCode).toBe(1);
        expect(execWorktreePath(root)).not.toBeNull();
        const runIds = readdirSync(evidenceDir).sort();
        expect(runIds).toHaveLength(1);
        const resumedState = JSON.parse(
          readFileSync(join(evidenceDir, runIds[0], "pipeline-state.json"), "utf8"),
        ) as { stages: { executor: { status: string }; reporter: { status: string } } };
        expect(resumedState.stages.executor.status).toBe("blocked");
        expect(resumedState.stages.reporter.status).toBe("pending");
        const waitingTicket = readFileSync(
          join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"),
          "utf8",
        );
        expect(waitingTicket).toContain("item_status: waiting");
        expect(waitingTicket).toContain(
          `resumed executor did not account for every plan target: ${PARTIAL_ARTIFACT}`,
        );
        const blockedEvidence = JSON.parse(
          readFileSync(join(evidenceDir, runIds[0], "evidence.json"), "utf8"),
        ) as { completion_status?: string; stage: { status: string } };
        expect(blockedEvidence.completion_status).toBe("incomplete");
        expect(blockedEvidence.stage.status).toBe("succeeded");

        // PJR-FGKB: the blocked run stays resumable from the executor stage.
        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
          "--resume-from",
          "executor",
        ]);
        expect(process.exitCode).toBe(1);
        expect(readdirSync(evidenceDir)).toEqual(runIds);
        const reblockedState = JSON.parse(
          readFileSync(join(evidenceDir, runIds[0], "pipeline-state.json"), "utf8"),
        ) as { stages: { executor: { status: string } } };
        expect(reblockedState.stages.executor.status).toBe("blocked");
      });
    },
  );

  it(
    "excludes a first-attempt change deleted before resume from the lower bound and records it in evidence",
    { timeout: 120_000 },
    async () => {
      await withRepo(async ({ root, worktreeBase }) => {
        vi.spyOn(process.stdout, "write").mockImplementation(() => true);
        vi.spyOn(process.stderr, "write").mockImplementation(() => true);

        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-rate-limit",
          "--reporter-by",
          "report-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
        ]);
        expect(process.exitCode).toBe(1);
        const worktreePath = execWorktreePath(root) ?? "";
        expect(worktreePath).not.toBe("");
        const evidenceDir = join(worktreePath, EXECUTION_REL, "runs", "register", "PJR-AB12");
        const [runId] = readdirSync(evidenceDir);

        // The stray output of the first attempt is removed before resume.
        rmSync(join(worktreePath, PARTIAL_ARTIFACT), { force: true });

        process.exitCode = undefined;
        await runExec([
          "run",
          "--project",
          "test",
          "--register",
          "PJR-AB12",
          "--executor-by",
          "exec-1",
          "--worktree",
          "--worktree-base",
          worktreeBase,
          "--resume",
          "--resume-from",
          "executor",
        ]);

        expect(process.exitCode ?? 0).toBe(0);
        expect(
          readFileSync(join(root, REGISTER_REL, "pjr-ab12-pipeline-test.md"), "utf8"),
        ).toContain("item_status: review");
        expect(execWorktreePath(root)).toBeNull();
        const evidence = JSON.parse(
          readFileSync(
            join(root, EXECUTION_REL, "runs", "register", "PJR-AB12", runId, "evidence.json"),
            "utf8",
          ),
        ) as { excluded_coverage_targets?: Array<{ target: string; reason: string }> };
        expect(evidence.excluded_coverage_targets).toEqual([
          {
            target: PARTIAL_ARTIFACT,
            reason:
              "changed by an earlier attempt, but absent from the working tree and the cumulative diff at resume",
          },
        ]);
      });
    },
  );
});

// register CLI 自体は本テストの前提整備にのみ使う（add で個票を作れることの確認）。
describe("register add (fixture sanity check)", () => {
  it("creates a ticket file the pipeline E2E test can rely on", async () => {
    await withRepo(async ({ root }) => {
      vi.spyOn(process.stdout, "write").mockImplementation(() => true);
      await runRegister([
        "add",
        "--project",
        "test",
        "--type",
        "todo",
        "--title",
        "sanity",
        "--id",
        "PJR-ZZ99",
        "--owner",
        "ARC",
      ]);
      expect(
        existsSync(join(root, REGISTER_REL, "pjr-zz99-sanity.md")) ||
          readdirSync(join(root, REGISTER_REL)).some((f) => f.startsWith("pjr-zz99-")),
      ).toBe(true);
    });
  });
});
