---
specdojo:
  id: prj-0001:xer-pjr-bmyx-20261201t132757z-d8bc0d24
  type: exec-result
  task_id: PJR-BMYX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BMYX/20261201T132757Z-d8bc0d24/plan.md
  started_at: "2026-12-01T13:28:03.398Z"
  completed_at: "2026-12-01T13:51:55.437Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 保存済み ID の明記による直接編集の誤検出を修正し、回帰テストと横断 pass の期待値を更新した。実データ46件の ID 維持、パス長エラー0件を確認した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/schedule-design-guide.md`: 変更、+4 / -4 行
- `docs/ja/specdojo/rulebooks/sch-rulebook.md`: 変更、+2 / -1 行
- `src/exec/schedule/schedule.ts`: 変更、+20 / -4 行
- `src/schedule/build.ts`: 変更、+5 / -8 行
- `src/schedule/schedule.ts`: 変更、+1 / -1 行
- `tests/src/exec/schedule/validation.test.ts`: 変更、+49 / -0 行
- `tests/src/schedule/task-id.test.ts`: 変更、+125 / -1 行

## 3. 申し送り

- `npm run test:unit`・`npm run lint:ts`・`npm run typecheck` を含む指定済み親検証は、pipeline の指示に従い executor では実行していない。親 runner で修正後の合否を確認すること。
- 比較では、同じ組の暗黙 ID と再生成時に明記した旧 ID の表記差だけを吸収する。既存4件のテストの期待値は維持した。横断 pass の期待値は、再生成時に短い通常タスクにも旧 ID を明記する仕様に合わせて追加し、理由を個票5.4節に記録した。
- 既存の長い ID・旧ハッシュ ID も維持し、新しい組だけを短縮する判断と理由は個票に記録済み。パス長160文字の目安と過去の超過331件の除外、Windows の案内は維持した。
- commit tree の記録検査と実データの `exec status` は、前回確認された sandbox の Git 実行・共有同期 lock の制約により親 runner／ホスト側で確認すること。result の記入は reporter／runner が担当する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
