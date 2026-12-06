---
specdojo:
  id: prj-0001:xer-pjr-xxhp-20261206t013125z-fe53fa76
  type: exec-result
  task_id: PJR-XXHP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XXHP/20261206T013125Z-fe53fa76/plan.md
  started_at: "2026-12-06T01:31:34.653Z"
  completed_at: "2026-12-06T01:35:51.905Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- bps-task-selection-preparation を再 grade の指摘（F001〜F012）と利用者の判断に沿って直し、sample 比 1.62→1.48 倍、運用・検証の章 20%→16% にした。T-02 の `_ASSUMPTION_` を外して register の filter を加え、業務イベントの対応は `_UNDECIDED_` にした。個票の作業内容と対応結果（3 回目の実行）を更新した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-task-selection-preparation.md`: 変更、+54 / -58 行

## 3. 申し送り

- 型の grade（個票の作業内容の 13 行目）は agent を起動するため executor では流していない。統合の後にオーケストレーターが bps-task-selection-preparation の型の grade を流す。
- sample 比の上限（1.5 倍）に収めるため、検証・受入観点の例外 4 行（E-01〜E-04）を『例外の表の処置と再開条件のとおりになる』の 1 行に、単発と人の担当を 1 行にまとめた。次の grade で検証可能性の指摘が出る余地がある。個票の指示どおりこれを最後の手直しとし、残る指摘は個票に書いて止める。
- `_UNDECIDED_:` register 系の範囲選択（exec run --register-filter）をどの業務イベントで扱うか。bes-task-ready-selected の適用は schedule 系に限る（1.1、2026-12-05 indie 決定）ため、適用範囲の変更要求として人が決める。
- PJR-AV2X の parallel の 4 本が参照する S-01〜S-06・E-01〜E-04 の番号と意味は変えていない（記述の補足のみ）。
- CHANGELOG に書く事項: なし（製品の文書の手直しのため）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
