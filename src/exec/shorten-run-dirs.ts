import { existsSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";
import type { Command } from "commander";
import { RUN_ORIGINS, runDirectoryName, runRecordsDirectory } from "../shared/run-records.js";
import { isInSyncScope, resolveSyncBranchTargets } from "../shared/register-branch.js";
import { specdojoRootDir } from "../shared/specdojo-config.js";
import { addProjectOptions, resolveProjectContext, resolveProjectId } from "./core.js";
import { qualifyTaskId } from "./shared.js";
import { listRegisteredWorktrees, worktreeNameFromTaskId } from "./worktree.js";
import { auditRecordPathBudget, RUN_RECORD_PATH_BUDGET } from "./record-path-budget.js";
export { RUN_RECORD_PATH_BUDGET } from "./record-path-budget.js";

// 既存の run ディレクトリを、項目 ID を繰り返さない名前へ移す（PJR-ZXC8）。
// `runs/<出どころ>/<項目 ID>/<項目 ID>-<UTC>-<rand>/` → `runs/<出どころ>/<項目 ID>/<UTC>-<rand>/`。
// 移動は作業ツリーの rename で、Git の index は変えない。stage と commit は呼び出し側が行う。
// rename なので、git の管理外のファイル（.gitignore で除いたログなど）も run と一緒に移る。
// 専用ブランチ（sync・register_sync）を有効にした project では、専用ブランチの範囲のファイル
// （exec のイベント）を書き換えない。イベントは追記だけの記録で統合先では commit できないため、
// 古い置き場を指す参照は読む側（resolveRunRecordRef）で新しい置き場へ読み替える。

const REFERENCE_EXTENSIONS = new Set([".json", ".jsonl", ".md", ".yaml", ".yml"]);
const RUN_REFERENCE =
  /runs\/(register|schedule|job)\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)(?![A-Za-z0-9._-])/g;

export type RunDirectoryMove = { from: string; to: string };
export type LongestPath = { length: number; path: string };
export type RunDirectoryShortening = {
  moves: RunDirectoryMove[];
  updates: { path: string; content: string }[];
  skipped: { path: string; reason: string }[];
  /** Run directories without files (stopped runs); they are left in place. */
  emptyRuns: string[];
  /** Files on a sync branch that reference a moved run; left unchanged and read through. */
  keptReferences: string[];
  files: number;
  longestBefore: LongestPath;
  longestAfter: LongestPath;
  overBudgetBefore: number;
  overBudgetAfter: number;
  recordPathBudget: ReturnType<typeof auditRecordPathBudget>;
};

const posix = (path: string) => path.split(sep).join("/");

function filesBelow(path: string): string[] {
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const child = join(path, entry.name);
      return entry.isDirectory() ? filesBelow(child) : entry.isFile() ? [child] : [];
    });
}

function directoriesBelow(path: string): string[] {
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
}

function longest(paths: readonly string[]): LongestPath {
  return paths.reduce<LongestPath>(
    (best, path) => (path.length > best.length ? { length: path.length, path } : best),
    { length: 0, path: "" },
  );
}

function retainedItems(repoRoot: string, projectId: string | undefined): (item: string) => boolean {
  let branches: string[] = [];
  try {
    branches = listRegisteredWorktrees(repoRoot)
      .filter((worktree) => worktree.branch?.startsWith("exec/") && existsSync(worktree.path))
      .map((worktree) => worktree.branch!.slice("exec/".length));
  } catch {
    // Outside a Git repository there is no retained exec worktree to protect.
    branches = [];
  }
  return (item) => {
    const names = [worktreeNameFromTaskId(item)];
    if (projectId) names.push(worktreeNameFromTaskId(qualifyTaskId(projectId, item)));
    return branches.some((branch) => names.includes(branch));
  };
}

export type RunDirectoryShorteningOptions = {
  /** Repo-relative paths that must not be rewritten (files owned by a sync branch). */
  keepReferences?: (path: string) => boolean;
};

