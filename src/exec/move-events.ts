import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";
import type { Command } from "commander";
import { gitOutput } from "../shared/git.js";
import { resolveExecEventsBranchTarget } from "../shared/register-branch.js";
import { specdojoRootDir } from "../shared/specdojo-config.js";
import { addProjectOptions, resolveProjectContext, resolveProjectId } from "./core.js";
import { classifyEventPath, eventRelativePath } from "./event-paths.js";
import { isExecEventV1, validateEventShape } from "./events.js";
import { readJson } from "./shared.js";

// 昔の置き場（`exec/events/<UTC>_<by>_<タスク ID>_<type>_<乱数>[-<連番>].json`）の event を、
// タスクのディレクトリ（`exec/events/<タスク ID>/<UTC>-<乱数>[-<連番>].json`）へ移す（PJR-G2CC）。
// 乱数と連番はそのまま引き継ぐので、4 桁の乱数の名前も移せる。読む側は両方の置き場を同じ規則で
// 並べるため、移す前後でタスクの状態と並び順は変わらない。中身は書き換えない。
// 移動は作業ツリーの rename で、stage は stageEventMoves が行う。commit は呼び出し側が行う。

export type EventMove = { from: string; to: string };
export type EventMovePlan = {
  moves: EventMove[];
  skipped: { path: string; reason: string }[];
  /** Events already in a task directory. */
  alreadyMoved: number;
};

const posix = (path: string) => path.split(sep).join("/");

function countFilesBelow(directory: string): number {
  return readdirSync(directory, { withFileTypes: true }).reduce(
    (count, entry) =>
      count +
      (entry.isDirectory()
        ? countFilesBelow(join(directory, entry.name))
        : entry.isFile() && entry.name.endsWith(".json")
          ? 1
          : 0),
    0,
  );
}

/** Plan the moves of the legacy events directly below `eventsDirectory`; nothing is written. */
export function planEventMoves(repoRoot: string, eventsDirectory: string): EventMovePlan {
  const root = resolve(repoRoot);
  const events = resolve(eventsDirectory);
  const repoRef = (path: string) => posix(relative(root, path));
  const plan: EventMovePlan = { moves: [], skipped: [], alreadyMoved: 0 };
  if (!existsSync(events)) return plan;
  const claimed = new Set<string>();
  const entries = readdirSync(events, { withFileTypes: true }).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
  );
  for (const entry of entries) {
    const path = join(events, entry.name);
    if (entry.isDirectory()) {
      plan.alreadyMoved += countFilesBelow(path);
      continue;
    }
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".json")) continue;
    let raw: unknown;
    try {
      raw = readJson(path);
    } catch (error) {
      plan.skipped.push({ path: repoRef(path), reason: `not valid JSON: ${String(error)}` });
      continue;
    }
    if (!isExecEventV1(raw, entry.name)) {
      plan.skipped.push({
        path: repoRef(path),
        reason: `invalid event: ${validateEventShape(raw, entry.name).join("; ")}`,
      });
      continue;
    }
    const classified = classifyEventPath(entry.name, raw);
    if (classified?.layout !== "legacy") {
      plan.skipped.push({
        path: repoRef(path),
        reason: "file name does not follow <UTC>_<by>_<task>_<type>_<rand>[-<n>].json",
      });
      continue;
    }
    const target = join(events, eventRelativePath(raw, classified.suffix));
    if (existsSync(target) || claimed.has(target)) {
      plan.skipped.push({ path: repoRef(path), reason: `destination exists: ${repoRef(target)}` });
      continue;
    }
    claimed.add(target);
    plan.moves.push({ from: repoRef(path), to: repoRef(target) });
  }
  return plan;
}

