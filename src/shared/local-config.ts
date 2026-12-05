import { existsSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, isAbsolute, join, resolve } from "node:path";
import { resolveReferences } from "./reference-directories.js";
import type {
  ConfigLoadResult,
  SpecDojoConfig,
  SpecDojoExternalProjectConfig,
  SpecDojoRepoConfig,
  SpecDojoReferenceConfig,
} from "./specdojo-config.js";

/**
 * Untracked per-machine overrides of `.specdojo/specdojo.config.json` (PJR-NC9R). Only the keys
 * allowed below are accepted; the shared config stays the single source for everything else.
 */
export const LOCAL_CONFIG_RELATIVE_PATH = ".specdojo/specdojo.local.config.json";

/** Absolute path of the main working tree's local config, passed to processes in worktrees. */
export const LOCAL_CONFIG_ENV = "SPECDOJO_LOCAL_CONFIG";

/** Keys a local entry may set on a repository already declared in the shared config. */
const OVERRIDE_REPO_KEYS: readonly string[] = ["name", "path"];

/**
 * Local `external_projects[<alias>]` accepts only `path`. The shared alias stays as `project_id`
 * (cross-repository target id); overriding only the local path keeps the same project binding
 * while letting the caller point at a per-machine checkout.
 */
const EXTERNAL_PROJECT_OVERRIDE_KEYS: readonly string[] = ["path"];

export type LocalConfigOverride =
  | { project: string; repo: string; kind: "path"; path: string; shared_path: string }
  | { project: string; repo: string; kind: "added"; path: string }
  | { external: string; kind: "external-path"; path: string; shared_path: string }
  | { external: string; kind: "external-added"; path: string }
  | { reference: string; kind: "reference-path"; path: string; shared_path: string }
  | { reference: string; kind: "reference-added"; path: string };

export type LocalConfigApplication = {
  config: SpecDojoConfig;
  overrides: LocalConfigOverride[];
  /** Absolute directory for the sync branches' dedicated worktrees (PJR-P05C), when set. */
  syncWorktreeRoot?: string;
};

/**
 * Local-only key that moves the dedicated worktrees of the sync branches (PJR-P05C). It is a
 * property of one machine's file systems, so the shared config does not accept it.
 */
export const SYNC_WORKTREE_ROOT_KEY = "sync_worktree_root";

const LOCAL_TOP_LEVEL_KEYS: readonly string[] = [
  "version",
  "projects",
  "external_projects",
  "references",
  SYNC_WORKTREE_ROOT_KEY,
];

