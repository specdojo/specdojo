import { Command } from "commander";
import { execFileSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";
import { registerExecCommands } from "../../../src/exec/exec.js";
import { readAllEventFiles } from "../../../src/exec/events.js";
import { recordPathForRead } from "../../../src/exec/run-records.js";
import { readSpecdojoFields } from "../../../src/register/item.js";
import { TRAILING_RECORDS_COMMIT_SUBJECT } from "../../../src/exec/trailing-records.js";
import { gitEnvironment } from "../../../src/exec/worktree.js";
import * as spawnSelfModule from "../../../src/shared/spawn-self.js";

// executor / reporter パイプラインの E2E 検証。plan 生成、agent 起動、evidence 収集、
// reporter 出力の検証、result 描画までを CLI 経路で通し、従来の単一 agent フローとの
// 後方互換、ローカル LLM 構成、クラウド executor 構成、失敗経路を確認する。

const originalCwd = process.cwd();
const ENV_KEYS = ["SPECDOJO_PROJECT", "SPECDOJO_SCHEDULE_PATH", "SPECDOJO_EXECUTION_PATH"];
const originalEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));

// executor が stdout へ出すが evidence 本文には載らないマーカー。ログ本文が reporter へ
// 渡らないこと（ログは参照のみ）を確認するために使う。
const RAW_LOG_MARKER = "raw-executor-log-marker";

type AgentBehavior = {
  role: "executor" | "reporter" | "legacy";
  kind?: "ok" | "fail" | "invalid" | "rate_limit" | "resume_ok" | "path_mismatch" | "incomplete";
  task?: string;
  lockWorktree?: boolean;
  artifactPath?: string;
};

type AgentInvocation = {
  nickname: string;
  model: string;
  effort: string;
  mode: string;
  role: string;
  prompt: string;
};

// テスト用の agent 実装。provider の command_template から nickname / model / effort を
// 受け取り、behavior ファイルの指定に従って executor / reporter / 従来 agent として振る舞う。
const FAKE_AGENT_SCRIPT = `
import { execFileSync } from "node:child_process";
import { appendFileSync, readdirSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

function arg(name) {
  const index = process.argv.indexOf("--" + name);
  return index >= 0 ? (process.argv[index + 1] ?? "") : "";
}

const logPath = arg("log");
const behaviorPath = arg("behavior");
const nickname = arg("nickname");
const model = arg("model");
const effort = arg("effort");
const mode = arg("mode");
const prompt = readFileSync(0, "utf8");
const behaviors = JSON.parse(readFileSync(behaviorPath, "utf8"));
const behavior = behaviors[nickname] ?? { role: "legacy", kind: "ok" };
appendFileSync(
  logPath,
  JSON.stringify({ nickname, model, effort, mode, role: behavior.role, prompt }) + "\\n",
  "utf8",
);

if (behavior.role === "executor") {
  mkdirSync("docs/test", { recursive: true });
  if (behavior.kind === "rate_limit") {
    writeFileSync("docs/test/doc.md", "# partial executor work\\n", "utf8");
    process.stderr.write("rate limit reached while editing the first target\\n");
    process.exit(1);
  }
  if (behavior.kind === "fail") {
    process.stderr.write("blocked: validation command failed; need=fix the failing test\\n");
    process.exit(1);
  }
  if (behavior.lockWorktree) {
    execFileSync("git", ["worktree", "lock", "--reason", "integration-test", "."]);
  }
  const resumed = behavior.kind === "resume_ok";
  if (resumed) {
    mkdirSync("docs/test", { recursive: true });
    const priorWork = behavior.artifactPath ? readFileSync(behavior.artifactPath, "utf8") : "";
    writeFileSync("docs/test/doc.md", priorWork + "# completed after resume\\n", "utf8");
  } else {
    const artifactPath = behavior.artifactPath ?? "docs/test/doc.md";
    mkdirSync(dirname(artifactPath), { recursive: true });
    writeFileSync(artifactPath, "# " + nickname + " / " + model + "\\n", "utf8");
    if (behavior.kind === "path_mismatch") {
      writeFileSync("pipeline-secondary.md", "# secondary artifact\\n", "utf8");
      writeFileSync("pipeline-tertiary.md", "# tertiary artifact\\n", "utf8");
    }
  }
  const target = prompt.match(/\\n\\s*targets:\\s*\\n\\s*-\\s*([^\\n]+)/)?.[1]?.trim();
  process.stdout.write("${RAW_LOG_MARKER} api_key: sk-proj-abcdefgh12345678\\n");
  process.stdout.write(
    "<specdojo_executor_evidence>" +
      JSON.stringify({
        ...(behavior.kind === "incomplete"
          ? { completion_status: "incomplete", handoff: ["finish the remaining plan instructions"] }
          : {}),
        final_message: (behavior.artifactPath ?? "docs/test/doc.md") + " を更新し、検証を実行した。",
        validations: [{ command: "npm test", status: "passed", summary: "全テストが成功した。" }],
        ...(resumed && target
          ? {
              target_coverage: [
                {
                  target,
                  status: "changed",
                  path: "docs/test/doc.md",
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

if (behavior.role === "reporter") {
  if (behavior.kind === "fail") {
    process.stderr.write("reporter process failed\\n");
    process.exit(1);
  }
  if (behavior.kind === "invalid") {
    process.stdout.write(JSON.stringify({ schema_version: 1, mode: "edit" }));
    process.exit(0);
  }
  const evidenceTag = "<specdojo_executor_evidence>";
  const evidenceStart = prompt.lastIndexOf(evidenceTag) + evidenceTag.length;
  const evidenceEnd = prompt.indexOf("</specdojo_executor_evidence>", evidenceStart);
  const evidence = JSON.parse(prompt.slice(evidenceStart, evidenceEnd).trim());
  const changedFiles =
    behavior.kind === "path_mismatch"
      ? [
          ...evidence.changes
            .slice(1)
            .reverse()
            .map(({ path }) => ({ path, summary: path + " の説明。" })),
          { path: "invented-by-reporter.md", summary: "evidence にない説明。" },
        ]
      : evidence.changes.map(({ path }) => ({ path, summary: "文書を更新した。" }));
  process.stdout.write(
    JSON.stringify({
      schema_version: 1,
      mode: "edit",
      summary: ["成果物を更新し、検証を完了した。"],
      changed_files: changedFiles,
      handoff: [],
      approach: "plan と executor evidence だけを根拠に結果を構成した。",
    }),
  );
  process.exit(0);
}

writeFileSync("legacy-artifact.md", "# legacy\\n", "utf8");
const resultPath = join(
  process.env.SPECDOJO_EXECUTION_PATH ?? "",
  "runs", "schedule", behavior.task,
  readdirSync(join(process.env.SPECDOJO_EXECUTION_PATH ?? "", "runs", "schedule", behavior.task)).sort().at(-1),
  "result.md",
);
const current = readFileSync(resultPath, "utf8");
writeFileSync(
  resultPath,
  current.replace(/_TODO_: [^\\n]*/g, "従来フローの agent が自身で記入した。"),
  "utf8",
);
process.exit(0);
`;

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: gitEnvironment() }).trim();
}

// run の終わりの記帳 commit（PJR-DVNV）を除いた first-parent の commit。統合の merge commit や
// wait の位置は、記帳 commit を飛ばして確かめる。
function firstParentWithoutBookkeeping(cwd: string): string[] {
  return git(cwd, "log", "--first-parent", "--format=%H%x09%s", "HEAD")
    .split("\n")
    .map((line) => line.split("\t"))
    .filter(([, subject]) => subject !== TRAILING_RECORDS_COMMIT_SUBJECT)
    .map(([sha]) => sha!);
}

function lastIntegrationCommit(cwd: string): string {
  return firstParentWithoutBookkeeping(cwd)[0]!;
}

