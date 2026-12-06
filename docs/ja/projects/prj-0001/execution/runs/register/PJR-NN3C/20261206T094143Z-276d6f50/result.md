---
specdojo:
  id: prj-0001:xer-pjr-nn3c-20261206t094143z-276d6f50
  type: exec-result
  task_id: PJR-NN3C
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NN3C/20261206T094143Z-276d6f50/plan.md
  started_at: "2026-12-06T09:41:50.149Z"
  completed_at: "2026-12-06T09:59:59.106Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- リファレンス表を読むテストの正規表現が prettier の整形後の空白を許していなかったため、空白を許す形に修正した。command-stability.test.ts は 6 件すべて通った。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+44 / -0 行
- `src/specdojo.ts`: 変更、+2 / -73 行
- `src/commands/cli-program.ts`: 追加、+85 / -0 行
- `src/shared/command-stability.ts`: 追加、+131 / -0 行
- `tests/src/shared/command-stability.test.ts`: 追加、+102 / -0 行

## 3. 申し送り

- なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
