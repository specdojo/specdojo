// Resolution of `.specdojo/doc-index.json` locations to workspace paths, including the
// `<repo>:<path>[:<line>]` form written for repositories declared in `projects.<id>.repos`.
// Everything here is pure (no `vscode`, no file system) so it can be unit-tested outside the editor.

import { posix } from "path";

export const SHARED_CONFIG_FILE = ".specdojo/specdojo.config.json";
export const LOCAL_CONFIG_FILE = ".specdojo/specdojo.local.config.json";

/** Same pattern as the CLI's repository names (`REPO_NAME_PATTERN` in src/shared/repo-ref.ts). */
const REPO_NAME_PATTERN = /^[a-z0-9-]+$/;

/** One doc-index location split into its parts. `repo` is set only for `<repo>:<path>`. */
export interface IndexLocation {
  repo?: string;
  path: string;
  /** 1-based line for IDs collected from inside a YAML file. */
  line?: number;
}

/**
 * Split a doc-index location. A trailing `:<digits>` is the line; a remaining `<name>:` prefix
 * that looks like a repository name is the repository. Plain project paths never match because
 * they contain `/` or `.` before any `:`.
 */
export function parseIndexLocation(entry: string): IndexLocation {
  let rest = entry;
  let line: number | undefined;
  const lineMatch = /^(.+):(\d+)$/.exec(rest);
  if (lineMatch) {
    rest = lineMatch[1];
    line = parseInt(lineMatch[2], 10);
  }
  const separator = rest.indexOf(":");
  if (separator > 0 && REPO_NAME_PATTERN.test(rest.slice(0, separator))) {
    return { repo: rest.slice(0, separator), path: rest.slice(separator + 1), line };
  }
  return { path: rest, line };
}

/** A config file and its parsed JSON (`undefined` when the file is absent or unreadable). */
export interface RepoConfigSource {
  /** Label shown in messages, e.g. `.specdojo/specdojo.config.json`. */
  file: string;
  config: unknown;
}