// runner が書いた実行記録（イベントと run の記録）が root に未 commit で残っていないこと。
function uncommittedExecutionRecords(cwd: string): string[] {
  return git(cwd, "status", "--porcelain", "--untracked-files=all")
    .split("\n")
    .map((line) => line.slice(3))
    .filter((path) => /(^|\/)execution\/(exec\/events|runs)\//.test(path));
}

function clearProjectEnv(): void {
  for (const key of ENV_KEYS) delete process.env[key];
}

// 1 つの run は実 Git・worktree・tsx の子プロセスを順に起こすため、exec run の並行実行中に
// 親検証として流すと設定既定の 30 秒を超えることがある（PJR-BJ7E）。
const PIPELINE_TEST_TIMEOUT_MS = 180_000;
const PIPELINE_TEST_OPTIONS = { timeout: PIPELINE_TEST_TIMEOUT_MS };

// 時間切れになったテストの run は止まらずに裏で続く。その間に afterEach が fixture を消すと、
// 続きの run が消えた fake-agent.mjs を起動して落ち、次のテストの cwd や出力にも干渉する。
// 片付けの前に、起動済みの run がすべて終わるのを待つ。
const inFlightRuns = new Set<Promise<void>>();

async function runExec(args: string[]): Promise<void> {
  clearProjectEnv();
  process.exitCode = undefined;
  const program = new Command();
  program.exitOverride();
  registerExecCommands(program);
  const run = program.parseAsync(["node", "specdojo", "exec", ...args]).then(() => undefined);
  inFlightRuns.add(run);
  try {
    await run;
  } finally {
    inFlightRuns.delete(run);
  }
}

async function settleInFlightRuns(): Promise<void> {
  while (inFlightRuns.size > 0) {
    await Promise.allSettled([...inFlightRuns]);
  }
}

type PipelineFixture = {
  repo: string;
  executionPath: string;
  logPath: string;
  behaviorPath: string;
  parentValidationDir: string;
  agentFixtureDir: string;
  parentValidationLogPath: string;
  parentValidationBehaviorPath: string;
};

function writeMembers(repo: string): void {
  const member = (
    nickname: string,
    provider: string,
    proficiency: string,
    stageRole?: string,
  ): string[] => [
    `  - nickname: ${nickname}`,
    `    display_name: ${nickname}`,
    "    email: null",
    "    roles: [DEV]",
    "    type: agent",
    `    provider: ${provider}`,
    "    mode: edit",
    ...(stageRole ? [`    stage_role: ${stageRole}`] : []),
    "    capabilities: []",
    `    proficiency: ${proficiency}`,
    "    priority: 1",
  ];

  writeFileSync(
    join(repo, "pm-members.yaml"),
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
    join(repo, ".specdojo", "agent-members.yaml"),
    [
      "version: 1",
      "members:",
      // 従来フロー専用（stage_role なし）
      ...member("legacy-edit-agent", "opencode", "normal"),
      // ローカル LLM の pipeline 構成（executor / reporter とも同一 provider）
      ...member("local-gemma-executor", "opencode", "normal", "executor"),
      ...member("local-gemma-reporter", "opencode", "normal", "reporter"),
      // クラウド executor（reporter はローカルと共通）
      ...member("cloud-expert-executor", "codex", "expert", "executor"),
      "",
    ].join("\n"),
    "utf8",
  );
}

function writeExecDefaults(repo: string, logPath: string, behaviorPath: string): void {
  const base = `node ${join(repo, "fake-agent.mjs")} --log ${logPath} --behavior ${behaviorPath} --nickname {nickname} --mode {mode}`;
  writeFileSync(
    join(repo, ".specdojo", "exec-defaults.yaml"),
    [
      "pipeline:",
      "  parent_validations:",
      "    - test-integration",
      "rate_limit_detection:",
      "  exit_codes: []",
      "  stderr_patterns:",
      '    - "rate limit"',
      "providers:",
      "  opencode:",
      // ローカル Ollama は単一モデルを共有するため直列化する。
      "    max_concurrency: 1",
      `    command_template: "${base} --model {model}"`,
      "    command_params:",
      "      by_proficiency:",
      "        normal: { model: gemma3-12b }",
      "        expert: { model: gemma3-27b }",
      "  codex:",
      `    command_template: "${base} --model {model} --effort {effort}"`,
      "    command_params:",
      "      by_proficiency:",
      "        expert: { model: gpt-5-codex, effort: high }",
      "",
    ].join("\n"),
    "utf8",
  );
}

// 親検証に加えて typecheck を設定する fixture。PJR-W66B で typecheck を親検証へ追加したことを
// 回帰として確認する。test:integration と同じ parent-validation.mjs を使い、behavior を fail に
// すると「型エラーを含む fixture」を sim できる。
function withTypecheckParentValidation(fixture: PipelineFixture): void {
  const logPath = fixture.logPath;
  const behaviorPath = fixture.behaviorPath;
  const base = `node ${join(fixture.repo, "fake-agent.mjs")} --log ${logPath} --behavior ${behaviorPath} --nickname {nickname} --mode {mode}`;
  writeFileSync(
    join(fixture.repo, ".specdojo", "exec-defaults.yaml"),
    [
      "pipeline:",
      "  parent_validations:",
      "      - typecheck",
      "      - test-integration",
      "rate_limit_detection:",
      "  exit_codes: []",
      "  stderr_patterns:",
      '      - "rate limit"',
      "providers:",
      "  opencode:",
      "    max_concurrency: 1",
      `    command_template: "${base} --model {model}"`,
      "    command_params:",
      "      by_proficiency:",
      "        normal: { model: gemma3-12b }",
      "",
    ].join("\n"),
    "utf8",
  );
  writeFileSync(
    join(fixture.repo, "package.json"),
    `${JSON.stringify({ scripts: { typecheck: "node parent-validation.mjs", "test:integration": "node parent-validation.mjs" } }, null, 2)}\n`,
    "utf8",
  );
}

function writeSchedule(repo: string): void {
  const pipelinePhase = (executorProficiency: string): string[] => [
    "    - id: draft",
    "      name: Draft",
    '      task_suffix: "010"',
    "      mode: edit",
    "      agent_pipeline:",
    "        stages:",
    "          - stage_role: executor",
    `            proficiency: ${executorProficiency}`,
    "          - stage_role: reporter",
    "            proficiency: normal",
  ];

  writeFileSync(
    join(repo, "schedule", "sch-strategy-test.yaml"),
    [
      "kind: strategy",
      "track: test",
      "phase_sets:",
      "  local-pipeline:",
      ...pipelinePhase("normal"),
      "  cloud-pipeline:",
      ...pipelinePhase("expert"),
      "  legacy-single:",
      "    - id: draft",
      "      name: Draft",
      '      task_suffix: "010"',
      "      mode: edit",
      "      proficiency: normal",
      "owner_rules:",
      "  - local_ids: [doc]",
      "    owner: DEV",
      "    phase_set: local-pipeline",
      "  - local_ids: [deep]",
      "    owner: DEV",
      "    phase_set: cloud-pipeline",
      "  - local_ids: [plain]",
      "    owner: DEV",
      "    phase_set: legacy-single",
      "",
    ].join("\n"),
    "utf8",
  );

  const task = (localId: string, name: string): string[] => [
    `  - local_id: ${localId}`,
    '    phase_suffix: "010"',
    `    name: ${name}`,
    "    duration_days: 1",
    "    depends_on: []",
    "    owner: DEV",
  ];
  writeFileSync(
    join(repo, "schedule", "sch-track-test.yaml"),
    [
      "kind: track",
      "id: test:sch-track-test",
      "type: project",
      "status: draft",
      "version: 1",
      "project_id: test",
      "track: test",
      "tasks:",
      ...task("doc", "Local pipeline document"),
      ...task("deep", "Cloud pipeline document"),
      ...task("plain", "Legacy single-agent document"),
      "",
    ].join("\n"),
    "utf8",
  );
}

function writeCatalog(repo: string): void {
  const deliverable = (localId: string, name: string): string[] => [
    `      - local_id: ${localId}`,
    `        name: ${name}`,
    "        kind: work",
    "        overview: Overview text",
    `        path: ${localId}.md`,
    "        done_criteria:",
    "          - text: Content is complete",
    "            roles: [DEV]",
    "            viewpoint: vp-dev-quality",
  ];
  writeFileSync(
    join(repo, "catalog", "dct-test.yaml"),
    [
      "id: test:dct",
      "type: project",
      "status: draft",
      "project_id: test",
      "domain: test",
      "base_path: /docs/test",
      "groups:",
      "  - deliverables:",
      ...deliverable("doc", "Local pipeline document"),
      ...deliverable("deep", "Cloud pipeline document"),
      ...deliverable("plain", "Legacy single-agent document"),
      "",
    ].join("\n"),
    "utf8",
  );
}

function writeTemplates(repo: string): void {
  const templates = join(repo, "docs", "ja", "specdojo", "exec-templates");
  writeFileSync(
    join(templates, "xep-template.md"),
    "_FRONTMATTER_\n\n# Edit Plan: _TASK_ID_\n\n_DONE_CRITERIA_GOALS_\n",
    "utf8",
  );
  writeFileSync(
    join(templates, "xer-template.md"),
    [
      "_FRONTMATTER_",
      "",
      "# Edit Result",
      "",
      "## 1. 実施内容",
      "",
      "_TODO_: 実施した内容の要約を記入する。",
      "",
      "## 2. 変更ファイル",
      "",
      "_TODO_: 変更したファイルのパスを記入する。",
      "",
    ].join("\n"),
    "utf8",
  );
  writeFileSync(join(templates, "xep-common-conventions-template.md"), "");
  writeFileSync(
    join(templates, "xp-common-conventions-template.md"),
    "## 記法・リンク規約（共通）\n\n- リンクは `[[id|title]]` 形式。\n",
    "utf8",
  );
}

function setupPipelineRepository(): PipelineFixture {
  const repo = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-"));
  const parentValidationDir = mkdtempSync(join(tmpdir(), "specdojo-parent-validation-e2e-"));
  const parentValidationLogPath = join(parentValidationDir, "runs.log");
  const parentValidationBehaviorPath = join(parentValidationDir, "behavior.txt");
  for (const dir of [
    join(repo, ".specdojo"),
    join(repo, "schedule"),
    join(repo, "catalog"),
    join(repo, "execution", "exec", "events"),
    join(repo, "docs", "ja", "specdojo", "exec-templates"),
  ]) {
    mkdirSync(dir, { recursive: true });
  }

  // fake agent の呼び出し記録と振る舞いは対象リポジトリの外に置く。リポジトリ内に置くと、
  // runner が executor の変更として evidence と result の変更一覧に含めてしまう。
  const agentFixtureDir = mkdtempSync(join(tmpdir(), "specdojo-agent-e2e-"));
  const logPath = join(agentFixtureDir, "agent-invocations.jsonl");
  const behaviorPath = join(agentFixtureDir, "agent-behavior.json");
  writeFileSync(logPath, "", "utf8");
  writeFileSync(parentValidationLogPath, "", "utf8");
  writeFileSync(parentValidationBehaviorPath, "pass\n", "utf8");
  writeFileSync(join(repo, "fake-agent.mjs"), FAKE_AGENT_SCRIPT, "utf8");
  writeFileSync(
    join(repo, "parent-validation.mjs"),
    [
      'import { appendFileSync, readdirSync, readFileSync } from "node:fs";',
      `const logPath = ${JSON.stringify(parentValidationLogPath)};`,
      `const behaviorPath = ${JSON.stringify(parentValidationBehaviorPath)};`,
      'appendFileSync(logPath, "run\\n", "utf8");',
      'const behavior = readFileSync(behaviorPath, "utf8").trim();',
      'process.stdout.write("integration validation " + behavior + "\\n");',
      'process.exit(behavior === "pass" ? 0 : 1);',
      "",
    ].join("\n"),
    "utf8",
  );
  writeFileSync(
    join(repo, "package.json"),
    `${JSON.stringify({ scripts: { "test:integration": "node parent-validation.mjs" } }, null, 2)}\n`,
    "utf8",
  );
  writeFileSync(
    join(repo, ".specdojo", "specdojo.config.json"),
    `${JSON.stringify(
      {
        version: 1,
        current_project: "test",
        projects: {
          test: {
            schedule_path: "schedule",
            execution_path: "execution",
            catalog_path: "catalog",
            members_path: "pm-members.yaml",
          },
        },
      },
      null,
      2,
    )}\n`,
    "utf8",
  );
  writeMembers(repo);
  writeExecDefaults(repo, logPath, behaviorPath);
  writeSchedule(repo);
  writeCatalog(repo);
  writeTemplates(repo);
  setBehavior(behaviorPath, {});

  // evidence は git status / diff から変更ファイルを収集するため、実リポジトリを用意し、
  // agent 実行前の状態をコミットしておく。
  git(repo, "init");
  git(repo, "add", "-A");
  git(repo, "commit", "-m", "initial");

  return {
    repo,
    executionPath: join(repo, "execution"),
    logPath,
    behaviorPath,
    parentValidationDir,
    agentFixtureDir,
    parentValidationLogPath,
    parentValidationBehaviorPath,
  };
}

function setBehavior(behaviorPath: string, behaviors: Record<string, AgentBehavior>): void {
  writeFileSync(
    behaviorPath,
    `${JSON.stringify(
      {
        "legacy-edit-agent": { role: "legacy", kind: "ok", task: "T-TEST-plain-010" },
        "local-gemma-executor": { role: "executor", kind: "ok" },
        "cloud-expert-executor": { role: "executor", kind: "ok" },
        "local-gemma-reporter": { role: "reporter", kind: "ok" },
        ...behaviors,
      },
      null,
      2,
    )}\n`,
    "utf8",
  );
}

function readInvocations(logPath: string): AgentInvocation[] {
  return readFileSync(logPath, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line) as AgentInvocation);
}

