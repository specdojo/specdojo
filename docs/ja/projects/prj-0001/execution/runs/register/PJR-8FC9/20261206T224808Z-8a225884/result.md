---
specdojo:
  id: prj-0001:xer-pjr-8fc9-20261206t224808z-8a225884
  type: exec-result
  task_id: PJR-8FC9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8FC9/20261206T224808Z-8a225884/plan.md
  started_at: "2026-12-06T22:48:23.551Z"
  completed_at: "2026-12-06T22:55:36.244Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- `specdojo catalog rewrite-repo-paths` を実装した。カタログ（`base_path`・`path`・`trash`・`trash_path`）の `&lt;repo&gt;:&lt;path&gt;` への書き換えと、grade の結果の `grade/results/&lt;repo&gt;/` への移動に対応した。`--dry-run` と冪等を備える。prj-0001 への dry-run は、カタログ 22 ファイル・270 件の書き換え、grade の結果 427 件の移動、`skipped` 0 件だった。単体テスト・コマンドリファレンス・移行ガイド・個票を更新した。prj-0001 の記録は変えていない。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+13 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+14 / -6 行
- `src/catalog/catalog.ts`: 変更、+62 / -0 行
- `src/catalog/rewrite-repo-paths.ts`: 追加、+212 / -0 行
- `tests/src/catalog/rewrite-repo-paths.test.ts`: 追加、+158 / -0 行

## 3. 申し送り

- 結果ファイル内の `path:` の値は書き換えていない（完了条件の範囲外）。PJR-S3PZ で当てるときに、移した後の `path:` を repo 付きにするかを決める。
- `--map` の実際の値は PJR-S3PZ で確定させる。dry-run には `/docs/ja/product/=cli`・`/docs/ja/specdojo/=cli`・`docs/specdojo/=cli`・`src/=cli`・`packages/vscode-specdojo/=vscode:` を使った。
- `npm test` の全件は親の検証で確かめる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
