---
specdojo:
  id: prj-0001:xer-pjr-vrwk-20261129t134854z-b1129da9
  type: exec-result
  task_id: PJR-VRWK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VRWK/pjr-vrwk-20261129T134854Z-b1129da9/plan.md
  started_at: "2026-11-29T13:49:00.059Z"
  completed_at: "2026-11-29T13:55:21.813Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- `--resume-note` の山括弧プレースホルダを plan に書く前にインラインコードで囲む処理（`escapeAnglePlaceholders`）を追加した。単体テスト、リファレンス、個票も更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `src/exec/run/resume-notes.ts`: 変更、+21 / -1 行
- `tests/src/exec/run/resume-notes.test.ts`: 変更、+25 / -0 行

## 3. 申し送り

- なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
