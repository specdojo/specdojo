---
specdojo:
  id: prj-0001:xer-pjr-93xp-20261202t131751z-1d7b8c0b
  type: exec-result
  task_id: PJR-93XP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-93XP/20261202T131751Z-1d7b8c0b/plan.md
  started_at: "2026-12-02T13:18:43.238Z"
  completed_at: "2026-12-02T13:24:04.862Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 今の `sch-*.yaml` に無いタスクの古いイベントの warning を、件数・タスクの数・例・一覧の出し方を示す 1 行にまとめた。一覧を出す exec validate --list-historical-events を追加し、単体テスト・コマンドリファレンス・個票を更新した。prj-0001 で 34 行が 1 行になることを確かめた。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+2 / -0 行
- `src/exec/commands.ts`: 変更、+8 / -1 行
- `src/exec/schedule/schedule.ts`: 変更、+44 / -6 行
- `tests/src/exec/schedule/historical-event-warning.test.ts`: 追加、+116 / -0 行

## 3. 申し送り

- CHANGELOG に書く事項（個票の「CHANGELOG に書く事項」と同じ）: 区分 Changed。文案「今の `sch-*.yaml` に無いタスクの古いイベントの warning を、件数・タスクの数・例を示す 1 行にまとめた。1 件ずつの一覧は `specdojo exec validate --list-historical-events` で出す（PJR-93XP）。」

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
