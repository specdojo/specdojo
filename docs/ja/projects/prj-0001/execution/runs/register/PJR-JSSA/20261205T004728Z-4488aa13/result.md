---
specdojo:
  id: prj-0001:xer-pjr-jssa-20261205t004728z-4488aa13
  type: exec-result
  task_id: PJR-JSSA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JSSA/20261205T004728Z-4488aa13/plan.md
  started_at: "2026-12-05T00:48:33.073Z"
  completed_at: "2026-12-05T02:14:45.460Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 案 C に合わせて FIFO・回帰テスト・文書・個票を修正しました。到着記録のイベント追加を除去し、ビルドと個別検査は成功しました。単体・統合テストなどは親 runner の再検証に委ねます。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/br-task-selection-strategy.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/schedule-operation-guide.md`: 変更、+6 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/rulebooks/pm-members-rulebook.md`: 変更、+11 / -11 行
- `docs/ja/specdojo/samples/pm-members-sample.yaml`: 変更、+1 / -1 行
- `docs/specdojo/schemas/v1/agent-members.schema.yaml`: 変更、+1 / -1 行
- `docs/specdojo/schemas/v1/pm-members.schema.yaml`: 変更、+1 / -1 行
- `src/exec/commands.ts`: 変更、+15 / -8 行
- `src/exec/events.ts`: 変更、+1 / -1 行
- `src/exec/run/register-command.ts`: 変更、+3 / -0 行
- `src/exec/run/schedule-mode.ts`: 変更、+4 / -5 行
- `src/exec/schedule/cpm.ts`: 変更、+3 / -2 行
- `src/exec/schedule/ready.ts`: 変更、+12 / -6 行
- `src/exec/schedule/schedule.ts`: 変更、+1 / -1 行
- `src/exec/types.ts`: 変更、+1 / -0 行
- `tests/docs/specdojo/schemas/pm-members-schema.test.ts`: 変更、+19 / -0 行
- `tests/fixtures/yaml-pages/specdojo--pm-members-sample.md.snap`: 変更、+1 / -1 行
- `tests/fixtures/yaml-pages/specdojo--pm-members-sample.yaml`: 変更、+1 / -1 行
- `tests/src/exec/run/track-filter.test.ts`: 変更、+38 / -1 行
- `tests/src/exec/schedule/cpm.test.ts`: 変更、+10 / -0 行
- `tests/src/exec/schedule/ready.test.ts`: 変更、+43 / -4 行
- `tests/src/exec/scheduler-command.test.ts`: 変更、+52 / -0 行
- `src/exec/schedule/fifo.ts`: 追加、+68 / -0 行
- `tests/src/exec/schedule/fifo.test.ts`: 追加、+156 / -0 行

## 3. 申し送り

- 先行なしタスクは最初から Ready として計画順に並べ、`reopen` 後はその時刻を使います。`recordScheduleEntries` と呼び出し、`schedule_entry` の専用除外を削除しました。前回失敗した統合テストを含め、指定された親検証を再実行してください。result は編集していません。
- `dependency-first`・`manual` は未実装だったため、利用者の U-03 の決定に従って schema 検査でもエラーにします。互換性の判断理由と CHANGELOG の文案は個票に記載済みです。既存名簿は個別 schema 検査に成功し、保護された設定への変更は不要です。
- 対象 `src/schedule/schedule.ts` は未変更: 案 C に従って到着記録の import と呼び出しを除去し、実行イベントを書かない元の実装に戻したため、累積差分はありません。
- 対象 `tests/src/exec/plan-markdownlint.integration.test.ts` は未変更: 到着記録の note を許容する変更を取り除き、実行イベントが増えない既存の期待に戻したため、累積差分はありません。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