/** Rename the planned events into their task directories. */
export function applyEventMoves(repoRoot: string, plan: EventMovePlan): void {
  for (const move of plan.moves) {
    if (existsSync(join(repoRoot, move.to)))
      throw new Error(`Event destination already exists: ${move.to}`);
  }
  for (const move of plan.moves) {
    mkdirSync(dirname(join(repoRoot, move.to)), { recursive: true });
    renameSync(join(repoRoot, move.from), join(repoRoot, move.to));
  }
}

/**
 * Stage the moves: the removal of each tracked source and the addition of each destination.
 * Paths are passed through a NUL-separated pathspec file so thousands of events fit.
 */
export function stageEventMoves(repoRoot: string, plan: EventMovePlan): void {
  if (plan.moves.length === 0) return;
  const tracked = new Set(
    gitOutput(repoRoot, [
      "--literal-pathspecs",
      "ls-files",
      "-z",
      "--",
      ...new Set(plan.moves.map((move) => posix(dirname(move.from)))),
    ])
      .split("\0")
      .filter(Boolean),
  );
  const paths = [
    ...plan.moves.filter((move) => tracked.has(move.from)).map((move) => move.from),
    ...plan.moves.map((move) => move.to),
  ];
  const directory = mkdtempSync(join(tmpdir(), "specdojo-move-events-"));
  try {
    const pathspecFile = join(directory, "pathspec");
    writeFileSync(pathspecFile, `${paths.join("\0")}\0`, "utf8");
    gitOutput(repoRoot, [
      "--literal-pathspecs",
      "add",
      "-A",
      `--pathspec-from-file=${pathspecFile}`,
      "--pathspec-file-nul",
    ]);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

export function formatEventMoves(
  plan: EventMovePlan,
  dryRun: boolean,
  syncBranch?: string,
): string {
  const lines = [
    `${dryRun ? "[dry-run] " : ""}exec events: ${plan.moves.length} ${dryRun ? "to move" : "moved and staged"}, ${plan.skipped.length} skipped, ${plan.alreadyMoved} already in task directories`,
    ...(dryRun ? plan.moves.map((move) => `move: ${move.from} -> ${move.to}`) : []),
    ...plan.skipped.map((entry) => `skipped: ${entry.path} (${entry.reason})`),
  ];
  if (syncBranch && plan.moves.length > 0) {
    lines.push(
      `note: events are read from ${syncBranch}; commit and push the move on the integration branch, then take it in with \`specdojo register branch-refresh --sync exec-events\``,
    );
  }
  return `${lines.join("\n")}\n`;
}

function execEventsSyncBranch(projectId: string): string | undefined {
  try {
    return resolveExecEventsBranchTarget(projectId)?.branch;
  } catch {
    // The note is advisory; a sync setting that cannot resolve is reported by the sync commands.
    return undefined;
  }
}

export function registerMoveEventsCommand(exec: Command): void {
  const command = exec
    .command("move-events")
    .description(
      "Move legacy exec events (exec/events/<UTC>_<by>_<task>_<type>_<rand>.json) to exec/events/<task>/<UTC>-<rand>.json and stage the moves without committing",
    );
  addProjectOptions(command);
  command.option(
    "--dry-run",
    "Report the source and destination of each move without writing",
    false,
  );
  command.action((opts: { project?: string; dryRun?: boolean }) => {
    try {
      const { executionPath } = resolveProjectContext(opts);
      const root = specdojoRootDir();
      const projectId = resolveProjectId(opts);
      const syncBranch = projectId ? execEventsSyncBranch(projectId) : undefined;
      const plan = planEventMoves(root, join(executionPath, "exec", "events"));
      if (!opts.dryRun) {
        applyEventMoves(root, plan);
        stageEventMoves(root, plan);
      }
      process.stdout.write(formatEventMoves(plan, Boolean(opts.dryRun), syncBranch));
    } catch (error) {
      process.stderr.write(
        `blocked: ${error instanceof Error ? error.message : String(error)}; need=resolve the exec event move precondition; ref=${opts.project ?? "current project"}\n`,
      );
      process.exitCode = 1;
    }
  });
}
