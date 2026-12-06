---
specdojo:
  id: prj-0001:xer-pjr-nkm7-20261206t131808z-d64c68ae
  type: exec-result
  task_id: PJR-NKM7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NKM7/20261206T131808Z-d64c68ae/plan.md
  started_at: "2026-12-06T13:18:16.840Z"
  completed_at: "2026-12-06T13:25:03.566Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 2 回目: 状態の JSON（`job-run.json`）だけを持ち、同じ Job の別の run の試行を参照する昔の Job の run を、配置の検査（作業ツリーと `--commit` の両方）で通すようにした。テストとガイドを足した。prj-0001 の HEAD で `exec validate --records-only --commit HEAD` を流し、9/8 の 2 件は通った。残った欠けは実行中の本 run の `evidence.json` だけ。commit `9c4edf53c9` の publish で雛形に戻っていた個票の 1 回目の内容を戻し、2 回目の内容と CHANGELOG の事項を足した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+1 / -0 行
- `src/exec/validate-records-commit.ts`: 変更、+4 / -2 行
- `src/exec/validate-records.ts`: 変更、+55 / -0 行
- `tests/src/exec/validate-records-commit.integration.test.ts`: 変更、+35 / -0 行
- `tests/src/exec/validate-records.test.ts`: 変更、+54 / -0 行

## 3. 申し送り

- 方針: 移行の道具で状態の JSON を最初の試行のディレクトリへ置く案は採らず、配置の検査で通した。状態の JSON は run ID からディレクトリを引く（`jobRunStatePath`・`listJobRunIds`）ため、試行のディレクトリへ置くと続きの run と一覧が読めなくなる。prj-0001 の記録も既に移してある。
- prj-0001 の HEAD での `exec validate --project prj-0001 --records-only --commit HEAD` の欠けは、実行中の本 run の `runs/register/PJR-NKM7/20261206T131808Z-d64c68ae/evidence.json` だけだった。統合の後にもう一度流して、0 件になることを確かめる。
- 不具合の疑い: 1 回目の統合の後の commit `9c4edf53c9`（`exec(register): publish response for pjr-nkm7-record-layout-alignment.md`）が、個票の作業内容・対応結果・関連ドキュメントを雛形に戻していた。今回は commit `f728b22c04` から戻した。publish response の処理が対応結果を消す原因は調べておらず、別の項目として起票するかを決める必要がある。
- CHANGELOG に足す事項（個票にも記載）: Fixed: `exec validate --records-only` が、試行の記録が別のディレクトリにある昔の Job の run（状態の JSON だけのディレクトリ）を欠けとして止めないようにした。
- 作業内容 No.10（prj-0001 の記録を移す）と No.11（`npm test` 相当）は 1 回目からの `open` のまま。No.11 は親の検証の結果を確かめてから done にする。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