export interface DeclaredRepo {
  name: string;
  /** Path from the main working tree root; `undefined` when no file gives a non-empty path. */
  path?: string;
  /** Files that declare this repository, in the order they were applied. */
  declaredIn: string[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function orderedProjectIds(config: Record<string, unknown>, projects: Record<string, unknown>) {
  const current = typeof config.current_project === "string" ? config.current_project : undefined;
  const ids = Object.keys(projects).sort();
  return current && ids.includes(current) ? [current, ...ids.filter((id) => id !== current)] : ids;
}

/**
 * Collect `projects.<id>.repos[]` from the shared config and then the local config. A later file
 * replaces the `path` of a repository already declared, as the CLI does. When several projects
 * declare the same name, the `current_project` (then the first project ID) wins.
 */
export function collectDeclaredRepos(
  sources: readonly RepoConfigSource[],
): Map<string, DeclaredRepo> {
  // Project order comes from the shared config, which is the only file with `current_project`.
  const sharedConfig = sources.find((source) => isRecord(source.config))?.config;
  const repos = new Map<string, DeclaredRepo & { project: string }>();
  for (const source of sources) {
    if (!isRecord(source.config) || !isRecord(source.config.projects)) continue;
    const projects = source.config.projects;
    const order = orderedProjectIds(isRecord(sharedConfig) ? sharedConfig : {}, projects);
    for (const projectId of order) {
      const project = projects[projectId];
      if (!isRecord(project) || !Array.isArray(project.repos)) continue;
      for (const entry of project.repos) {
        if (!isRecord(entry) || typeof entry.name !== "string" || entry.name === "") continue;
        const path =
          typeof entry.path === "string" && entry.path.trim() !== ""
            ? entry.path.trim()
            : undefined;
        const existing = repos.get(entry.name);
        if (existing && existing.project !== projectId) continue;
        const declaredIn = existing?.declaredIn ?? [];
        repos.set(entry.name, {
          name: entry.name,
          project: projectId,
          path: path ?? existing?.path,
          declaredIn: declaredIn.includes(source.file) ? declaredIn : [...declaredIn, source.file],
        });
      }
    }
  }
  return new Map([...repos].map(([name, { project: _project, ...repo }]) => [name, repo]));
}

/** Where the workspace folder sits relative to the checkouts that `repos[].path` refers to. */
export interface WorkspaceLayout {
  /**
   * POSIX path from the workspace folder to the main working tree root (`.` unless the workspace
   * is a linked worktree). `repos[].path` is resolved from here, as in the CLI.
   */
  repositoryRoot: string;
  /**
   * True for the `project/` worktree of a multi-repository exec task. Declared repositories are
   * then the sibling task worktrees `../<name>` instead of `repos[].path`.
   */
  multiRepoTaskWorktree: boolean;
}

export const DEFAULT_LAYOUT: WorkspaceLayout = {
  repositoryRoot: ".",
  multiRepoTaskWorktree: false,
};

export type ResolvedLocation =
  | {
      ok: true;
      /** Workspace-relative POSIX path, or an absolute path when `absolute` is true. */
      path: string;
      absolute: boolean;
      line?: number;
      repo?: string;
      /** Root of the declared repository in the same form as `path` (repository entries only). */
      repoRoot?: string;
    }
  | { ok: false; repo: string; message: string };

const CONFIG_FILES = `${SHARED_CONFIG_FILE} or ${LOCAL_CONFIG_FILE}`;

function isAbsolutePath(value: string): boolean {
  return value.startsWith("/") || /^[A-Za-z]:[\\/]/.test(value);
}

/**
 * Resolve one doc-index location. Entries without a repository prefix keep the previous
 * behaviour (a path joined to the workspace folder). A repository entry resolves through the
 * declared `repos[].path`; an undeclared repository, a repository without a path, or a path that
 * leaves the repository returns a message instead of a location.
 */
export function resolveIndexLocation(
  entry: string,
  repos: ReadonlyMap<string, DeclaredRepo>,
  layout: WorkspaceLayout = DEFAULT_LAYOUT,
): ResolvedLocation {
  const location = parseIndexLocation(entry);
  if (location.repo === undefined) {
    return { ok: true, path: location.path, absolute: false, line: location.line };
  }
  const name = location.repo;
  const repo = repos.get(name);
  if (!repo) {
    return {
      ok: false,
      repo: name,
      message:
        `SpecDojo: repository "${name}" in "${entry}" is not declared in repos[] of ${CONFIG_FILES}. ` +
        `Declare it in projects.<project-id>.repos.`,
    };
  }
  const relativePath = posix.normalize(location.path.replace(/\\/g, "/"));
  if (relativePath === ".." || relativePath.startsWith("../") || isAbsolutePath(relativePath)) {
    return {
      ok: false,
      repo: name,
      message: `SpecDojo: "${entry}" points outside repository "${name}".`,
    };
  }

  let root: string;
  let absolute = false;
  if (layout.multiRepoTaskWorktree) {
    root = posix.join("..", name);
  } else if (repo.path === undefined) {
    return {
      ok: false,
      repo: name,
      message:
        `SpecDojo: repository "${name}" in "${entry}" has no path ` +
        `(declared in ${repo.declaredIn.join(", ")}). Set repos[].path in ${LOCAL_CONFIG_FILE}.`,
    };
  } else if (isAbsolutePath(repo.path)) {
    root = posix.normalize(repo.path.replace(/\\/g, "/"));
    absolute = true;
  } else {
    root = posix.join(layout.repositoryRoot, repo.path.replace(/\\/g, "/"));
  }
  return {
    ok: true,
    path: posix.join(root, relativePath),
    absolute,
    line: location.line,
    repo: name,
    repoRoot: root,
  };
}

/** Message for a repository whose resolved root does not exist on this machine. */
export function missingRepoMessage(name: string, entry: string, root: string): string {
  return (
    `SpecDojo: repository "${name}" for "${entry}" is not available locally (resolved to ${root}). ` +
    `Clone it or fix repos[].path in ${CONFIG_FILES}.`
  );
}
