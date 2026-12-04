---
specdojo:
  id: prj-0001:xer-pjr-3z3d-20261201t163927z-7996ccef
  type: exec-result
  task_id: PJR-3Z3D
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3Z3D/20261201T163927Z-7996ccef/plan.md
  started_at: "2026-12-01T16:39:33.670Z"
  completed_at: "2026-12-01T16:48:38.747Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 専用ブランチ（`sync` の exec-events・`register_sync`）を有効にした project で、専用 worktree のイベントのパスを schedule の checkpoint に含めないようにした。claim のイベントの探し方も揃えた（`src/exec/events.ts`・`src/exec/run/schedule-prepare.ts`・`src/exec/run/lifecycle-commands.ts`・`src/exec/worktree-command.ts`）。`tests/src/exec/pipeline-e2e.integration.test.ts` に、専用 worktree がリポジトリの外にある project で claim から統合までと `exec resume --task` を確かめる統合テストを 2 件足した。修正を外すと 2 件とも失敗し、修正の後は 2 件とも通る。個票の作業内容・対応結果（CHANGELOG の文案を含む）・関連ドキュメントを更新した。

## 2. 変更ファイル

- `src/exec/events.ts`: 変更、+18 / -0 行
- `src/exec/run/lifecycle-commands.ts`: 変更、+2 / -1 行
- `src/exec/run/schedule-prepare.ts`: 変更、+16 / -4 行
- `src/exec/worktree-command.ts`: 変更、+3 / -2 行
- `tests/src/exec/pipeline-e2e.integration.test.ts`: 変更、+169 / -0 行

## 3. 申し送り

- 決めた点: イベントを checkpoint から外す判定は、専用 worktree の置き場所ではなく、専用ブランチが有効かどうか（`execEventsBranchForSchedule`）で決めた。専用 worktree がリポジトリの中にあっても、そのファイルを exec ブランチへ commit するのは誤りで、記帳は専用ブランチの経路が持つため。
- 決めた点: 同じ claim のパスを checkpoint に入れる `exec worktree` の prepare と merge、統合の再開（`prepareScheduleIntegrationResume`）にも同じ判定を当てた。同じ理由で止まるため。
- CHANGELOG に書く事項（区分 Fixed）: 登録簿の専用ブランチ（`sync` の exec-events・`register_sync`）を有効にした project で、専用 worktree がリポジトリの外にあると schedule のタスクの準備が `Path is outside repository root` で止まり claim が取り消される不具合を直した。専用ブランチの側のイベントは exec ブランチの checkpoint に含めない（PJR-3Z3D）。
- 個票の作業内容の 5 行目（`npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証）は、親の runner が実行するため `open` のまま残した。
- 保護された設定は変えていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
