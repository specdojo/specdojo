// Reads the SpecDojo configs and the Git layout of the workspace folder for repo-path.ts.
// Mirrors the CLI (src/shared/local-config.ts, src/shared/specdojo-config.ts) without depending on it.

import * as fs from "fs";
import * as path from "path";
import {
  collectDeclaredRepos,
  LOCAL_CONFIG_FILE,
  SHARED_CONFIG_FILE,
  type DeclaredRepo,
  type RepoConfigSource,
  type WorkspaceLayout,
} from "./repo-path";

const PROJECT_REPO_WORKTREE_DIRNAME = "project";

function readJson(file: string): unknown {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as unknown;
  } catch {
    return undefined;
  }
}

/** The `gitdir:` of a linked worktree, or `undefined` for a main working tree. */
function linkedGitDir(root: string): string | undefined {
  const dotGit = path.join(root, ".git");
  try {
    if (fs.statSync(dotGit).isDirectory()) return undefined;
    const line = fs
      .readFileSync(dotGit, "utf8")
      .split(/\r?\n/)
      .find((candidate) => candidate.startsWith("gitdir:"));
    return line ? path.resolve(root, line.slice("gitdir:".length).trim()) : undefined;
  } catch {
    return undefined;
  }
}

function mainWorkingTreeRoot(root: string, gitDir: string | undefined): string {
  if (!gitDir) return root;
  const marker = "/.git/worktrees/";
  const slashPath = gitDir.replace(/\\/g, "/");
  const index = slashPath.lastIndexOf(marker);
  return index >= 0 ? path.resolve(slashPath.slice(0, index)) : root;
}

function isMultiRepoTaskWorktree(root: string, gitDir: string | undefined): boolean {
  if (!gitDir || path.basename(root) !== PROJECT_REPO_WORKTREE_DIRNAME) return false;
  try {
    const head = fs.readFileSync(path.join(gitDir, "HEAD"), "utf8").trim();
    return head === `ref: refs/heads/exec/${path.basename(path.dirname(root))}`;
  } catch {
    return false;
  }
}

export interface RepoConfig {
  repos: Map<string, DeclaredRepo>;
  layout: WorkspaceLayout;
}

/**
 * Declared repositories and the layout of `workspaceRoot`. In a linked worktree the local config
 * of the main working tree applies first and the worktree's own local config on top of it.
 */
export function loadRepoConfig(workspaceRoot: string): RepoConfig {
  const gitDir = linkedGitDir(workspaceRoot);
  const mainRoot = mainWorkingTreeRoot(workspaceRoot, gitDir);
  const localFiles = [path.join(mainRoot, LOCAL_CONFIG_FILE)];
  if (mainRoot !== workspaceRoot) localFiles.push(path.join(workspaceRoot, LOCAL_CONFIG_FILE));

  const sources: RepoConfigSource[] = [
    { file: SHARED_CONFIG_FILE, config: readJson(path.join(workspaceRoot, SHARED_CONFIG_FILE)) },
    ...localFiles.map((file) => ({ file: LOCAL_CONFIG_FILE, config: readJson(file) })),
  ];
  const repositoryRoot = path.relative(workspaceRoot, mainRoot).replace(/\\/g, "/") || ".";
  return {
    repos: collectDeclaredRepos(sources),
    layout: {
      repositoryRoot,
      multiRepoTaskWorktree: isMultiRepoTaskWorktree(workspaceRoot, gitDir),
    },
  };
}
