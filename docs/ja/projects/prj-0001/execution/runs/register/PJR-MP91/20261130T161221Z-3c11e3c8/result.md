---
specdojo:
  id: prj-0001:xer-pjr-mp91-20261130t161221z-3c11e3c8
  type: exec-result
  task_id: PJR-MP91
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MP91/20261130T161221Z-3c11e3c8/plan.md
  started_at: "2026-11-30T16:12:26.600Z"
  completed_at: "2026-11-30T16:18:39.630Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- P-01 の BPS（bps-init-required・bps-init-optional）を今の init・provider scaffold・ガイドから復元して draft で作成し、個票の作業内容・対応結果（決めた点、PJR-AK5V 向けの食い違い、CHANGELOG に書く事項：なし）を更新した。型の grade は executor では流さず open のまま。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-init-optional.md`: 追加、+110 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-init-required.md`: 追加、+104 / -0 行

## 3. 申し送り

- 決めた点: 必須と条件付きの境界は、既定の導入条件（登録簿あり・provider 1 つ・委譲なし・カタログなし・Dev Container なし・Git hook なし）で進む流れを必須、それ以外の選択と既存構成の保護・事前確認を条件付きとした。カタログの overview に合わせたため。
- 決めた点: CDFD に個別番号がないため、処理の CDFD プロセス列は `P-01` とした。カタログの `P-01-01`〜`P-01-03` との食い違いは各 BPS の `U-01` で PJR-AK5V の照合材料とした。
- 決めた点（`_ASSUMPTION_`）: 主担当は ARC、プロジェクト ID・名称の決定は PO とした。CDFD の主な担当と bes-index の主体に拠る。init は実施者のロールを記録しない。
- PJR-AK5V の材料: sf-index の `SF-SETUP-01` の CLI 列にある `kata` は init が使わない（同梱 Kata を参照するだけ）。kata の eject・install を `SF-SETUP-01` と `SF-SETUP-02` のどちらに置くかを照合時に決める。
- PJR-AK5V の材料: 稼働構成が既にあるリポジトリでは init が 2 件目のプロジェクトを登録しない。2 件目のプロジェクト追加の領域が未定（bps-init-required の `U-02`）。後から Git hook・CI を足す `config scaffold` の領域も未定（bps-init-optional の `U-03`）。
- 型の grade は agent を起動するため executor では流していない。統合の後にオーケストレーターが流す（個票の作業内容 No.5 は open）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