function evidenceRunDir(fixture: PipelineFixture, taskId: string): string {
  const taskDir = join(fixture.executionPath, "runs", "schedule", taskId);
  const runs = readdirSync(taskDir).sort();
  expect(runs).toHaveLength(1);
  return join(taskDir, runs[0]);
}

type TaskEvent = {
  type: string;
  task_id: string;
  by: string;
  msg?: string;
  meta?: Record<string, unknown>;
};

function readTaskEvents(fixture: PipelineFixture, taskId: string): TaskEvent[] {
  const dir = join(fixture.executionPath, "exec", "events");
  return readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .sort()
    .map((file) => JSON.parse(readFileSync(join(dir, file), "utf8")) as TaskEvent)
    .filter((event) => event.task_id === taskId);
}

function readResult(fixture: PipelineFixture, taskId: string): string {
  return readFileSync(recordPathForRead(fixture.executionPath, "result", taskId), "utf8");
}

function resultChangedFiles(result: string): Array<{ path: string; summary: string }> {
  const section = result.match(/## 2\. 変更ファイル\n\n([\s\S]*?)\n\n## 3\./u)?.[1];
  if (section === undefined) throw new Error("result changed-files section is missing");
  return [...section.matchAll(/^- `([^`]+)`: (.+)$/gmu)].map((match) => ({
    path: match[1]!,
    summary: match[2]!,
  }));
}

// 実行が失敗すると worktree はマージされずに保持されるため、その run の result は
// リポジトリ側ではなく worktree 側にだけ残る。worktree 名は実装の命名規則に依存する
// ので、base 直下の唯一のディレクトリとして解決する。
function readWorktreeResult(
  worktreeBase: string,
  fixture: PipelineFixture,
  taskId: string,
): string {
  const entries = readdirSync(worktreeBase, { withFileTypes: true }).filter((entry) =>
    entry.isDirectory(),
  );
  if (entries.length !== 1) {
    throw new Error(`expected exactly one worktree under ${worktreeBase}, found ${entries.length}`);
  }
  const executionRelativePath = relative(fixture.repo, fixture.executionPath);
  return readFileSync(
    recordPathForRead(
      join(worktreeBase, entries[0]!.name, executionRelativePath),
      "result",
      taskId,
    ),
    "utf8",
  );
}

function onlyWorktreePath(worktreeBase: string): string {
  const entries = readdirSync(worktreeBase, { withFileTypes: true }).filter((entry) =>
    entry.isDirectory(),
  );
  if (entries.length !== 1) {
    throw new Error(`expected exactly one worktree under ${worktreeBase}, found ${entries.length}`);
  }
  return join(worktreeBase, entries[0]!.name);
}

function readWorktreePipelineState(
  worktreeBase: string,
  fixture: PipelineFixture,
  taskId: string,
): { stages: Record<string, { status: string; attempts: number }> } {
  const worktreePath = onlyWorktreePath(worktreeBase);
  const executionRelativePath = relative(fixture.repo, fixture.executionPath);
  const taskDir = join(worktreePath, executionRelativePath, "runs", "schedule", taskId);
  const runs = readdirSync(taskDir).sort();
  expect(runs).toHaveLength(1);
  return JSON.parse(readFileSync(join(taskDir, runs[0]!, "pipeline-state.json"), "utf8")) as {
    stages: Record<string, { status: string; attempts: number }>;
  };
}

afterEach(() => {
  process.chdir(originalCwd);
  clearProjectEnv();
  for (const [key, value] of Object.entries(originalEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  process.exitCode = undefined;
  vi.restoreAllMocks();
});

describe("executor / reporter pipeline E2E", PIPELINE_TEST_OPTIONS, () => {
  let fixture: PipelineFixture | undefined;

  function setup(): PipelineFixture {
    fixture = setupPipelineRepository();
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    process.chdir(fixture.repo);
    return fixture;
  }

  afterEach(async () => {
    await settleInFlightRuns();
    process.chdir(originalCwd);
    if (fixture) {
      rmSync(fixture.repo, { recursive: true, force: true });
      rmSync(fixture.parentValidationDir, { recursive: true, force: true });
      rmSync(fixture.agentFixtureDir, { recursive: true, force: true });
    }
    fixture = undefined;
  }, PIPELINE_TEST_TIMEOUT_MS);

  it("keeps the legacy single-agent flow unchanged for phases without agent_pipeline", async () => {
    const target = setup();

    await runExec(["run", "--project", "test", "--task", "T-TEST-plain-010"]);

    // pipeline を宣言していない phase では従来どおり単一 agent が plan をそのまま受け取り、
    // agent 自身が result を記入する。evidence / pipeline state は作られない。
    const invocations = readInvocations(target.logPath);
    expect(invocations).toHaveLength(1);
    expect(invocations[0].nickname).toBe("legacy-edit-agent");
    expect(invocations[0].prompt).toContain("# Edit Plan: T-TEST-plain-010");
    expect(invocations[0].prompt).not.toContain("executor stage");
    expect(existsSync(join(target.executionPath, "exec", "evidence"))).toBe(false);

    const result = readResult(target, "T-TEST-plain-010");
    expect(result).toContain("status: complete");
    expect(result).toContain("従来フローの agent が自身で記入した。");
    expect(process.exitCode).toBeUndefined();
  });

  it("runs a local LLM executor and reporter selected from the same provider template", async () => {
    const target = setup();

    await runExec(["run", "--project", "test", "--task", "T-TEST-doc-010"]);

    // stage 要件（stage_role + proficiency）だけで両 stage が自動選択され、
    // provider の command_template がメンバー属性で展開される。
    const invocations = readInvocations(target.logPath);
    expect(invocations.map((item) => item.nickname)).toEqual([
      "local-gemma-executor",
      "local-gemma-reporter",
    ]);
    expect(invocations[0].model).toBe("gemma3-12b");
    expect(invocations[1].model).toBe("gemma3-12b");
    expect(invocations[0].prompt).toContain("executor stage");
    for (const invocation of invocations) {
      expect(invocation.prompt).toContain("記法・リンク規約（共通）");
      expect(invocation.prompt).not.toContain("共通規約 sha256:");
    }
    const savedPlan = readFileSync(
      recordPathForRead(target.executionPath, "plan", "T-TEST-doc-010"),
      "utf8",
    );
    expect(savedPlan).toContain("共通規約 sha256:");
    expect(savedPlan).not.toContain("記法・リンク規約（共通）");
    // 親 runner が実行する検証は、ID と対応コマンドを添えて executor へ伝える。
    // executor 側で同じコマンドを実行させないため、prompt に含まれている必要がある。
    expect(invocations[0].prompt).toContain("test-integration (npm run test:integration)");

    // 成果物は executor が更新し、result は reporter の構造化出力から runner が描画する。
    expect(readFileSync(join(target.repo, "docs/test/doc.md"), "utf8")).toContain(
      "local-gemma-executor",
    );
    const result = readResult(target, "T-TEST-doc-010");
    expect(result).toContain("status: complete");
    expect(result).toContain("成果物を更新し、検証を完了した。");
    expect(result).toContain("`docs/test/doc.md`: 文書を更新した。");
    expect(result).not.toContain("_TODO_");
    expect(process.exitCode).toBeUndefined();

    const runDir = evidenceRunDir(target, "T-TEST-doc-010");
    const evidence = JSON.parse(readFileSync(join(runDir, "evidence.json"), "utf8")) as {
      task_id: string;
      stage: { role: string; actor: string; status: string; attempts: number };
      changes: Array<{ path: string }>;
      validations: Array<{ command: string; status: string }>;
      final_message: string;
      log_refs: Array<{ kind: string; path: string; truncated: boolean }>;
    };
    expect(evidence.task_id).toBe("T-TEST-doc-010");
    expect(evidence.stage).toMatchObject({
      role: "executor",
      actor: "local-gemma-executor",
      status: "succeeded",
      attempts: 1,
    });
    expect(evidence.changes.map((change) => change.path)).toContain("docs/test/doc.md");
    expect(evidence.validations).toEqual([
      {
        source: "executor",
        command: "npm test",
        status: "passed",
        summary: "全テストが成功した。",
      },
      {
        id: "test-integration",
        source: "runner",
        command: "npm run test:integration",
        status: "passed",
        summary: expect.stringContaining("integration validation pass"),
      },
    ]);
    expect(evidence.log_refs.some((ref) => ref.kind === "parent-validation-output")).toBe(false);
    expect(readFileSync(target.parentValidationLogPath, "utf8")).toBe("run\n");

    const state = JSON.parse(readFileSync(join(runDir, "pipeline-state.json"), "utf8")) as {
      stages: Record<string, { status: string; actor: string; attempts: number }>;
    };
    expect(state.stages.executor).toMatchObject({
      status: "succeeded",
      actor: "local-gemma-executor",
    });
    expect(state.stages.reporter).toMatchObject({
      status: "succeeded",
      actor: "local-gemma-reporter",
    });
    // in-place 実行は worktree の統合段を持たないため integrate は記録されない。
    expect(state.stages.integrate).toBeUndefined();
  });

  it("renders by evidence path when reporter descriptions are missing, extra, and reordered", async () => {
    const target = setup();
    setBehavior(target.behaviorPath, {
      "local-gemma-executor": { role: "executor", kind: "path_mismatch" },
      "local-gemma-reporter": { role: "reporter", kind: "path_mismatch" },
    });

    await runExec(["run", "--project", "test", "--task", "T-TEST-doc-010"]);

    expect(process.exitCode).toBeUndefined();
    const runDir = evidenceRunDir(target, "T-TEST-doc-010");
    const evidence = JSON.parse(readFileSync(join(runDir, "evidence.json"), "utf8")) as {
      changes: Array<{ path: string }>;
    };

    const result = readResult(target, "T-TEST-doc-010");
    const changedFiles = resultChangedFiles(result);
    expect(changedFiles.map(({ path }) => path)).toEqual([
      "docs/test/doc.md",
      "pipeline-secondary.md",
      "pipeline-tertiary.md",
    ]);
    // 保存版 evidence は runner 管理記録も保持するが、result の変更一覧からは除外する。
    expect(evidence.changes.map(({ path }) => path)).toEqual(
      expect.arrayContaining(changedFiles.map(({ path }) => path)),
    );
    expect(evidence.changes.length).toBeGreaterThan(changedFiles.length);
    expect(result).toContain("status: complete");
    expect(changedFiles).toEqual([
      {
        path: "docs/test/doc.md",
        summary: "追加、+2 / -0 行",
      },
      { path: "pipeline-secondary.md", summary: "pipeline-secondary.md の説明。" },
      { path: "pipeline-tertiary.md", summary: "pipeline-tertiary.md の説明。" },
    ]);
    expect(result).not.toContain("invented-by-reporter.md");
  });

  it("hands the reporter bounded evidence only, keeping raw log text and secrets out of the prompt", async () => {
    const target = setup();

    await runExec(["run", "--project", "test", "--task", "T-TEST-doc-010"]);

    const reporterPrompt = readInvocations(target.logPath)[1].prompt;
    // reporter へ渡すのは plan と上限つき evidence とスキーマだけで、生ログ本文は渡さない。
    expect(reporterPrompt).toContain("# Edit Plan: T-TEST-doc-010");
    expect(reporterPrompt).toContain("docs/test/doc.md を更新し、検証を実行した。");
    expect(reporterPrompt).not.toContain(RAW_LOG_MARKER);

    const runDir = evidenceRunDir(target, "T-TEST-doc-010");
    const log = readFileSync(join(runDir, "executor.log"), "utf8");
    // ログは run 単位のファイルに残し、evidence からは参照だけを渡す。秘匿値は保存前に伏せる。
    expect(log).toContain(RAW_LOG_MARKER);
    expect(log).toContain("[REDACTED]");
    expect(log).not.toContain("sk-proj-abcdefgh12345678");
    const evidence = JSON.parse(readFileSync(join(runDir, "evidence.json"), "utf8")) as {
      log_refs: Array<{ kind: string; path: string }>;
    };
    expect(evidence.log_refs[0].kind).toBe("agent-output-excerpt");
    expect(evidence.log_refs[0].path).toContain("executor.log");
  });

  it("runs a cloud executor with the shared reporter and result path", async () => {
    const target = setup();

    await runExec(["run", "--project", "test", "--task", "T-TEST-deep-010"]);

    // expert 要件の stage はクラウド provider の executor を選び、reporter と result 生成は
    // ローカル構成と同じ経路を共有する。
    const invocations = readInvocations(target.logPath);
    expect(invocations.map((item) => item.nickname)).toEqual([
      "cloud-expert-executor",
      "local-gemma-reporter",
    ]);
    expect(invocations[0].model).toBe("gpt-5-codex");
    expect(invocations[0].effort).toBe("high");

    const result = readResult(target, "T-TEST-deep-010");
    expect(result).toContain("status: complete");
    expect(result).toContain("成果物を更新し、検証を完了した。");
    expect(process.exitCode).toBeUndefined();

    const state = JSON.parse(
      readFileSync(join(evidenceRunDir(target, "T-TEST-deep-010"), "pipeline-state.json"), "utf8"),
    ) as { stages: Record<string, { status: string; actor: string }> };
    expect(state.stages.executor).toMatchObject({
      status: "succeeded",
      actor: "cloud-expert-executor",
    });
    expect(state.stages.reporter).toMatchObject({
      status: "succeeded",
      actor: "local-gemma-reporter",
    });
  });

  it("blocks on executor failure without starting the reporter", async () => {
    const target = setup();
    setBehavior(target.behaviorPath, {
      "local-gemma-executor": { role: "executor", kind: "fail" },
    });

    await runExec(["run", "--project", "test", "--task", "T-TEST-doc-010"]);

    expect(process.exitCode).toBe(1);
    expect(readInvocations(target.logPath).map((item) => item.nickname)).toEqual([
      "local-gemma-executor",
    ]);

    const runDir = evidenceRunDir(target, "T-TEST-doc-010");
    const evidence = JSON.parse(readFileSync(join(runDir, "evidence.json"), "utf8")) as {
      stage: { status: string; exit_code: number };
    };
    expect(evidence.stage).toMatchObject({ status: "failed", exit_code: 1 });
    const state = JSON.parse(readFileSync(join(runDir, "pipeline-state.json"), "utf8")) as {
      stages: Record<string, { status: string }>;
    };
    expect(state.stages.executor.status).toBe("failed");
    expect(state.stages.reporter.status).toBe("pending");

    const result = readResult(target, "T-TEST-doc-010");
    expect(result).toContain("status: blocked");
    expect(result).toContain("validation command failed");
  });

  it("records a failed parent validation and blocks even if the reporter returns complete", async () => {
    const target = setup();
    writeFileSync(target.parentValidationBehaviorPath, "fail\n", "utf8");

    await runExec(["run", "--project", "test", "--task", "T-TEST-doc-010"]);

    expect(process.exitCode).toBe(1);
    expect(readInvocations(target.logPath).map((item) => item.role)).toEqual([
      "executor",
      "reporter",
    ]);
    const runDir = evidenceRunDir(target, "T-TEST-doc-010");
    const evidence = JSON.parse(readFileSync(join(runDir, "evidence.json"), "utf8")) as {
      validations: Array<{ id?: string; source?: string; status: string }>;
      log_refs: Array<{ kind: string; path: string; truncated: boolean }>;
    };
    expect(evidence.validations).toContainEqual(
      expect.objectContaining({
        id: "test-integration",
        source: "runner",
        status: "failed",
      }),
    );
    const parentLog = evidence.log_refs.find((ref) => ref.kind === "parent-validation-output");
    expect(parentLog).toMatchObject({ truncated: false });
    expect(readFileSync(join(target.repo, parentLog?.path ?? ""), "utf8")).toContain(
      "integration validation fail",
    );
    expect(readResult(target, "T-TEST-doc-010")).toContain(
      "parent validation failed: test-integration",
    );
  });

  it("fails a typecheck parent validation on a type-error fixture and blocks the task", async () => {
    const target = setup();
    withTypecheckParentValidation(target);
    // behavior を fail にすると parent-validation.mjs が exit 1 になり、typecheck と
    // test:integration の両方が failed になる。
    writeFileSync(target.parentValidationBehaviorPath, "fail\n", "utf8");

    await runExec(["run", "--project", "test", "--task", "T-TEST-doc-010"]);

    expect(process.exitCode).toBe(1);
    const runDir = evidenceRunDir(target, "T-TEST-doc-010");
    const evidence = JSON.parse(readFileSync(join(runDir, "evidence.json"), "utf8")) as {
      validations: Array<{ id?: string; source?: string; status: string }>;
    };
    expect(evidence.validations).toContainEqual(
      expect.objectContaining({
        id: "typecheck",
        source: "runner",
        status: "failed",
      }),
    );
    // 型エラーを早く止めるため typecheck が test-integration より前に走る。
    const runnerValidations = evidence.validations.filter(
      (validation) => validation.source === "runner",
    );
    expect(runnerValidations.map((validation) => validation.id)).toEqual([
      "typecheck",
      "test-integration",
    ]);
    expect(readResult(target, "T-TEST-doc-010")).toContain(
      "parent validation failed: typecheck, test-integration",
    );
  });

  it("blocks on reporter output that never validates, keeping the executor evidence for resume", async () => {
    const target = setup();
    setBehavior(target.behaviorPath, {
      "local-gemma-reporter": { role: "reporter", kind: "invalid" },
    });

    await runExec(["run", "--project", "test", "--task", "T-TEST-doc-010"]);

    expect(process.exitCode).toBe(1);
    // 形式エラーは reporter だけを再実行し、executor は再実行しない。
    const invocations = readInvocations(target.logPath);
    expect(invocations.filter((item) => item.role === "executor")).toHaveLength(1);
    expect(invocations.filter((item) => item.role === "reporter")).toHaveLength(3);

    const runDir = evidenceRunDir(target, "T-TEST-doc-010");
    const state = JSON.parse(readFileSync(join(runDir, "pipeline-state.json"), "utf8")) as {
      stages: Record<string, { status: string; artifact_ref: string | null }>;
    };
    expect(state.stages.executor.status).toBe("succeeded");
    expect(state.stages.executor.artifact_ref).toContain("evidence.json");
    expect(state.stages.reporter.status).toBe("failed");

    const result = readResult(target, "T-TEST-doc-010");
    expect(result).toContain("status: blocked");
    expect(result).toContain("format attempts");
  });

  it("rejects an executor override whose member is not a pipeline executor", async () => {
    const target = setup();

    await runExec([
      "run",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--executor-by",
      "legacy-edit-agent",
    ]);

    expect(process.exitCode).toBe(1);
    expect(readInvocations(target.logPath)).toHaveLength(0);
  });
});

// worktree 経路の失敗と復旧。block イベントに残した stage checkpoint から reporter だけを
// 再開し、executor を再実行しないことを確認する。claim / complete / block は runner が
// specdojo CLI を再起動して記録するため、テストでは同じ CLI を実プロセスとして起動する。
describe("executor / reporter pipeline resume E2E (worktree)", PIPELINE_TEST_OPTIONS, () => {
  const specdojoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
  let fixture: PipelineFixture | undefined;
  let worktreeBase: string | undefined;

  afterEach(async () => {
    await settleInFlightRuns();
    process.chdir(originalCwd);
    if (worktreeBase) rmSync(worktreeBase, { recursive: true, force: true });
    if (fixture) {
      rmSync(fixture.repo, { recursive: true, force: true });
      rmSync(fixture.parentValidationDir, { recursive: true, force: true });
      rmSync(fixture.agentFixtureDir, { recursive: true, force: true });
    }
    worktreeBase = undefined;
    fixture = undefined;
  }, PIPELINE_TEST_TIMEOUT_MS);

  async function startReporterBlock(incomplete = false): Promise<void> {
    fixture = setupPipelineRepository();
    worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-wt-"));
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
      process.execPath,
      [
        join(specdojoRoot, "node_modules", ".bin", "tsx"),
        join(specdojoRoot, "src", "specdojo.ts"),
        ...subArgs,
      ],
    ]);
    process.chdir(fixture.repo);
    // Schedule commits only the declared deliverable. Keep the prior work inside that
    // deliverable so these scenarios exercise preservation through integration as well.
    setBehavior(fixture.behaviorPath, {
      "local-gemma-executor": {
        role: "executor",
        kind: incomplete ? "incomplete" : "ok",
        artifactPath: "docs/test/doc.md",
      },
      "local-gemma-reporter": { role: "reporter", kind: incomplete ? "ok" : "fail" },
    });
    await runExec([
      "run",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree",
      "--worktree-base",
      worktreeBase,
    ]);
    expect(process.exitCode).toBe(1);
  }

  it.each(["blocked", "doing", "incomplete"] as const)(
    "restarts a %s reporter run at executor using the edited worktree plan and existing changes",
    async (scenario) => {
      await startReporterBlock(scenario === "incomplete");
      const current = fixture!;
      const base = worktreeBase!;
      const worktree = onlyWorktreePath(base);
      const taskId = "T-TEST-doc-010";
      const block = readTaskEvents(current, taskId).find((event) => event.type === "block")!;
      const stateRef = String(block.meta?.pipeline_state_ref);
      const statePath = join(worktree, stateRef);
      if (scenario === "doing") {
        // Simulate interruption before a block event was persisted: only the original claim
        // remains, so resume has to discover the run without pipeline metadata in the events.
        const eventsDir = join(current.executionPath, "exec", "events");
        for (const name of readdirSync(eventsDir)) {
          if (!name.endsWith(".json")) continue;
          const event = JSON.parse(readFileSync(join(eventsDir, name), "utf8")) as TaskEvent;
          if (event.task_id === taskId && event.type === "block") rmSync(join(eventsDir, name));
        }
      }
      const planRef = relative(
        current.repo,
        recordPathForRead(current.executionPath, "plan", taskId),
      );
      const rootPlan = readFileSync(join(current.repo, planRef), "utf8");
      const editedPlan = rootPlan.replace(
        "`共通規約 sha256:",
        "Preserve prior work and apply the RKHR additional instructions.\n\n`共通規約 sha256:",
      );
      writeFileSync(join(worktree, planRef), editedPlan, "utf8");
      const artifactRef = join("docs", "test", "doc.md");
      const priorArtifact = readFileSync(join(worktree, artifactRef), "utf8");
      const priorWork = priorArtifact + "\nPreserve this manual change.\n\n";
      writeFileSync(join(worktree, artifactRef), priorWork, "utf8");
      const stateBefore = readFileSync(statePath, "utf8");
      const eventsBefore = readTaskEvents(current, taskId);
      const args = [
        "resume",
        "--project",
        "test",
        "--task",
        taskId,
        "--resume-from",
        "executor",
        "--worktree-base",
        base,
      ];
      await runExec([...args, "--dry-run"]);
      expect(process.exitCode ?? 0).toBe(0);
      expect(readFileSync(statePath, "utf8")).toBe(stateBefore);
      expect(readFileSync(join(current.repo, planRef), "utf8")).toBe(rootPlan);
      expect(readFileSync(join(worktree, planRef), "utf8")).toBe(editedPlan);
      expect(readTaskEvents(current, taskId)).toEqual(eventsBefore);
      expect(
        readInvocations(current.logPath).filter((item) => item.role === "executor"),
      ).toHaveLength(1);

      setBehavior(current.behaviorPath, {
        "local-gemma-executor": {
          role: "executor",
          kind: "resume_ok",
          artifactPath: "docs/test/doc.md",
        },
      });
      await runExec(args);
      expect(process.exitCode ?? 0).toBe(0);
      const invocations = readInvocations(current.logPath);
      expect(invocations.map((item) => item.role)).toEqual([
        "executor",
        "reporter",
        "executor",
        "reporter",
      ]);
      expect(invocations[2].prompt).toContain("RKHR additional instructions");
      expect(invocations[2].prompt).toContain("`docs/test/doc.md`");
      expect(invocations[3].prompt).toContain("RKHR additional instructions");
      for (const invocation of invocations.slice(2)) {
        expect(invocation.prompt).toContain("記法・リンク規約（共通）");
        expect(invocation.prompt).not.toContain("共通規約 sha256:");
      }
      if (scenario === "incomplete") {
        expect(invocations[2].prompt).toContain("finish the remaining plan instructions");
      }
      expect(readFileSync(join(current.repo, artifactRef), "utf8")).toBe(
        priorWork + "# completed after resume\n",
      );
      expect(readFileSync(join(current.repo, planRef), "utf8")).toBe(editedPlan);
      // PJR-SX7G: exec ブランチの commit は統合の直前に 1 件へ畳まれる。直した plan はその 1 件に入る。
      const commitLog = git(
        current.repo,
        "show",
        "--name-only",
        "--format=",
        `${lastIntegrationCommit(current.repo)}^2`,
      );
      expect(commitLog).toContain(planRef);
      expect(readResult(current, taskId)).toContain("status: complete");
      const state = JSON.parse(
        readFileSync(join(evidenceRunDir(current, taskId), "pipeline-state.json"), "utf8"),
      );
      expect(state.stages.executor).toMatchObject({ status: "succeeded", attempts: 2 });
      expect(state.stages.reporter.status).toBe("succeeded");
      expect(state.stages.integrate.status).toBe("succeeded");
      expect(
        readTaskEvents(current, taskId).filter((event) => event.type === "unblock"),
      ).toHaveLength(scenario === "doing" ? 0 : 1);
      if (scenario !== "doing") {
        expect(
          readTaskEvents(current, taskId).find((event) => event.type === "unblock")?.meta,
        ).toMatchObject({
          pipeline_stage: "executor",
          pipeline_state_ref: stateRef,
        });
      }
      expect(existsSync(worktree)).toBe(false);
    },
  );

  it.each(["blocked", "doing"] as const)(
    "transfers the claim and completes when --resume-from executor switches to a different --executor-by (%s)",
    async (scenario) => {
      await startReporterBlock();
      const current = fixture!;
      const base = worktreeBase!;
      const worktree = onlyWorktreePath(base);
      const taskId = "T-TEST-doc-010";
      const block = readTaskEvents(current, taskId).find((event) => event.type === "block")!;
      const stateRef = String(block.meta?.pipeline_state_ref);
      if (scenario === "doing") {
        const eventsDir = join(current.executionPath, "exec", "events");
        for (const name of readdirSync(eventsDir)) {
          if (!name.endsWith(".json")) continue;
          const event = JSON.parse(readFileSync(join(eventsDir, name), "utf8")) as TaskEvent;
          if (event.task_id === taskId && event.type === "block") rmSync(join(eventsDir, name));
        }
      }
      const artifactRef = join("docs", "test", "doc.md");
      const priorArtifact = readFileSync(join(worktree, artifactRef), "utf8");
      const priorWork = priorArtifact + "\nPreserve this manual change across executor switch.\n\n";
      writeFileSync(join(worktree, artifactRef), priorWork, "utf8");
      const preparedPlan = readFileSync(
        recordPathForRead(
          join(worktree, relative(current.repo, current.executionPath)),
          "plan",
          taskId,
        ),
        "utf8",
      );
      const eventsBefore = readTaskEvents(current, taskId);
      const args = [
        "resume",
        "--project",
        "test",
        "--task",
        taskId,
        "--resume-from",
        "executor",
        "--executor-by",
        "cloud-expert-executor",
        "--worktree-base",
        base,
      ];
      await runExec([...args, "--dry-run"]);
      expect(process.exitCode ?? 0).toBe(0);
      expect(readTaskEvents(current, taskId)).toEqual(eventsBefore);

      setBehavior(current.behaviorPath, {
        "cloud-expert-executor": {
          role: "executor",
          kind: "resume_ok",
          artifactPath: "docs/test/doc.md",
        },
      });
      await runExec(args);
      expect(process.exitCode ?? 0).toBe(0);

      const invocations = readInvocations(current.logPath);
      expect(invocations.map((item) => item.nickname)).toEqual([
        "local-gemma-executor",
        "local-gemma-reporter",
        "cloud-expert-executor",
        "local-gemma-reporter",
      ]);
      expect(readFileSync(current.parentValidationLogPath, "utf8")).toBe("run\nrun\n");
      expect(readFileSync(join(current.repo, artifactRef), "utf8")).toBe(
        priorWork + "# completed after resume\n",
      );
      expect(readResult(current, taskId)).toContain("status: complete");
      const state = JSON.parse(
        readFileSync(join(evidenceRunDir(current, taskId), "pipeline-state.json"), "utf8"),
      );
      expect(state.stages.executor).toMatchObject({
        status: "succeeded",
        actor: "cloud-expert-executor",
        attempts: 2,
      });
      expect(state.stages.reporter.status).toBe("succeeded");
      expect(state.stages.integrate.status).toBe("succeeded");
      expect(existsSync(worktree)).toBe(false);
      const planRef = relative(
        current.repo,
        recordPathForRead(current.executionPath, "plan", taskId),
      );
      // PJR-SX7G: exec ブランチの commit は 1 件へ畳まれるため、統合した plan が prepare の内容の
      // ままであることで、executor の切り替えが plan を変えていないことを確かめる。
      // git() は出力の前後の空白を落とすため、比べる側も揃える。
      expect(git(current.repo, "show", `${lastIntegrationCommit(current.repo)}^2:${planRef}`)).toBe(
        preparedPlan.trim(),
      );

      const taskEvents = readTaskEvents(current, taskId);
      expect(taskEvents.filter((event) => event.type === "unblock")).toHaveLength(0);
      expect(taskEvents.filter((event) => event.type === "release")).toEqual([
        expect.objectContaining({
          type: "release",
          task_id: taskId,
          by: "local-gemma-executor",
          meta: expect.objectContaining({
            pipeline_resume_released: "true",
            replaced_by: "cloud-expert-executor",
          }),
        }),
      ]);
      expect(
        taskEvents.find((event) => event.type === "claim" && event.by === "cloud-expert-executor"),
      ).toMatchObject({
        type: "claim",
        task_id: taskId,
        by: "cloud-expert-executor",
        meta: {
          pipeline_stage: "executor",
          pipeline_state_ref: stateRef,
          pipeline_resume_claimed: "true",
          previous_actor: "local-gemma-executor",
        },
      });
      expect(taskEvents.find((event) => event.type === "complete")).toMatchObject({
        type: "complete",
        task_id: taskId,
        by: "cloud-expert-executor",
      });
    },
  );

  it.each([
    "integrate-succeeded",
    "executor-failed",
    "non-pipeline",
    "missing-plan",
    "missing-evidence",
    "missing-worktree",
  ] as const)(
    "rejects --resume-from executor for %s without starting agents or unblocking",
    async (scenario) => {
      await startReporterBlock();
      const current = fixture!;
      const taskId = "T-TEST-doc-010";
      const worktree = onlyWorktreePath(worktreeBase!);
      const block = readTaskEvents(current, taskId).find((event) => event.type === "block")!;
      const statePath = join(worktree, String(block.meta?.pipeline_state_ref));
      const state = JSON.parse(readFileSync(statePath, "utf8"));
      let reason: string;
      if (scenario === "integrate-succeeded") {
        state.stages.reporter.status = "succeeded";
        state.stages.integrate = {
          status: "succeeded",
          actor: "local-gemma-executor",
          attempts: 1,
          started_at: state.updated_at,
          completed_at: state.updated_at,
          artifact_ref: null,
        };
        writeFileSync(statePath, JSON.stringify(state), "utf8");
        reason = "integration of run";
      } else if (scenario === "executor-failed") {
        state.stages.executor.status = "failed";
        writeFileSync(statePath, JSON.stringify(state), "utf8");
        reason = "executor stage";
      } else if (scenario === "non-pipeline") {
        reason = "agent_pipeline task";
      } else if (scenario === "missing-plan") {
        rmSync(recordPathForRead(join(worktree, "execution"), "plan", taskId));
        reason = "plan or result is missing";
      } else if (scenario === "missing-evidence") {
        rmSync(join(worktree, String(state.stages.executor.artifact_ref)));
        reason = "evidence is missing or invalid";
      } else {
        git(current.repo, "worktree", "remove", "--force", worktree);
        reason = "no exec worktree";
      }
      const invocationsBefore = readInvocations(current.logPath);
      const eventsBefore = readTaskEvents(current, taskId);
      vi.mocked(process.stdout.write).mockClear();
      vi.mocked(process.stderr.write).mockClear();
      await runExec([
        "resume",
        "--project",
        "test",
        "--task",
        scenario === "non-pipeline" ? "T-TEST-plain-010" : taskId,
        "--resume-from",
        "executor",
      ]);
      expect(process.exitCode).toBe(1);
      expect(readInvocations(current.logPath)).toEqual(invocationsBefore);
      expect(readTaskEvents(current, taskId)).toEqual(eventsBefore);
      const output = [
        ...vi.mocked(process.stdout.write).mock.calls,
        ...vi.mocked(process.stderr.write).mock.calls,
      ]
        .flat()
        .join("");
      expect(output).toContain(reason);
    },
  );

  // rate limit で止まった executor を --task 経路で resume し、plan の対象を網羅するかを
  // 確かめる。rate limit の block イベントへ pipeline_state_ref が書かれないと resume できない
  // （PJR-TDB0 で修正）。
  it("rechecks every plan target when an executor resumes after a rate limit", async () => {
    fixture = setupPipelineRepository();
    worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-wt-"));
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
      process.execPath,
      [
        join(specdojoRoot, "node_modules", ".bin", "tsx"),
        join(specdojoRoot, "src", "specdojo.ts"),
        ...subArgs,
      ],
    ]);
    process.chdir(fixture.repo);

    setBehavior(fixture.behaviorPath, {
      "local-gemma-executor": { role: "executor", kind: "rate_limit" },
    });
    await runExec([
      "run",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree",
      "--worktree-base",
      worktreeBase,
    ]);
    // rate limit は他の失敗と異なり、再開可能な中断として exitCode を設定しない。
    expect(process.exitCode).toBeUndefined();
    expect(
      readInvocations(fixture.logPath).filter((item) => item.role === "reporter"),
    ).toHaveLength(0);

    setBehavior(fixture.behaviorPath, {
      "local-gemma-executor": { role: "executor", kind: "resume_ok" },
    });
    await runExec([
      "resume",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode ?? 0).toBe(0);
    const invocations = readInvocations(fixture.logPath);
    const executors = invocations.filter((item) => item.role === "executor");
    expect(executors).toHaveLength(2);
    expect(executors[1].prompt).toContain("resumes an interrupted attempt");
    expect(executors[1].prompt).toContain("`docs/test/doc.md`");
    expect(invocations.filter((item) => item.role === "reporter")).toHaveLength(1);
    expect(readFileSync(join(fixture.repo, "docs", "test", "doc.md"), "utf8")).toContain(
      "completed after resume",
    );

    const evidenceRoot = join(fixture.repo, "execution", "runs", "schedule", "T-TEST-doc-010");
    const latestRun = readdirSync(evidenceRoot).sort().at(-1)!;
    const evidence = JSON.parse(
      readFileSync(join(evidenceRoot, latestRun, "evidence.json"), "utf8"),
    ) as { target_coverage?: Array<{ target: string; path?: string }> };
    expect(evidence.target_coverage).toEqual([
      { target: "test:doc", status: "changed", path: "docs/test/doc.md", reason: "" },
    ]);
  });

  it("resumes the reporter from persisted evidence instead of rerunning the executor", async () => {
    fixture = setupPipelineRepository();
    worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-wt-"));
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    // 子プロセスとして再起動する自コマンドを、この作業ツリーの specdojo CLI に固定する。
    vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
      process.execPath,
      [
        join(specdojoRoot, "node_modules", ".bin", "tsx"),
        join(specdojoRoot, "src", "specdojo.ts"),
        ...subArgs,
      ],
    ]);
    process.chdir(fixture.repo);
    const firstParentBefore = firstParentWithoutBookkeeping(fixture.repo).length;

    // 1回目: reporter がプロセス失敗し、executor evidence を残したまま blocked になる。
    setBehavior(fixture.behaviorPath, {
      "local-gemma-reporter": { role: "reporter", kind: "fail" },
    });
    await runExec([
      "run",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode).toBe(1);
    expect(firstParentWithoutBookkeeping(fixture.repo)).toHaveLength(firstParentBefore);
    // 失敗の後も、block のイベントと run の記録は記帳 commit に入り、root に残らない。
    expect(git(fixture.repo, "log", "-1", "--pretty=%s")).toBe(TRAILING_RECORDS_COMMIT_SUBJECT);
    expect(uncommittedExecutionRecords(fixture.repo)).toEqual([]);
    const blockEvent = readTaskEvents(fixture, "T-TEST-doc-010").find(
      (event) => event.type === "block",
    );
    expect(blockEvent?.meta).toMatchObject({ pipeline_stage: "reporter" });
    expect(String(blockEvent?.meta?.pipeline_state_ref)).toContain("pipeline-state.json");
    expect(String(blockEvent?.meta?.evidence_ref)).toContain("evidence.json");

    const commitsAfterFailure = Number(git(fixture.repo, "rev-list", "--count", "HEAD"));

    // 2回目: reporter を復旧させて再開する。executor は再実行されない。
    setBehavior(fixture.behaviorPath, {});
    await runExec([
      "resume",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree-base",
      worktreeBase,
    ]);

    const invocations = readInvocations(fixture.logPath);
    expect(invocations.filter((item) => item.role === "executor")).toHaveLength(1);
    expect(invocations.filter((item) => item.role === "reporter")).toHaveLength(2);
    expect(readFileSync(fixture.parentValidationLogPath, "utf8")).toBe("run\n");
    expect(firstParentWithoutBookkeeping(fixture.repo)).toHaveLength(firstParentBefore + 1);
    const integration = lastIntegrationCommit(fixture.repo);
    expect(git(fixture.repo, "log", "-1", "--pretty=%s", integration)).toMatch(
      /^exec\(T-TEST-doc-010\): /,
    );
    expect(git(fixture.repo, "rev-list", "--parents", "-1", integration).split(" ")).toHaveLength(
      3,
    );
    // 統合の後に書いた complete も記帳 commit に入る。
    expect(git(fixture.repo, "log", "-1", "--pretty=%s")).toBe(TRAILING_RECORDS_COMMIT_SUBJECT);
    expect(uncommittedExecutionRecords(fixture.repo)).toEqual([]);
    // PJR-SX7G: prepare・成果物・統合段の state の commit は畳んだ 1 件になる。再開で増えるのは
    // 畳んだ 1 件・merge commit・記帳 commit の 3 件。
    expect(Number(git(fixture.repo, "rev-list", "--count", "HEAD"))).toBe(commitsAfterFailure + 3);
    expect(git(fixture.repo, "log", "-1", "--format=%B", `${integration}^2`)).toContain(
      "Folded-Exec-Commits: exec(T-TEST-doc-010): prepare execution",
    );

    const result = readResult(fixture, "T-TEST-doc-010");
    expect(result).toContain("status: complete");
    expect(result).toContain("成果物を更新し、検証を完了した。");
    // 同一秒に書かれるイベントはファイル名順が確定しないため、種別の集合で確認する。
    const eventTypes = readTaskEvents(fixture, "T-TEST-doc-010").map((event) => event.type);
    expect(eventTypes.sort()).toEqual(["block", "claim", "complete", "unblock"]);
  });

  it("blocks non-target changes after reporter resume and resumes only integration after review", async () => {
    await startReporterBlock();
    const current = fixture!;
    expect(readInvocations(current.logPath).map((item) => item.role)).toEqual([
      "executor",
      "reporter",
    ]);
    const base = worktreeBase!;
    const worktree = onlyWorktreePath(base);
    const taskId = "T-TEST-doc-010";
    const rootHead = lastIntegrationCommit(current.repo);
    const strayPaths = [
      "docs/ja/projects/prj-0001/010-deliverables-catalog/dct-bes-index.yaml",
      "docs/specdojo/schemas/v1/esil.schema.yaml",
      "packages/docs-site/sidebar-config.ts",
      "docs/test/undeclared.schema.yaml",
    ];
    for (const path of strayPaths) {
      mkdirSync(dirname(join(worktree, path)), { recursive: true });
      writeFileSync(join(worktree, path), "excluded change\n", "utf8");
    }
    setBehavior(current.behaviorPath, {});
    const resumeArgs = ["resume", "--project", "test", "--task", taskId, "--worktree-base", base];

    await runExec(resumeArgs);

    expect(process.exitCode).toBe(1);
    expect(lastIntegrationCommit(current.repo)).toBe(rootHead);
    const result = readWorktreeResult(base, current, taskId);
    expect(result).toContain("status: blocked");
    expect(result).toContain("agent-commit-scope");
    const blockReason = readSpecdojoFields(result).block_reason;
    expect(blockReason).toContain("uncommitted=4");
    for (const path of strayPaths) {
      expect(readFileSync(join(worktree, path), "utf8")).toBe("excluded change\n");
      expect(blockReason).toContain(path);
      expect(existsSync(join(current.repo, path))).toBe(false);
    }
    const state = readWorktreePipelineState(base, current, taskId);
    expect(state.stages.reporter.status).toBe("succeeded");
    expect(state.stages.integrate.status).toBe("failed");
    const runDir = evidenceRunDir(
      { ...current, executionPath: join(worktree, "execution") },
      taskId,
    );
    const integrateLog = readFileSync(join(runDir, "integrate.log"), "utf8");
    for (const path of strayPaths) expect(integrateLog).toContain(path);
    const beforeResume = readInvocations(current.logPath);
    expect(beforeResume.map((item) => item.role)).toEqual(["executor", "reporter", "reporter"]);
    // Same-second block events must keep the integration failure as the latest stop.
    expect(readAllEventFiles(join(current.repo, "schedule")).at(-1)?.event).toMatchObject({
      type: "block",
      meta: { pipeline_stage: "integrate" },
    });

    // After reviewing the excluded change, only the runner-owned integration is retried.
    for (const path of strayPaths) rmSync(join(worktree, path));
    await runExec(resumeArgs);

    expect(process.exitCode ?? 0).toBe(0);
    expect(readInvocations(current.logPath)).toEqual(beforeResume);
    expect(readResult(current, taskId)).toContain("status: complete");
    expect(readFileSync(join(current.repo, "docs/test/doc.md"), "utf8")).toContain(
      "local-gemma-executor",
    );
    expect(existsSync(worktree)).toBe(false);
  });

  it("aborts a hook-rejected merge commit and resumes only integration", async () => {
    fixture = setupPipelineRepository();
    worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-wt-"));
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
      process.execPath,
      [
        join(specdojoRoot, "node_modules", ".bin", "tsx"),
        join(specdojoRoot, "src", "specdojo.ts"),
        ...subArgs,
      ],
    ]);
    process.chdir(fixture.repo);

    const rejectMarker = join(fixture.repo, ".git", "reject-integration-commit");
    // exec branch 上の commit は通し、root の merge commit だけを落とす。
    const hookPath = join(fixture.repo, ".git", "hooks", "commit-msg");
    writeFileSync(rejectMarker, "reject\n", "utf8");
    writeFileSync(
      hookPath,
      [
        "#!/bin/sh",
        `if [ -f '${rejectMarker}' ] && git rev-parse --verify --quiet MERGE_HEAD >/dev/null; then`,
        "  printf '\\033[31m╭── hook output ──╮\\033[0m\\n' >&2",
        "  printf '┃ typecheck ❯\\n' >&2",
        "  printf '┃ src/demo.ts(1,1): error TS2322: schedule merge rejected\\n' >&2",
        "  printf '╰─────────────────╯\\n' >&2",
        "  exit 1",
        "fi",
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
      "--task",
      "T-TEST-doc-010",
      "--worktree",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode).toBe(1);
    const repo = fixture.repo;
    expect(() => git(repo, "rev-parse", "--verify", "MERGE_HEAD")).toThrow();
    expect(
      readWorktreePipelineState(worktreeBase, fixture, "T-TEST-doc-010").stages.integrate,
    ).toMatchObject({ status: "failed", attempts: 1 });
    expect(
      readTaskEvents(fixture, "T-TEST-doc-010").find((event) => event.type === "block")?.meta,
    ).toMatchObject({ pipeline_stage: "integrate" });
    const worktreePath = onlyWorktreePath(worktreeBase);
    expect(git(fixture.repo, "branch", "--list", "exec/test-T-TEST-doc-010")).toContain(
      "exec/test-T-TEST-doc-010",
    );
    const executionRelativePath = relative(fixture.repo, fixture.executionPath);
    const worktreeRunDir = join(
      worktreePath,
      executionRelativePath,
      "runs",
      "schedule",
      "T-TEST-doc-010",
      readdirSync(
        join(worktreePath, executionRelativePath, "runs", "schedule", "T-TEST-doc-010"),
      )[0]!,
    );
    const integrateLog = readFileSync(join(worktreeRunDir, "integrate.log"), "utf8");
    expect(integrateLog).toContain("\u001b[31m╭── hook output ──╮\u001b[0m");
    expect(integrateLog).toContain("--- merge --abort ---\nexit: 0");

    rmSync(rejectMarker);
    await runExec([
      "resume",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode ?? 0).toBe(0);
    const invocations = readInvocations(fixture.logPath);
    expect(invocations.filter((item) => item.role === "executor")).toHaveLength(1);
    expect(invocations.filter((item) => item.role === "reporter")).toHaveLength(1);
    expect(readResult(fixture, "T-TEST-doc-010")).toContain("status: complete");
    const mergedState = JSON.parse(
      readFileSync(join(evidenceRunDir(fixture, "T-TEST-doc-010"), "pipeline-state.json"), "utf8"),
    ) as { stages: Record<string, { status: string; attempts: number }> };
    expect(mergedState.stages.integrate).toMatchObject({ status: "succeeded", attempts: 2 });
  });

  // PJR-ED0K: 統合の段で止まった task を、成果と記録を保ったまま executor の段からやり直す。
  // 再開の前に統合先（root の現在ブランチ）の直しを exec branch へ取り込む。
  it("resumes the executor after a failed integration, syncing the integration target", async () => {
    fixture = setupPipelineRepository();
    worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-wt-"));
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
      process.execPath,
      [
        join(specdojoRoot, "node_modules", ".bin", "tsx"),
        join(specdojoRoot, "src", "specdojo.ts"),
        ...subArgs,
      ],
    ]);
    process.chdir(fixture.repo);
    const taskId = "T-TEST-doc-010";
    const rejectMarker = join(fixture.repo, ".git", "reject-integration-commit");
    const hookPath = join(fixture.repo, ".git", "hooks", "commit-msg");
    writeFileSync(rejectMarker, "reject\n", "utf8");
    writeFileSync(
      hookPath,
      [
        "#!/bin/sh",
        `if [ -f '${rejectMarker}' ] && git rev-parse --verify --quiet MERGE_HEAD >/dev/null; then`,
        "  echo 'typecheck failed: schedule merge rejected' >&2",
        "  exit 1",
        "fi",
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
      "--task",
      taskId,
      "--worktree",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode).toBe(1);
    const worktree = onlyWorktreePath(worktreeBase);
    const block = readTaskEvents(fixture, taskId).find((event) => event.type === "block")!;
    expect(block.meta).toMatchObject({ pipeline_stage: "integrate" });
    expect(block.msg).toContain(`exec resume --task ${taskId} --resume-from executor`);
    const blockedResult = readWorktreeResult(worktreeBase, fixture, taskId);
    expect(blockedResult).toContain("status: blocked");
    expect(blockedResult).toContain("--resume-from executor");
    const runDir = dirname(join(worktree, String(block.meta?.pipeline_state_ref)));
    const evidenceBefore = JSON.parse(readFileSync(join(runDir, "evidence.json"), "utf8"));

    // 統合の失敗の後に統合先で直した変更を、再開した executor が受け取れることを確かめる。
    rmSync(rejectMarker);
    const fixPath = "develop-fix.md";
    writeFileSync(join(fixture.repo, fixPath), "# develop fix\n", "utf8");
    git(fixture.repo, "add", "--", fixPath);
    git(fixture.repo, "commit", "--no-verify", "-m", "fix on the integration target");
    setBehavior(fixture.behaviorPath, {
      "local-gemma-executor": {
        role: "executor",
        kind: "resume_ok",
        artifactPath: "docs/test/doc.md",
      },
    });
    vi.mocked(process.stdout.write).mockClear();

    await runExec([
      "resume",
      "--project",
      "test",
      "--task",
      taskId,
      "--resume-from",
      "executor",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode ?? 0).toBe(0);
    const output = vi.mocked(process.stdout.write).mock.calls.flat().join("");
    expect(output).toContain("[sync] project: merged");
    expect(readInvocations(fixture.logPath).map((item) => item.role)).toEqual([
      "executor",
      "reporter",
      "executor",
      "reporter",
    ]);
    const mergedDoc = readFileSync(join(fixture.repo, "docs/test/doc.md"), "utf8");
    expect(mergedDoc).toContain("# local-gemma-executor / ");
    expect(mergedDoc.endsWith("# completed after resume\n")).toBe(true);
    expect(readFileSync(join(fixture.repo, fixPath), "utf8")).toBe("# develop fix\n");
    expect(readResult(fixture, taskId)).toContain("status: complete");
    const finalRunDir = evidenceRunDir(fixture, taskId);
    // 前回の executor の記録は attempt として残る（log の参照だけが attempt 名へ付け替わる）。
    const archivedEvidence = JSON.parse(
      readFileSync(join(finalRunDir, "evidence.attempt-1.json"), "utf8"),
    );
    expect(archivedEvidence).toMatchObject({
      run_id: evidenceBefore.run_id,
      stage: evidenceBefore.stage,
      changes: evidenceBefore.changes,
      final_message: evidenceBefore.final_message,
    });
    const state = JSON.parse(readFileSync(join(finalRunDir, "pipeline-state.json"), "utf8"));
    expect(state.stages.executor).toMatchObject({ status: "succeeded", attempts: 2 });
    expect(state.stages.integrate).toMatchObject({ status: "succeeded", attempts: 2 });
    expect(
      readTaskEvents(fixture, taskId).find((event) => event.type === "unblock")?.meta,
    ).toMatchObject({ pipeline_stage: "executor" });
    expect(existsSync(worktree)).toBe(false);
  });

  it("refuses the executor resume while the worktree is in the middle of a merge", async () => {
    await startReporterBlock();
    const current = fixture!;
    const taskId = "T-TEST-doc-010";
    const worktree = onlyWorktreePath(worktreeBase!);
    const block = readTaskEvents(current, taskId).find((event) => event.type === "block")!;
    const statePath = join(worktree, String(block.meta?.pipeline_state_ref));
    const state = JSON.parse(readFileSync(statePath, "utf8"));
    state.stages.reporter.status = "succeeded";
    writeFileSync(statePath, JSON.stringify(state), "utf8");
    const gitDir = git(worktree, "rev-parse", "--absolute-git-dir");
    writeFileSync(join(gitDir, "MERGE_HEAD"), git(worktree, "rev-parse", "HEAD") + "\n", "utf8");
    const invocationsBefore = readInvocations(current.logPath);
    const eventsBefore = readTaskEvents(current, taskId);
    vi.mocked(process.stdout.write).mockClear();

    await runExec(["resume", "--project", "test", "--task", taskId, "--resume-from", "executor"]);

    expect(process.exitCode).toBe(1);
    expect(readInvocations(current.logPath)).toEqual(invocationsBefore);
    expect(readTaskEvents(current, taskId)).toEqual(eventsBefore);
    expect(existsSync(join(gitDir, "MERGE_HEAD"))).toBe(true);
    expect(vi.mocked(process.stdout.write).mock.calls.flat().join("")).toContain(
      "a merge is in progress in project",
    );
  });

  it("skips commit and merge when resuming after the branch was already merged", async () => {
    fixture = setupPipelineRepository();
    worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-wt-"));
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
      process.execPath,
      [
        join(specdojoRoot, "node_modules", ".bin", "tsx"),
        join(specdojoRoot, "src", "specdojo.ts"),
        ...subArgs,
      ],
    ]);
    process.chdir(fixture.repo);
    setBehavior(fixture.behaviorPath, {
      "local-gemma-executor": { role: "executor", kind: "ok", lockWorktree: true },
    });

    await runExec([
      "run",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode).toBe(1);
    const worktreePath = onlyWorktreePath(worktreeBase);
    expect(
      readTaskEvents(fixture, "T-TEST-doc-010").find((event) => event.type === "block")?.meta,
    ).toMatchObject({ pipeline_stage: "integrate" });
    expect(
      readWorktreePipelineState(worktreeBase, fixture, "T-TEST-doc-010").stages.integrate,
    ).toMatchObject({ status: "failed", attempts: 1 });
    const mergedHead = lastIntegrationCommit(fixture.repo);
    git(fixture.repo, "worktree", "unlock", worktreePath);

    await runExec([
      "resume",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode ?? 0).toBe(0);
    expect(lastIntegrationCommit(fixture.repo)).toBe(mergedHead);
    expect(existsSync(worktreePath)).toBe(false);
    const invocations = readInvocations(fixture.logPath);
    expect(invocations.filter((item) => item.role === "executor")).toHaveLength(1);
    expect(invocations.filter((item) => item.role === "reporter")).toHaveLength(1);
    expect(
      readTaskEvents(fixture, "T-TEST-doc-010")
        .map((event) => event.type)
        .sort(),
    ).toEqual(["block", "claim", "complete", "unblock"]);
  });

  it("revalidates a resolved parent-validation failure before resuming the reporter", async () => {
    fixture = setupPipelineRepository();
    worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-wt-"));
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
      process.execPath,
      [
        join(specdojoRoot, "node_modules", ".bin", "tsx"),
        join(specdojoRoot, "src", "specdojo.ts"),
        ...subArgs,
      ],
    ]);
    process.chdir(fixture.repo);

    writeFileSync(fixture.parentValidationBehaviorPath, "fail\n", "utf8");
    await runExec([
      "run",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree",
      "--worktree-base",
      worktreeBase,
    ]);
    expect(process.exitCode).toBe(1);

    writeFileSync(fixture.parentValidationBehaviorPath, "pass\n", "utf8");
    await runExec([
      "resume",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode ?? 0).toBe(0);
    expect(
      readInvocations(fixture.logPath).filter((item) => item.role === "executor"),
    ).toHaveLength(1);
    expect(
      readInvocations(fixture.logPath).filter((item) => item.role === "reporter"),
    ).toHaveLength(2);
    expect(readFileSync(fixture.parentValidationLogPath, "utf8")).toBe("run\nrun\n");
    expect(readResult(fixture, "T-TEST-doc-010")).toContain("status: complete");

    const evidence = JSON.parse(
      readFileSync(join(evidenceRunDir(fixture, "T-TEST-doc-010"), "evidence.json"), "utf8"),
    ) as {
      validations: Array<{ source?: string; status: string }>;
      log_refs: Array<{ kind: string; path: string }>;
    };
    expect(evidence.validations).toContainEqual(
      expect.objectContaining({ source: "runner", status: "passed" }),
    );
    const retainedFailureLog = evidence.log_refs.find(
      (ref) => ref.kind === "parent-validation-output",
    );
    expect(retainedFailureLog).toBeDefined();
    expect(readFileSync(join(fixture.repo, retainedFailureLog?.path ?? ""), "utf8")).toContain(
      "integration validation fail",
    );
  });

  it("keeps blocking when parent validation still fails after reporter resume", async () => {
    fixture = setupPipelineRepository();
    worktreeBase = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-wt-"));
    vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
      process.execPath,
      [
        join(specdojoRoot, "node_modules", ".bin", "tsx"),
        join(specdojoRoot, "src", "specdojo.ts"),
        ...subArgs,
      ],
    ]);
    process.chdir(fixture.repo);

    writeFileSync(fixture.parentValidationBehaviorPath, "fail\n", "utf8");
    await runExec([
      "run",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree",
      "--worktree-base",
      worktreeBase,
    ]);
    expect(process.exitCode).toBe(1);

    await runExec([
      "resume",
      "--project",
      "test",
      "--task",
      "T-TEST-doc-010",
      "--worktree-base",
      worktreeBase,
    ]);

    expect(process.exitCode).toBe(1);
    expect(
      readInvocations(fixture.logPath).filter((item) => item.role === "executor"),
    ).toHaveLength(1);
    expect(readFileSync(fixture.parentValidationLogPath, "utf8")).toBe("run\nrun\n");
    // 失敗時は worktree をマージしないため、ブロック理由はリポジトリ側ではなく
    // worktree 側の result に記録される。
    expect(readWorktreeResult(worktreeBase, fixture, "T-TEST-doc-010")).toContain(
      "parent validation failed: test-integration",
    );
    expect(readResult(fixture, "T-TEST-doc-010")).toContain("status: in_progress");
  });
});

