---
specdojo:
  id: prj-0001:xer-pjr-3gt6-20261201t202921z-7517a709
  type: exec-result
  task_id: PJR-3GT6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3GT6/20261201T202921Z-7517a709/plan.md
  started_at: "2026-12-01T20:29:27.645Z"
  completed_at: "2026-12-01T20:31:55.272Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再 grade の major のうち F008・F009 を直した。cdfd-routine の `E-05-04` に、進行中の印を作った時刻から 1 時間という閾値（STSD 第 3.1 節、実装の `ROUTINE_LOCK_STALE_MS`）、境界の動作（ちょうど 1 時間は失敗、超えたら取り直す）、先行の実行が続いていても引き継ぐことを書いた。`M-02` の未決は `_UNDECIDED_` として未決事項に足した。F002・F003・F010 は業務の判断待ちのため直さず、理由を個票に書いた。再 grade は起動しておらず、指摘の解消は未確認。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`: 変更、+17 / -16 行

## 3. 申し送り

- F002・F003・F010（再 grade の major）は業務の判断が要るため直していない。F002 と F010 は実行機会の判定責務の境界（PM・ARC）、F003 は busy と対象なしを区別するか（BA・ARC・QE）の決定待ち。
- STSD の `M-02`（重複起動を失敗とスキップのどちらで記録するか、1 時間を超えて引き継いだときに処理が重なるのをどこまで許すか）を cdfd-routine の未決事項に足した。決定者は PM・OPS・ARC・QE。
- 新たな grade は起動していない。F008・F009 が解消したかは再 grade で確かめる必要がある。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
