---
specdojo:
  id: prj-0001:xer-pjr-rb0e-20261203t230703z-962737b8
  type: exec-result
  task_id: PJR-RB0E
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RB0E/20261203T230703Z-962737b8/plan.md
  started_at: "2026-12-03T23:07:53.729Z"
  completed_at: "2026-12-03T23:19:45.308Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- cdfd-uc-routine.md に停止・再開と権限の境界を明記し、cdfd-uc-schedule.md に人間のゲート・マイルストーン判断を明示。schedule 本文を12,441字から11,782字へ削減。個票に再gradeのmajor全11件の対応・未修正理由・実装根拠を追記した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-routine.md`: 変更、+12 / -5 行
- `docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-schedule.md`: 変更、+40 / -38 行

## 3. 申し送り

- オーケストレーターが cdfd-uc-routine・cdfd-uc-schedule を再 grade する。図の形・色、文書の `status`、CHANGELOG は変更していない。
- cdfd-routine の major 5件は既存の未決判断に依存するため本文を変更していない。PM・OPS・ARC・QE が stsd-routine-run の M-01・M-02 に沿って確認担当、証跡、再実行・記録修復の許可条件を決める。ローカル保管方針も未決のまま維持した。
- routine の無効化は開始済みの後続要求を停止しない。即時停止・成果採否・生存不明時の再開条件と、ゲートの人間の判定を後続着手の必須条件にするかは `_UNDECIDED_` として文書と個票に記録した。人間が受入可否と必要な仕様・実装変更を判断する。
- cdfd-uc-register の ready 維持判断には、初回の経路変更、再 grade、親の検証結果を用いる。result は編集していないため、reporter・runner が本報告と申し送りを反映する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