// PJR-3Z3D: exec-events の専用ブランチを有効にし、専用 worktree をリポジトリの外
// （sync_worktree_root）に置いた project でも、schedule のタスクが claim から統合まで進み、
// 止まったタスクを再開できる。claim などのイベントは専用ブランチの記帳に任せ、exec ブランチの
// checkpoint へは入れない。
describe(
  "schedule tasks with the exec-events sync worktree outside the repository",
  PIPELINE_TEST_OPTIONS,
  () => {
    const specdojoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
    const LOCAL_CONFIG = ".specdojo/specdojo.local.config.json";
    const TASK = "T-TEST-doc-010";
    let fixture: PipelineFixture | undefined;
    let outside: string | undefined;

    afterEach(async () => {
      await settleInFlightRuns();
      process.chdir(originalCwd);
      if (outside) rmSync(outside, { recursive: true, force: true });
      if (fixture) {
        rmSync(fixture.repo, { recursive: true, force: true });
        rmSync(fixture.parentValidationDir, { recursive: true, force: true });
        rmSync(fixture.agentFixtureDir, { recursive: true, force: true });
      }
      outside = undefined;
      fixture = undefined;
    }, PIPELINE_TEST_TIMEOUT_MS);

    function setupSyncRepository(): {
      current: PipelineFixture;
      syncRoot: string;
      worktreeBase: string;
    } {
      const current = setupPipelineRepository();
      fixture = current;
      outside = mkdtempSync(join(tmpdir(), "specdojo-pipeline-e2e-sync-"));
      const syncRoot = join(outside, "sync-root");
      const worktreeBase = join(outside, "worktrees");
      const remote = join(outside, "remote.git");
      const configPath = join(current.repo, ".specdojo", "specdojo.config.json");
      const config = JSON.parse(readFileSync(configPath, "utf8")) as {
        projects: Record<string, Record<string, unknown>>;
      };
      config.projects.test = {
        ...config.projects.test,
        project_register_path: "register",
        sync: { enabled: true },
      };
      writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
      writeFileSync(join(current.repo, ".gitignore"), `**/exec/.locks/\n${LOCAL_CONFIG}\n`, "utf8");
      writeFileSync(
        join(current.repo, LOCAL_CONFIG),
        `${JSON.stringify({ version: 1, sync_worktree_root: syncRoot })}\n`,
        "utf8",
      );
      git(current.repo, "add", "-A");
      git(current.repo, "commit", "-m", "test: enable the sync branches");
      git(outside, "init", "--bare", remote);
      git(current.repo, "remote", "add", "origin", remote);
      git(current.repo, "branch", "project/test/sync/register");
      git(current.repo, "branch", "project/test/sync/exec-events");
      git(
        current.repo,
        "push",
        "origin",
        "HEAD",
        "project/test/sync/register",
        "project/test/sync/exec-events",
      );

      vi.spyOn(process.stdout, "write").mockImplementation(() => true);
      vi.spyOn(process.stderr, "write").mockImplementation(() => true);
      vi.spyOn(spawnSelfModule, "selfRunArgs").mockImplementation((subArgs: string[]) => [
        process.execPath,
        [
          join(specdojoRoot, "node_modules", ".bin", "tsx"),
          join(specdojoRoot, "src", "specdojo.ts"),
          ...subArgs,
        ],
      ]);
      process.chdir(current.repo);
      return { current, syncRoot, worktreeBase };
    }

    function syncedTaskEvents(current: PipelineFixture): Array<{ path: string; type: string }> {
      clearProjectEnv();
      return readAllEventFiles(join(current.repo, "schedule"))
        .filter((item) => item.event.task_id === TASK)
        .map((item) => ({ path: item.path, type: item.event.type }));
    }

    function runArgs(command: "run" | "resume", worktreeBase: string): string[] {
      return [
        command,
        "--project",
        "test",
        "--task",
        TASK,
        ...(command === "run" ? ["--worktree"] : []),
        "--worktree-base",
        worktreeBase,
      ];
    }

    function expectEventsOnlyOnSyncBranch(current: PipelineFixture, syncRoot: string): void {
      const events = syncedTaskEvents(current);
      expect(events.length).toBeGreaterThan(0);
      for (const event of events) expect(event.path.startsWith(`${syncRoot}/`)).toBe(true);
      // exec ブランチの統合は、リポジトリの側へイベントを持ち込まない。
      expect(git(current.repo, "ls-files", "--", "execution/exec/events")).toBe("");
    }

    it("runs a task from claim through integration without checkpointing the synced claim", async () => {
      const { current, syncRoot, worktreeBase } = setupSyncRepository();

      await runExec(runArgs("run", worktreeBase));

      expect(process.exitCode ?? 0).toBe(0);
      expect(readInvocations(current.logPath).map((item) => item.role)).toEqual([
        "executor",
        "reporter",
      ]);
      expect(readFileSync(join(current.repo, "docs", "test", "doc.md"), "utf8")).toBe(
        "# local-gemma-executor / gemma3-12b\n",
      );
      expect(readResult(current, TASK)).toContain("status: complete");
      expect(
        git(current.repo, "log", "-1", "--pretty=%s", lastIntegrationCommit(current.repo)),
      ).toMatch(/^exec\(T-TEST-doc-010\): /);
      expect(
        syncedTaskEvents(current)
          .map((event) => event.type)
          .sort(),
      ).toEqual(["claim", "complete"]);
      expectEventsOnlyOnSyncBranch(current, syncRoot);
    });

    it("resumes a blocked task with exec resume --task and completes it", async () => {
      const { current, syncRoot, worktreeBase } = setupSyncRepository();
      setBehavior(current.behaviorPath, {
        "local-gemma-reporter": { role: "reporter", kind: "fail" },
      });

      await runExec(runArgs("run", worktreeBase));

      expect(process.exitCode).toBe(1);
      expect(
        syncedTaskEvents(current)
          .map((event) => event.type)
          .sort(),
      ).toEqual(["block", "claim"]);

      setBehavior(current.behaviorPath, {});
      await runExec(runArgs("resume", worktreeBase));

      expect(process.exitCode ?? 0).toBe(0);
      const invocations = readInvocations(current.logPath);
      expect(invocations.filter((item) => item.role === "executor")).toHaveLength(1);
      expect(invocations.filter((item) => item.role === "reporter")).toHaveLength(2);
      expect(readResult(current, TASK)).toContain("status: complete");
      expect(
        syncedTaskEvents(current)
          .map((event) => event.type)
          .sort(),
      ).toEqual(["block", "claim", "complete", "unblock"]);
      expectEventsOnlyOnSyncBranch(current, syncRoot);
    });
  },
);
