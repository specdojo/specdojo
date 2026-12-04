---
specdojo:
  id: prj-0001:xer-pjr-etz7-20261202t131716z-ebccf184
  type: exec-result
  task_id: PJR-ETZ7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ETZ7/20261202T131716Z-ebccf184/plan.md
  started_at: "2026-12-02T13:17:23.005Z"
  completed_at: "2026-12-02T13:21:01.071Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- product の文書の `prj-0001:` 付き wikilink 109 件（17 文書）を project なしの ID に直した。残る 77 件は project の文書への参照で、変更していない。原因と再発防止案、未解決の参照を個票に記録した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md`: 変更、+2 / -2 行
- `docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`: 変更、+8 / -8 行
- `docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`: 変更、+2 / -2 行
- `docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`: 変更、+1 / -1 行
- `docs/ja/product/010-business-specs/020-data-model/cdt-register-type.md`: 変更、+1 / -1 行
- `docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`: 変更、+1 / -1 行
- `docs/ja/product/010-business-specs/030-business-model/bes-index.md`: 変更、+3 / -3 行
- `docs/ja/product/010-business-specs/030-business-model/bes-task-ready-selected.md`: 変更、+3 / -3 行
- `docs/ja/product/010-business-specs/030-business-model/bps-derived-document-wide.md`: 変更、+4 / -4 行
- `docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md`: 変更、+6 / -6 行
- `docs/ja/product/010-business-specs/030-business-model/bps-derived-standalone.md`: 変更、+4 / -4 行
- `docs/ja/product/010-business-specs/030-business-model/bps-planning-catalog-strategy-update.md`: 変更、+5 / -5 行
- `docs/ja/product/010-business-specs/030-business-model/bps-planning-schedule-event-update.md`: 変更、+6 / -6 行
- `docs/ja/product/010-business-specs/030-business-model/bps-reporting-conditional.md`: 変更、+5 / -5 行
- `docs/ja/product/010-business-specs/030-business-model/bps-reporting-consistency-delegation.md`: 変更、+9 / -9 行
- `docs/ja/product/010-business-specs/030-business-model/bps-reporting-monitoring-detection.md`: 変更、+7 / -7 行
- `docs/ja/product/010-business-specs/050-system-functions/sf-index.md`: 変更、+2 / -2 行

## 3. 申し送り

- `docs:dev` での未解決件数の確認は、統合後にオーケストレーターが行う。個票の作業内容の表で、この行は `open` のまま残している。
- `prj-0001:cdfd-reporting`（`cdsd-sharing.md`）は、該当する product の文書がまだ存在しないため、捏造せず残した。
- 原因は `xp-common-conventions-template` の「project 修飾 doc id」の記述と見ている。規約側の直しの案は個票の対応結果に書いた。この項目では規約を変えていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
