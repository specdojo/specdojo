---
specdojo:
  id: prj-0001:xer-pjr-53tk-20261204t153234z-d485545b
  type: exec-result
  task_id: PJR-53TK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-53TK/20261204T153234Z-d485545b/plan.md
  started_at: "2026-12-04T15:32:47.474Z"
  completed_at: "2026-12-04T15:37:16.802Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- `index kata-column` を --check なしで使うと非推奨の警告を出すようにした（動きは変えない）。`--check` は警告なしで残し、列が古いときの案内を `build --only index` に変えた。単体テストを足し、コマンドリファレンスと個票を更新した。parent validations は未実行で、個票の作業内容表の検証の行は親の結果より先に done にしている。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+10 / -7 行
- `src/docs/index-command.ts`: 変更、+14 / -2 行
- `tests/src/docs/index-command.test.ts`: 追加、+21 / -0 行

## 3. 申し送り

- CHANGELOG に書く事項（Deprecated）: `specdojo index kata-column` の `--check` なしの実行を非推奨にし、標準エラーへ警告を出すようにしました。「型」の列は `specdojo build --only index` で更新します。`--check` は鮮度の検査として残します（PJR-53TK）。
- 個票の作業内容表の 4 行目（`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md`）は、executor が実行しないまま `done` にしている。親 runner の検証が失敗した場合は、この行を直す。
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-04T15:33:48.433Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
