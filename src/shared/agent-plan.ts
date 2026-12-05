/** Where `grade run` writes: the current working tree or a dedicated worktree (PJR-SG6X). */
export type GradeExecution = "in-place" | "worktree";

/** A grade worktree checked out on its own branch from the integration branch. */
export type GradeWorktree = { path: string; branch: string; created: boolean };

/**
 * Worktree preparation and integration for `grade run --worktree`, supplied by CLI wiring so
 * grading reuses the exec worktree parts without importing exec internals.
 */
export type GradeWorktreeRuntime = {
  prepare: (opts: { repoRoot: string; project: string; runId: string }) => Promise<GradeWorktree>;
  /**
   * Bring the worktree branch into the branch checked out at repoRoot as one commit. Throws
   * without changing repoRoot when the merge cannot complete (for example a conflict).
   */
  integrate: (opts: {
    repoRoot: string;
    project: string;
    worktree: GradeWorktree;
    message: string;
  }) => Promise<void>;
  /** Remove an integrated worktree and its branch. */
  remove: (opts: { repoRoot: string; worktree: GradeWorktree }) => void;
};

/** Agent execution is supplied by CLI wiring so grading does not depend on exec internals. */
export type GradeAgentRuntime = {
  resolveActor: (opts: { by?: string; project?: string; execDefaultsPath?: string }) => string;
  executePlan: (opts: {
    planPath: string;
    nickname: string;
    project?: string;
    execDefaultsPath?: string;
    quiet?: boolean;
  }) => Promise<{
    command: string;
    actor: string;
    execution?: {
      result: "success" | "rate_limit" | "failure";
      exitCode: number | null;
      stdout: string;
      stderr: string;
    };
  }>;
  /** `run.grade_execution` from exec-defaults; omitted keeps the in-place behavior. */
  resolveExecution?: (opts: { project: string; execDefaultsPath?: string }) => GradeExecution;
  worktree?: GradeWorktreeRuntime;
};
