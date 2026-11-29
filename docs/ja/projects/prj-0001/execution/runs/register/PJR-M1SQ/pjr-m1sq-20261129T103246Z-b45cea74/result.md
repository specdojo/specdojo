---
specdojo:
  id: prj-0001:xer-pjr-m1sq-20261129t103246z-b45cea74
  type: exec-result
  task_id: PJR-M1SQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-M1SQ/pjr-m1sq-20261129T103246Z-b45cea74/plan.md
  started_at: "2026-11-29T10:32:57.682Z"
  completed_at: "2026-11-29T10:38:05.572Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 配る pre-commit の入口 specdojo-pre-commit.mjs が、登録簿の専用ブランチ（sync の branches、互換の `register_sync`、どちらも既定名を含む）の commit で register-build と catalog-validate を飛ばすようにした。飛ばしたときは 1 行出力する。設定を読めない場合・detached HEAD・設定なしでは今までどおり流す。統合テストを追加し、command-reference.md と個票の対応結果（CHANGELOG 案を含む）を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `templates/lefthook/tools/specdojo-pre-commit.mjs`: 変更、+59 / -2 行
- `tests/templates/lefthook/tools/specdojo-pre-commit.integration.test.ts`: 追加、+100 / -0 行

## 3. 申し送り

- 判定は、今のブランチ名と、project ごとの sync.branches（未指定なら project/&lt;id&gt;/sync/&lt;kind&gt;）または互換の `register_sync.branch`（未指定なら project/&lt;id&gt;/register）との一致で行う。sync.enabled または `register_sync.enabled` が true の project だけを対象にした。lefthook.yml の `project/*/sync/*` の固定指定と違い、改名された専用ブランチにも効く。
- detached HEAD の判定はテストしていない。git symbolic-ref が失敗する場合に流す実装で、コードの上でのみ確認した。
- CHANGELOG 案（区分 Changed）: 利用者に配る specdojo-pre-commit.mjs が、登録簿の専用ブランチへの commit では register-build と catalog-validate を飛ばすようにした（PJR-M1SQ）。個票の対応結果にも同じ案を書いた。
- 親の検証（npm run test:integration など）は runner が実行する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
