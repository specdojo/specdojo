import { createHash } from "node:crypto";

/** Keeps a project-qualified worktree name within the Windows path allowance. */
export const SCHEDULE_TASK_ID_LIMIT = 28;

const digest = (value: string, length: number) =>
  createHash("sha256").update(value).digest("hex").slice(0, length);

export function compactTaskTrackPrefix(track: string): string {
  return `T-H${digest(track.toUpperCase(), 8)}-`;
}

/** Hash the entire legacy identity, including phase and iteration; never truncate it. */
export function shortenScheduleTaskId(track: string, legacyId: string): string {
  return legacyId.length <= SCHEDULE_TASK_ID_LIMIT
    ? legacyId
    : `${compactTaskTrackPrefix(track)}${digest(legacyId, 16)}`;
}

export function isCompactScheduleTaskId(id: string): boolean {
  return /^T-H[0-9a-f]{8}-[0-9a-f]{16}$/.test(id);
}

export function taskBelongsToTrack(id: string, track: string): boolean {
  return (
    id.startsWith(`T-${track.toUpperCase()}-`) ||
    (isCompactScheduleTaskId(id) && id.startsWith(compactTaskTrackPrefix(track)))
  );
}
