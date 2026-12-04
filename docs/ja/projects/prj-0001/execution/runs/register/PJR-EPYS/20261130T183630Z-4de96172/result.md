---
specdojo:
  id: prj-0001:xer-pjr-epys-20261130t183630z-4de96172
  type: exec-result
  task_id: PJR-EPYS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-EPYS/20261130T183630Z-4de96172/plan.md
  started_at: "2026-11-30T18:36:36.061Z"
  completed_at: "2026-11-30T18:44:22.091Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- BPS 2 文書と個票を更新。YAML ゼロ件時の索引生成を明確化し、project 構成依存 BPS の運用・検証記述を 32% から 27% に削減。executor 担当の検証は成功。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-derived-document-wide.md`: 変更、+16 / -12 行
- `docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md`: 変更、+29 / -27 行

## 3. 申し送り

- YAML 表示と索引は独立した生成区分と判断した。コマンドリファレンス第 10・11 章と src/commands/build.ts に合わせ、YAML ゼロ件時に省略するのは S-02 のページ生成だけとし、索引要求は S-03 の保存後に結果を返す。完了条件と受入観点も修正した。
- project 構成依存 BPS は未設定区分の除外判断を第 3 章に集約。受入表・未決事項の判断情報を残し、重複を参照へ置換した。同じ計測 API による本文は 5,005 → 4,650 字、運用・検証は 1,577 → 1,237 字（32% → 27%）。文書全体対象 BPS は必要な分岐・受入条件の追加により 4,707 → 4,991 字、運用・検証比率は 29%。
- project-scoped F004 は明らかな本文内の矛盾として修正した。一括生成の失敗をすべて E-03 とせず、原因別に第 7 章の例外を適用する。検査不適合は E-02 を維持した。
- CDFD の個別プロセス ID に関する `_ASSUMPTION_` は個票の指示どおり残した。document-wide F009、project-scoped F005、standalone F003 の major は未解消。人が詳細 CDFD を定義した後に ARC が照合する。grade の pass は主張しない。
- 見送りは document-wide F003（note）・F005（minor）、project-scoped F003（minor）、standalone F001・F002（minor）。major と明らかな誤りに修正範囲を限定するため、追加受入ケースや範囲外の圧縮は行わず、次回の扱いはオーケストレーターが判断する。document-wide F007 は major と同じ受入行の修正で対応した。
- 親 runner が指定の lint・schema・test を実施し、統合後にオーケストレーターが 3 文書を再 grade する。result は reporter・runner が記入する。保護された設定の変更案はなく、CHANGELOG に書く事項は「なし」。
- PJR-AK5V への照合材料は個票第 5.3 節を維持。SF-VIEW-02 と 3 BPS の対応、カタログ・登録簿表示の機能境界、要求の重なりの件数・識別規則、実際の閲覧の証跡は引き続き照合対象とする。
- 適用外の検証: `npm run validate:schema:file`（executor が変更した成果物は Markdown のみで、変更した YAML ファイルがない。）
- 人の確認が必要: `node --import tsx src/specdojo.ts grade run --project prj-0001 --target deliverable --path docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md --path docs/ja/product/010-business-specs/030-business-model/bps-derived-document-wide.md --path docs/ja/product/010-business-specs/030-business-model/bps-derived-standalone.md --by sol-review-executor`（agent 起動を伴うため個票の指示に従い executor では実行せず、統合後にオーケストレーターが再評価する。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