function readTextFileOrNull(path: string): string | null {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** True when `rootDir` is a linked worktree (its `.git` is a file, not a directory). */
function isLinkedWorktree(rootDir: string): boolean {
  const dotGit = join(resolve(rootDir), ".git");
  return existsSync(dotGit) && !statSync(dotGit).isDirectory();
}

/**
 * Root of the main working tree. A linked worktree resolves to the checkout that owns its
 * `.git/worktrees/<name>` directory; any other directory resolves to itself.
 */
export function repositoryIdentityRoot(rootDir: string): string {
  const root = resolve(rootDir);
  if (!isLinkedWorktree(root)) return root;
  const gitdirLine = readTextFileOrNull(join(root, ".git"))
    ?.split(/\r?\n/)
    .find((line) => line.startsWith("gitdir:"));
  if (!gitdirLine) return root;
  const gitdir = resolve(root, gitdirLine.slice("gitdir:".length).trim()).replaceAll("\\", "/");
  const marker = "/.git/worktrees/";
  const markerIndex = gitdir.lastIndexOf(marker);
  return markerIndex >= 0 ? gitdir.slice(0, markerIndex) : root;
}

/**
 * Local config path for `rootDir`. The main working tree reads its own file. A linked worktree
 * never trusts a file of the same name inside itself: it uses the path the parent passed in
 * `SPECDOJO_LOCAL_CONFIG`, or else the main working tree's file. The variable is ignored outside
 * linked worktrees so that it cannot leak into another repository's main checkout.
 */
export function resolveLocalConfigPath(
  rootDir: string,
  env: NodeJS.ProcessEnv = process.env,
): string {
  const root = resolve(rootDir);
  if (!isLinkedWorktree(root)) return join(root, LOCAL_CONFIG_RELATIVE_PATH);
  const fromEnv = env[LOCAL_CONFIG_ENV]?.trim();
  if (fromEnv) {
    if (!isAbsolute(fromEnv) || basename(fromEnv) !== basename(LOCAL_CONFIG_RELATIVE_PATH)) {
      throw new Error(
        `Invalid ${LOCAL_CONFIG_ENV}="${fromEnv}": expected an absolute path to ` +
          basename(LOCAL_CONFIG_RELATIVE_PATH),
      );
    }
    return fromEnv;
  }
  return join(repositoryIdentityRoot(root), LOCAL_CONFIG_RELATIVE_PATH);
}

/** Environment that hands the local config of `rootDir` to a child process in a worktree. */
export function localConfigEnvironment(
  rootDir: string,
  env: NodeJS.ProcessEnv = process.env,
): Record<string, string> {
  const path = resolveLocalConfigPath(rootDir, env);
  return existsSync(path) ? { [LOCAL_CONFIG_ENV]: path } : {};
}

function validateRepoEntry(
  entry: unknown,
  at: string,
  sharedRepo: SpecDojoRepoConfig | undefined,
  addedRepoKeys: ReadonlySet<string>,
): string[] {
  if (!isRecord(entry)) return [`${at} must be an object with name and path`];
  const errors: string[] = [];
  const allowed = sharedRepo ? OVERRIDE_REPO_KEYS : [...addedRepoKeys];
  for (const key of Object.keys(entry).sort()) {
    if (!allowed.includes(key)) {
      errors.push(
        sharedRepo
          ? `${at}: key "${key}" cannot override shared repository "${sharedRepo.name}" ` +
              `(allowed: ${OVERRIDE_REPO_KEYS.join(", ")})`
          : `${at}: unknown key "${key}"`,
      );
    }
  }
  if (typeof entry.path !== "string" || entry.path.trim().length === 0) {
    errors.push(`${at}.path must be a non-empty string`);
  }
  return errors;
}

/**
 * Apply a parsed local config to the shared config. Shared `repos[]` entries keep their order and
 * get the local `path` when a local entry has the same `name`; other local entries are appended
 * as local repositories. Every disallowed key or type error is reported with `localPath`.
 * Semantic checks (name pattern, path existence, ...) are left to the shared validator, which
 * runs on the merged result.
 *
 * `external_projects` may be overridden locally: an alias declared in the shared config has only
 * its `path` replaced, and an alias absent from the shared config is appended as a new external
 * project after the merge. The shared validator then checks the path, aliases, and `project_id`
 * on the merged value.
 * `references` likewise replaces paths by alias or appends local-only reference directories.
 */
export function applyLocalConfig(
  shared: SpecDojoConfig,
  local: unknown,
  localPath: string,
  addedRepoKeys: ReadonlySet<string>,
): LocalConfigApplication {
  const errors: string[] = [];
  const overrides: LocalConfigOverride[] = [];
  const projects = { ...shared.projects };
  const fail = (): never => {
    throw new Error(
      `Invalid ${LOCAL_CONFIG_RELATIVE_PATH} (${localPath}):\n` +
        errors.map((message) => `  - ${message}`).join("\n"),
    );
  };

  if (!isRecord(local)) {
    errors.push("expected { version: 1, projects: { ... } }");
    return fail();
  }
  for (const key of Object.keys(local).sort()) {
    if (!LOCAL_TOP_LEVEL_KEYS.includes(key)) {
      errors.push(`unknown key "${key}" (allowed: ${LOCAL_TOP_LEVEL_KEYS.join(", ")})`);
    }
  }
  if (local.version !== 1) errors.push("version must be 1");
  const syncWorktreeRoot = local[SYNC_WORKTREE_ROOT_KEY];
  if (
    syncWorktreeRoot !== undefined &&
    (typeof syncWorktreeRoot !== "string" || !isAbsolute(syncWorktreeRoot.trim()))
  ) {
    errors.push(`${SYNC_WORKTREE_ROOT_KEY} must be an absolute directory path`);
  }
  const localProjects = local.projects ?? {};
  if (!isRecord(localProjects)) errors.push("projects must be an object");

  for (const [projectId, value] of Object.entries(isRecord(localProjects) ? localProjects : {})) {
    const at = `projects.${projectId}`;
    const sharedProject = shared.projects[projectId];
    if (!sharedProject) {
      errors.push(`${at}: project is not declared in .specdojo/specdojo.config.json`);
      continue;
    }
    if (!isRecord(value)) {
      errors.push(`${at} must be an object`);
      continue;
    }
    for (const key of Object.keys(value).sort()) {
      if (key !== "repos") errors.push(`${at}: key "${key}" cannot be overridden (allowed: repos)`);
    }
    if (value.repos === undefined) continue;
    if (!Array.isArray(value.repos)) {
      errors.push(`${at}.repos must be an array`);
      continue;
    }

    const sharedRepos = sharedProject.repos ?? [];
    const merged = sharedRepos.map((repo) => ({ ...repo }));
    const seen = new Set<string>();
    value.repos.forEach((entry: unknown, index) => {
      const entryAt = `${at}.repos[${index}]`;
      const name = isRecord(entry) ? entry.name : undefined;
      if (typeof name !== "string" || name.trim().length === 0) {
        errors.push(`${entryAt}.name must be a non-empty string`);
        return;
      }
      if (seen.has(name)) {
        errors.push(`${entryAt}.name "${name}" is declared more than once`);
        return;
      }
      seen.add(name);
      const sharedRepo = sharedRepos.find((repo) => repo.name === name);
      const entryErrors = validateRepoEntry(entry, entryAt, sharedRepo, addedRepoKeys);
      errors.push(...entryErrors);
      if (entryErrors.length > 0 || !isRecord(entry)) return;
      const path = String(entry.path);
      if (sharedRepo) {
        const target = merged.find((repo) => repo.name === name);
        if (target) target.path = path;
        overrides.push({
          project: projectId,
          repo: name,
          kind: "path",
          path,
          shared_path: sharedRepo.path,
        });
      } else {
        // validateRepoEntry checked the keys; the shared validator checks values after the merge.
        merged.push({ ...(entry as SpecDojoRepoConfig) });
        overrides.push({ project: projectId, repo: name, kind: "added", path });
      }
    });
    projects[projectId] = { ...sharedProject, repos: merged };
  }

  const localExternalProjects = local.external_projects;
  // Build the merged external_projects object fresh: start from the shared entry, then
  // apply each local entry by replacing `path` for existing aliases or appending new ones.
  const mergedExternalProjects: Record<string, SpecDojoExternalProjectConfig> = {};
  const sharedExternal = shared.external_projects;
  if (sharedExternal) {
    for (const [alias, entry] of Object.entries(sharedExternal)) {
      mergedExternalProjects[alias] = { ...entry };
    }
  }
  let localExternalApplied = false;
  if (localExternalProjects !== undefined) {
    if (!isRecord(localExternalProjects)) {
      errors.push("external_projects must be an object");
    } else {
      for (const [alias, entry] of Object.entries(localExternalProjects)) {
        const at = `external_projects.${alias}`;
        if (!isRecord(entry)) {
          errors.push(`${at} must be an object with path`);
          continue;
        }
        localExternalApplied = true;
        const isSharedAlias = mergedExternalProjects[alias] !== undefined;
        for (const key of Object.keys(entry).sort()) {
          // A local-only alias is a full definition; only overriding a shared alias is path-only.
          if (isSharedAlias && !EXTERNAL_PROJECT_OVERRIDE_KEYS.includes(key)) {
            errors.push(
              `${at}: key "${key}" cannot override external project "${alias}" ` +
                `(allowed: ${EXTERNAL_PROJECT_OVERRIDE_KEYS.join(", ")})`,
            );
          }
        }
        const path = entry.path;
        if (typeof path !== "string" || path.trim().length === 0) {
          errors.push(`${at}.path must be a non-empty string`);
          continue;
        }
        const sharedEntry = mergedExternalProjects[alias];
        if (sharedEntry) {
          const sharedPath = sharedEntry.path;
          sharedEntry.path = path;
          overrides.push({
            external: alias,
            kind: "external-path",
            path,
            shared_path: sharedPath,
          });
        } else {
          // Local-only alias. The shared validator (validateExternalProjects) checks the merged
          // value: alias pattern, collision with a local project id, and path shape relative
          // to `rootDir`. Missing directories are warned about after the merge.
          mergedExternalProjects[alias] = { ...(entry as SpecDojoExternalProjectConfig) };
          overrides.push({ external: alias, kind: "external-added", path });
        }
      }
    }
  }

  const references = { ...shared.references };
  if (local.references !== undefined) {
    if (!isRecord(local.references)) {
      errors.push("references must be an object");
    } else {
      for (const [alias, entry] of Object.entries(local.references)) {
        const at = `references.${alias}`;
        if (!isRecord(entry)) {
          errors.push(`${at} must be an object with path`);
          continue;
        }
        for (const key of Object.keys(entry).sort()) {
          if (key !== "path") errors.push(`${at}: unknown key "${key}"`);
        }
        if (typeof entry.path !== "string" || !entry.path.trim()) {
          errors.push(`${at}.path must be a non-empty string`);
          continue;
        }
        const existing = Object.hasOwn(references, alias) ? references[alias] : undefined;
        overrides.push(
          existing
            ? {
                reference: alias,
                kind: "reference-path",
                path: entry.path,
                shared_path: existing.path,
              }
            : { reference: alias, kind: "reference-added", path: entry.path },
        );
        references[alias] = { ...existing, ...entry } as SpecDojoReferenceConfig;
      }
    }
  }

  if (errors.length > 0) return fail();

  const config: SpecDojoConfig = localExternalApplied
    ? { ...shared, projects, external_projects: mergedExternalProjects }
    : { ...shared, projects };
  if (local.references !== undefined) config.references = references;
  return typeof syncWorktreeRoot === "string"
    ? { config, overrides, syncWorktreeRoot: resolve(syncWorktreeRoot.trim()) }
    : { config, overrides };
}

/** Read the local config for `rootDir`, or null when the file does not exist. */
export function readLocalConfig(
  rootDir: string,
  env: NodeJS.ProcessEnv = process.env,
): { path: string; value: unknown } | null {
  const path = resolveLocalConfigPath(rootDir, env);
  if (!existsSync(path)) {
    if (env[LOCAL_CONFIG_ENV]?.trim() && isLinkedWorktree(rootDir)) {
      throw new Error(`${LOCAL_CONFIG_ENV} points to a missing file: ${path}`);
    }
    return null;
  }
  const raw = readFileSync(path, "utf8");
  try {
    return { path, value: JSON.parse(raw) as unknown };
  } catch (error) {
    throw new Error(
      `Invalid ${LOCAL_CONFIG_RELATIVE_PATH} (${path}): ${error instanceof Error ? error.message : String(error)}`,
      { cause: error },
    );
  }
}

/** One line per local override, for `config show` and `where exec`. */
export function formatLocalOverride(override: LocalConfigOverride): string {
  switch (override.kind) {
    case "path":
      return (
        `projects.${override.project}.repos[${override.repo}].path = ${override.path} ` +
        `(local; shared: ${override.shared_path})`
      );
    case "added":
      return `projects.${override.project}.repos[${override.repo}] = ${override.path} (local; added)`;
    case "external-path":
      return (
        `external_projects.${override.external}.path = ${override.path} ` +
        `(local; shared: ${override.shared_path})`
      );
    case "external-added":
      return `external_projects.${override.external} = ${override.path} (local; added)`;
    case "reference-path":
      return `references.${override.reference}.path = ${override.path} (local; shared: ${override.shared_path})`;
    case "reference-added":
      return `references.${override.reference} = ${override.path} (local; added)`;
  }
}

/** Lines describing the local config and its overrides, for `config show` and `where`. */
export function formatLocalConfigLines(result: ConfigLoadResult, projectId?: string): string[] {
  if (!result.localConfigPath) return ["local-config: none"];
  const localOverrides = result.localOverrides ?? [];
  // External-project and reference overrides are repository-wide, so they always show
  // up together with the project's repos.
  const overrides =
    projectId === undefined
      ? localOverrides
      : localOverrides.filter((override) =>
          "project" in override
            ? override.project === projectId
            : // Repository-wide entries are not project-scoped, always include them
              true,
        );
  return [
    `local-config: ${result.localConfigPath}`,
    ...overrides.map((override) => `local-override: ${formatLocalOverride(override)}`),
    ...(result.syncWorktreeRoot
      ? [`local-override: ${SYNC_WORKTREE_ROOT_KEY} = ${result.syncWorktreeRoot} (local)`]
      : []),
  ];
}

/** `config show` output: config files, repositories, and resolved read-only references. */
export function formatConfigShow(result: ConfigLoadResult, projectId?: string): string {
  if (!result.config) return `No config found: ${result.configPath}\n`;
  const config = result.config;
  if (projectId !== undefined && !config.projects[projectId]) {
    throw new Error(`Unknown project: ${projectId} (${result.configPath})`);
  }
  const lines = [`config: ${result.configPath}`, ...formatLocalConfigLines(result, projectId)];
  const projectIds = projectId === undefined ? Object.keys(config.projects).sort() : [projectId];
  for (const id of projectIds) {
    lines.push(`project: ${id}`);
    const repos = config.projects[id].repos ?? [];
    if (repos.length === 0) lines.push("  repos: none");
    for (const repo of repos) {
      const override = result.localOverrides?.find(
        (candidate): candidate is Extract<LocalConfigOverride, { kind: "path" | "added" }> =>
          "project" in candidate &&
          "repo" in candidate &&
          candidate.project === id &&
          candidate.repo === repo.name,
      );
      const source = !override
        ? "shared"
        : override.kind === "added"
          ? "local; added"
          : `local; shared: ${override.shared_path}`;
      lines.push(`  repo ${repo.name}: ${repo.path} (${source})`);
    }
  }
  const externalProjects = config.external_projects;
  if (externalProjects) {
    lines.push("external_projects");
    for (const alias of Object.keys(externalProjects).sort()) {
      const entry = externalProjects[alias]!;
      const override = result.localOverrides?.find(
        (candidate): candidate is Extract<LocalConfigOverride, { kind: "external-path" }> =>
          "external" in candidate &&
          candidate.kind === "external-path" &&
          candidate.external === alias,
      );
      const externalAdded = result.localOverrides?.find(
        (candidate): candidate is Extract<LocalConfigOverride, { kind: "external-added" }> =>
          "external" in candidate &&
          candidate.kind === "external-added" &&
          candidate.external === alias,
      );
      const source = override
        ? `local; shared: ${override.shared_path}`
        : externalAdded
          ? "local; added"
          : "shared";
      lines.push(`  external ${alias}: ${entry.path} (${source})`);
    }
  }
  for (const entry of resolveReferences(dirname(dirname(result.configPath)), config)) {
    const override = result.localOverrides?.find(
      (candidate) => "reference" in candidate && candidate.reference === entry.alias,
    );
    const source =
      override?.kind === "reference-path"
        ? `local; shared: ${override.shared_path}`
        : override
          ? "local; added"
          : "shared";
    lines.push(`reference ${entry.alias}: ${entry.path} -> ${entry.root} (read-only; ${source})`);
  }
  return `${lines.join("\n")}\n`;
}
