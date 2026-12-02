---
specdojo:
  id: prj-0001:xer-pjr-3gt6-20261202t102804z-f9605840
  type: exec-result
  task_id: PJR-3GT6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3GT6/20261202T102804Z-f9605840/plan.md
  started_at: "2026-12-02T10:28:09.862Z"
  completed_at: "2026-12-02T10:35:25.065Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 実行機会の判定責務を routine 系へ統一し、busy の連続 1〜24 回目は待ち、25 回目は消化する規則を CDFD・STSD に反映。個票に指摘別の対応と根拠を記録した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`: 変更、+7 / -9 行
- `docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-routine.md`: 変更、+43 / -27 行
- `docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`: 変更、+13 / -9 行

## 3. 申し送り

- reporter・runner は個票の「3 回目の指摘ごとの対応（2026-12-02）」と検証結果を result へ反映する。変更ファイルは cdfd-routine.md、cdfd-uc-routine.md、stsd-routine-run.md、pjr-3gt6-cdfd-routine-rework.md の 4 件。result は編集していない。指定済みの親検証は runner が実行する。
- 保管先・重複起動・復旧判断の `_UNDECIDED_` と確認担当 OPS の `_ASSUMPTION_` は完了条件に従い維持した。保管先は ARC・OPS が全体概要の改訂時に、重複起動・復旧判断は PM・OPS・ARC・QE が STSD の M-01・M-02 と合わせて復旧方針確定前に決める。既存 minor は対象外。新たな grade は起動しておらず、再評価の pass は未確認。
- 適用外の検証: `npm run validate:schema:file`（executor が変更したファイルは Markdown のみで、変更した YAML・YML ファイルがない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
