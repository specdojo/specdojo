import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildScheduleTrack } from "../../../src/schedule/build.js";
import { buildTaskView } from "../../../src/exec/task-view.js";
import { buildPhaseModeIndex, resolveApproach } from "../../../src/exec/strategy.js";
import { extractLocalId, extractPhaseSuffix } from "../../../src/schedule/phase-sets.js";
import { buildScheduleIndex } from "../../../src/shared/schedule-index.js";
import { shortenScheduleTaskId, taskBelongsToTrack } from "../../../src/shared/schedule-task-id.js";
import { dump } from "../../../src/shared/yaml.js";

const track = "kata-wave-6-project";
const localId = "prj-success-criteria-and-acceptance-criteria-sample";
const legacy = `T-${track.toUpperCase()}-${localId}-090`;

describe("compact schedule task IDs", () => {
  it("preserves short IDs and hashes the full identity deterministically at the boundary", () => {
    const boundary = `T-A-${"x".repeat(20)}-090`;
    expect(boundary).toHaveLength(28);
    expect(shortenScheduleTaskId("a", boundary)).toBe(boundary);
    expect(shortenScheduleTaskId("a", `${boundary}x`)).toMatch(/^T-H[0-9a-f]{8}-[0-9a-f]{16}$/);
    const id = shortenScheduleTaskId(track, legacy);
    expect(id).toHaveLength(28);
    expect(shortenScheduleTaskId(track, legacy)).toBe(id);
    for (const other of [
      legacy.replace("090", "080"),
      `${legacy}-C01-I02`,
      `${legacy}-C02-I02`,
      `${legacy}x`,
    ]) {
      expect(shortenScheduleTaskId(track, other)).not.toBe(id);
    }
    expect(taskBelongsToTrack(id, track)).toBe(true);
    expect(taskBelongsToTrack(legacy, track)).toBe(true);
    expect(taskBelongsToTrack(id, "other")).toBe(false);
    expect(extractLocalId(id)).toBeUndefined();
    expect(extractPhaseSuffix(id)).toBeUndefined();
  });

  it("builds compact tasks and dependencies, resolves metadata, and still reads saved legacy tracks", () => {
    const root = mkdtempSync(join(tmpdir(), "specdojo-compact-task-"));
    try {
      writeFileSync(
        join(root, "catalog.yaml"),
        dump({
          groups: [
            {
              name: "docs",
              deliverables: [
                { local_id: localId, kind: "work", path: "sample.md", depends_on: [] },
              ],
            },
          ],
        }),
      );
      const strategy = {
        kind: "strategy",
        id: "prj-test:sch-strategy-test",
        project_id: "prj-test",
        track,
        scope: {
          catalogs: [{ id: "prj-test:catalog", path: "/catalog.yaml" }],
          include_kinds: ["work"],
        },
        phase_sets: {
          review: [
            { id: "draft", name: "Draft", task_suffix: "080", duration_days: 1 },
            {
              id: "review",
              name: "Review",
              task_suffix: "090",
              duration_days: 1,
              mode: "review",
              approach: "freeform",
            },
          ],
        },
        default_phase_sets: ["review"],
        owner_rules: [{ local_ids: [localId], owner: "ARC" }],
      };
      const strategyPath = join(root, `sch-strategy-${track}.yaml`);
      writeFileSync(strategyPath, dump(strategy));
      const built = buildScheduleTrack(strategyPath, root);
      expect(built.errors).toEqual([]);
      expect(built.tasks).toHaveLength(2);
      const id = shortenScheduleTaskId(track, legacy);
      expect(built.tasks[1]).toMatchObject({
        id,
        local_id: localId,
        phase_suffix: "090",
        depends_on: [built.tasks[0].id],
      });
      const trackPath = join(root, `sch-track-${track}.yaml`);
      const doc = { kind: "track", track, tasks: built.tasks };
      writeFileSync(trackPath, dump(doc));
      expect(buildScheduleIndex(root).nodes.has(id)).toBe(true);
      // No ready snapshot: doing/blocked tasks must resolve without parsing their hashes.
      expect(buildTaskView(root, join(root, "execution"), id)).toMatchObject({
        local_id: localId,
        mode: "review",
        approach: "freeform",
      });
      writeFileSync(
        trackPath,
        dump({
          ...doc,
          tasks: built.tasks.map(({ id: _id, ...task }) => ({ ...task, depends_on: [] })),
        }),
      );
      expect(buildScheduleIndex(root).nodes.has(legacy)).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("uses compact IDs for cross-deliverable passes and preserves legacy pass metadata", () => {
    const root = mkdtempSync(join(tmpdir(), "specdojo-compact-pass-"));
    try {
      const localIds = ["a", "b"];
      writeFileSync(
        join(root, "catalog.yaml"),
        dump({
          groups: [
            {
              name: "docs",
              deliverables: localIds.map((id) => ({
                local_id: id,
                kind: "work",
                path: `${id}.md`,
                depends_on: [],
              })),
            },
          ],
        }),
      );
      const passId = "project-definition-cross-deliverable-dedup";
      const strategy = {
        kind: "strategy",
        id: "prj-test:sch-strategy-test",
        track,
        scope: {
          catalogs: [{ id: "prj-test:catalog", path: "/catalog.yaml" }],
          include_kinds: ["work"],
        },
        phase_sets: {
          first: [{ id: "draft", name: "Draft", task_suffix: "010", duration_days: 1 }],
          refine: [{ id: "refine", name: "Refine", task_suffix: "070", duration_days: 1 }],
        },
        default_phase_sets: ["first", "refine"],
        owner_rules: [{ local_ids: localIds, owner: "ARC" }],
        phase_gates: [
          {
            id: "G-TEST-first",
            name: "First",
            after_phase_sets: ["first"],
            owner: "PM",
            scope: { local_ids: localIds },
          },
        ],
        cross_deliverable_passes: [
          {
            id: passId,
            name: "Dedup",
            task_suffix: "060",
            duration_days: 1,
            owner: "ARC",
            after_gate: "G-TEST-first",
            before_phase_set: "refine",
            approach: "cross-deliverable-dedup",
            scope: { local_ids: localIds },
          },
        ],
      };
      const path = join(root, `sch-strategy-${track}.yaml`);
      writeFileSync(path, dump(strategy));
      const result = buildScheduleTrack(path, root);
      expect(result.errors).toEqual([]);
      const legacyPass = `T-${track.toUpperCase()}-${passId}-060`;
      const id = shortenScheduleTaskId(track, legacyPass);
      expect(result.tasks.find((task) => task.id === id)).toMatchObject({
        target_local_ids: localIds,
        depends_on: ["G-TEST-first"],
      });
      for (const task of result.tasks.filter((task) => task.phase_set === "refine"))
        expect(task.depends_on).toContain(id);
      const index = buildPhaseModeIndex(root);
      for (const pass of [id, legacyPass])
        expect(resolveApproach(undefined, pass, index)).toBe("cross-deliverable-dedup");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
