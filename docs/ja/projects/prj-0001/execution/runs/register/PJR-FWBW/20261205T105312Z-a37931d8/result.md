---
specdojo:
  id: prj-0001:xer-pjr-fwbw-20261205t105312z-a37931d8
  type: exec-result
  task_id: PJR-FWBW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FWBW/20261205T105312Z-a37931d8/plan.md
  started_at: "2026-12-05T10:53:37.074Z"
  completed_at: "2026-12-05T11:08:44.985Z"
  agent: carbon-executor
---

# Edit Result

## 1. 実施内容

- `missingRunRecords` に止まった run（plan・result・state あり、evidence なし、いずれかの段が `blocked` か `failed` で `running` の段がない）の除外を足した。読めない・形の違う state は除外しない。除外は `acceptStoppedRuns` 指定時だけ働き、`validateRunRecordLayout` だけが付ける。`--commit` の検査は `pipeline-state.json` の中身を commit の tree から書き出すようにした。コマンドリファレンスとライフサイクルガイドに条件を足し、単体テストと commit tree の統合テストを追加し、個票の対応結果（CHANGELOG の文案つき）と関連ドキュメントを埋めた。確認済みの成果物: src/exec/validate-records.ts、src/exec/validate-records-commit.ts、2 つのテストファイル、docs/ja/specdojo/references/command-reference.md、docs/ja/specdojo/guides/plan-result-lifecycle-guide.md、個票。未確認: 親 runner が流すリポジトリ全件の検査。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+2 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `src/exec/validate-records-commit.ts`: 変更、+7 / -5 行
- `src/exec/validate-records.ts`: 変更、+48 / -3 行
- `tests/src/exec/validate-records-commit.integration.test.ts`: 変更、+28 / -0 行
- `tests/src/exec/validate-records.test.ts`: 変更、+118 / -0 行

## 3. 申し送り

- `acceptStoppedRuns` は `validateRunRecordLayout` だけが付ける（`exec validate` の通常・`--records-only`・`--commit` と pre-push の検査）。`src/exec/trailing-records.ts` と `src/exec/run/register-restart.ts` は Git 上の有無で判定し state の中身を読めないため、今までどおりの判定のままにした。これらでも止まった run を受け入れるかは別の項目で決める。
- CHANGELOG に書く事項（個票の対応結果にも記載）: 区分は「不具合修正」。文案: `exec validate`（通常・`--records-only`・`--commit`）と pre-push の検査が、段が `blocked` か `failed` で止まって統合されなかった run（plan・result・pipeline-state があり evidence がない記録）を記録の欠けとして止めないようにしました。段がすべて成功した run の evidence の欠けと、読めない pipeline-state の run は今までどおり報告します（PJR-FWBW）。
- prj-0002 への取り込み（直しの commit を prj-0002 の develop へ入れること）は prj-0002 のオーケストレーターが行う。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