/** Plan the moves and reference updates; nothing is written. */
export function planRunDirectoryShortening(
  repoRoot: string,
  executionPath: string,
  projectId?: string,
  options: RunDirectoryShorteningOptions = {},
): RunDirectoryShortening {
  const root = resolve(repoRoot);
  const execution = resolve(executionPath);
  const runs = runRecordsDirectory(execution);
  const repoRef = (path: string) => posix(relative(root, path));
  const isRetained = retainedItems(root, projectId);
  const moves: RunDirectoryMove[] = [];
  const skipped: RunDirectoryShortening["skipped"] = [];
  const emptyRuns: string[] = [];
  const renamed = new Map<string, string>();

  for (const origin of RUN_ORIGINS) {
    for (const item of directoriesBelow(join(runs, origin))) {
      const itemDirectory = join(runs, origin, item);
      const names = directoriesBelow(itemDirectory);
      const retained = isRetained(item);
      for (const name of names) {
        let target: string;
        try {
          target = runDirectoryName(item, name);
        } catch {
          continue;
        }
        if (target === name) continue;
        const from = join(itemDirectory, name);
        if (filesBelow(from).length === 0) {
          emptyRuns.push(repoRef(from));
        } else if (retained) {
          skipped.push({ path: repoRef(from), reason: "retained exec worktree" });
        } else if (
          names.includes(target) ||
          moves.some((move) => move.to === repoRef(join(itemDirectory, target)))
        ) {
          skipped.push({ path: repoRef(from), reason: `destination exists: ${target}` });
        } else {
          moves.push({ from: repoRef(from), to: repoRef(join(itemDirectory, target)) });
          renamed.set(`${origin}/${item}/${name}`, target);
        }
      }
    }
  }

  // Path fields and prose in structured records point at run directories. Rewrite only the
  // exact `runs/<origin>/<item>/<run>` segment; log bodies stay as they were captured.
  const updates: RunDirectoryShortening["updates"] = [];
  const keptReferences: string[] = [];
  if (renamed.size > 0) {
    for (const path of filesBelow(execution)) {
      if (!REFERENCE_EXTENSIONS.has(extname(path))) continue;
      const original = readFileSync(path, "utf8");
      const content = original.replace(
        RUN_REFERENCE,
        (match, origin: string, item: string, run: string) => {
          const target = renamed.get(`${origin}/${item}/${run}`);
          return target ? `runs/${origin}/${item}/${target}` : match;
        },
      );
      if (content === original) continue;
      if (options.keepReferences?.(repoRef(path))) keptReferences.push(repoRef(path));
      else updates.push({ path: repoRef(path), content });
    }
  }

  const before = filesBelow(runs).map(repoRef);
  const prefixes = moves.map((move) => ({ from: `${move.from}/`, to: `${move.to}/` }));
  const after = before.map((path) => {
    const prefix = prefixes.find((candidate) => path.startsWith(candidate.from));
    return prefix ? `${prefix.to}${path.slice(prefix.from.length)}` : path;
  });
  return {
    moves,
    updates,
    skipped,
    emptyRuns,
    keptReferences,
    files: before.length,
    longestBefore: longest(before),
    longestAfter: longest(after),
    overBudgetBefore: before.filter((path) => path.length > RUN_RECORD_PATH_BUDGET).length,
    overBudgetAfter: after.filter((path) => path.length > RUN_RECORD_PATH_BUDGET).length,
    recordPathBudget: auditRecordPathBudget(root, execution),
  };
}

/** Write the reference updates, then rename the run directories. */
export function applyRunDirectoryShortening(repoRoot: string, plan: RunDirectoryShortening): void {
  for (const move of plan.moves) {
    if (existsSync(join(repoRoot, move.to)))
      throw new Error(`Run directory destination already exists: ${move.to}`);
  }
  for (const update of plan.updates)
    writeFileSync(join(repoRoot, update.path), update.content, "utf8");
  for (const move of plan.moves) renameSync(join(repoRoot, move.from), join(repoRoot, move.to));
}

export function formatRunDirectoryShortening(
  plan: RunDirectoryShortening,
  dryRun: boolean,
): string {
  const lines = [
    `${dryRun ? "[dry-run] " : ""}run directories: ${plan.moves.length} moved, ${plan.skipped.length} skipped; reference files updated: ${plan.updates.length}`,
    `files under runs/: ${plan.files}; over ${RUN_RECORD_PATH_BUDGET} characters: ${plan.overBudgetBefore} -> ${plan.overBudgetAfter}`,
    `runs/ and exec/events/ path budget (before moves): ${plan.recordPathBudget.files} files; ${plan.recordPathBudget.over.length} errors; ${plan.recordPathBudget.historicalOver.length} historical over-budget files excluded`,
    `empty run directories left in place: ${plan.emptyRuns.length}`,
    `sync branch files left unchanged (legacy references are read through): ${plan.keptReferences.length}`,
    `longest path: ${plan.longestBefore.length} -> ${plan.longestAfter.length} characters`,
    `  ${plan.longestAfter.path}`,
    ...plan.skipped.map((entry) => `skipped: ${entry.path} (${entry.reason})`),
  ];
  return `${lines.join("\n")}\n`;
}

export function registerShortenRunDirsCommand(exec: Command): void {
  const command = exec
    .command("shorten-run-dirs")
    .description(
      "Rename run directories that repeat the item ID to runs/<origin>/<item>/<UTC>-<rand>/ and update path references",
    );
  addProjectOptions(command);
  command.option("--dry-run", "Report the moves and path lengths without writing", false);
  command.action((opts: { project?: string; dryRun?: boolean }) => {
    try {
      const { executionPath } = resolveProjectContext(opts);
      const root = specdojoRootDir();
      const projectId = resolveProjectId(opts);
      const targets = projectId ? resolveSyncBranchTargets(projectId) : [];
      const plan = planRunDirectoryShortening(root, executionPath, projectId, {
        keepReferences: (path) => isInSyncScope(targets, path),
      });
      if (!opts.dryRun) applyRunDirectoryShortening(root, plan);
      process.stdout.write(formatRunDirectoryShortening(plan, Boolean(opts.dryRun)));
    } catch (error) {
      process.stderr.write(
        `blocked: ${error instanceof Error ? error.message : String(error)}; need=resolve the run directory precondition; ref=${opts.project ?? "current project"}\n`,
      );
      process.exitCode = 1;
    }
  });
}
