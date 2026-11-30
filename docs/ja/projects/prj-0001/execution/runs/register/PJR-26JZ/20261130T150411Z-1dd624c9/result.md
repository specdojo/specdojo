---
specdojo:
  id: prj-0001:xer-pjr-26jz-20261130t150411z-1dd624c9
  type: exec-result
  task_id: PJR-26JZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-26JZ/20261130T150411Z-1dd624c9/plan.md
  started_at: "2026-11-30T15:04:17.588Z"
  completed_at: "2026-11-30T15:10:03.282Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- P-13 の BPS 2件（`bps-deprecation-process`・`bps-deprecation-storage`）を今の SpecDojo の動きから復元して draft で作り、個票の作業内容・対応結果・関連ドキュメントを更新した。照合で見つけた食い違い7件は個票と handoff に書いた。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-deprecation-process.md`: 追加、+107 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-deprecation-storage.md`: 追加、+104 / -0 行

## 3. 申し送り

- 個別プロセス ID: CDFD に P-13 の個別プロセス一覧がないため、カタログの概要の範囲指定に合わせて `P-13-01` 非推奨化判断・経路選択、`P-13-02` 非推奨化の反映、`P-13-03` 保管と仮に置いた（`_ASSUMPTION_`）。旧 CDFD `archive/ja/product/trash/cdfd-deprecation.md` は4つに分けていたが、カタログと合う3つを採った。PJR-AK5V で CDFD 側の定義を確認すること。
- 保管先の食い違い: CDFD の保管庫と ID・ファイル命名標準は `docs/ja/product/trash/` と `&lt;project-id&gt;/trash/` だけを挙げるが、prj-0001 の実際の保管先は `archive/ja/product/trash/`（docs-structure-guide、PJR-XD12）。BPS は CDFD・標準の保管先で書き、`archive/` への移動を対象外とした（`_UNDECIDED_`）。
- 担当の食い違い: CDFD の P-13 は PM・ARC、メタ情報標準は承認を PO・影響分析を BA とする。非推奨化は PO・BA、保管は PM・ARC とした。
- STSD の `deprecated` への遷移（`T-03`・`T-04`）は文書置換だけで、BES の「継続利用しない判断」（後継なし）に当たる遷移がない（`_UNDECIDED_`）。
- 保管の要求に当たる業務イベントが bes-index にない。CDFD の Orchestrator の図の「廃棄要求」を起点とした。
- sf-index の `SF-DEPR-01` は照合の行で `bps-deprecation-process` だけを挙げるが、保管への移動に当たるのは `bps-deprecation-storage`。`Q-03` について、実装に status や `supersedes` を検査する処理はなく、`deliverable trash` は deprecated でない文書も警告だけで移す。BPS は業務として止める（`E-03`）と書いた。
- `br-deprecation-route-selection` は未作成のため、ID をバッククォートで仮置きした。
- 型の grade は executor では流していない。統合の後にオーケストレーターが流すこと。個票の作業内容の表 No.5 は open のまま。
- CHANGELOG に書く事項: なし。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
