---
specdojo:
  id: prj-0001:xer-pjr-268c-20261201t115720z-e73c6393
  type: exec-result
  task_id: PJR-268C
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-268C/20261201T115720Z-e73c6393/plan.md
  started_at: "2026-12-01T11:57:27.113Z"
  completed_at: "2026-12-01T12:02:45.199Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- hook の入口のファイル（`tools/*.mjs` 4 本）を lefthook の配布物として update の比較対象に追加し、単体テスト・command-reference・個票を更新した。tests/src/update、typecheck、lint:ts は通過。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `src/update/generated-drift.ts`: 変更、+10 / -2 行
- `tests/src/update/generated-drift.test.ts`: 変更、+47 / -0 行

## 3. 申し送り

- 決めたこと: 入口のファイルは lefthook.yml が存在するリポジトリだけ比べ、原本は前の版・上げる先の版のパッケージの templates/lefthook/tools から読む。無いファイルは前の版にもあったなら利用者が消したものとして候補にしない。
- CHANGELOG に書く事項（区分 Changed）は 1 回目の文案のまま。入口のファイルを含める追記の要否は未確認。
- 実機での 0.11 から 0.12 への更新確認は未実施。
- npm run test:unit の全件はこの実行では流しておらず、親の検証に任せる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
