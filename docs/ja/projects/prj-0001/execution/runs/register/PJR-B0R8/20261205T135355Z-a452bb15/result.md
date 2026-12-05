---
specdojo:
  id: prj-0001:xer-pjr-b0r8-20261205t135355z-a452bb15
  type: exec-result
  task_id: PJR-B0R8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B0R8/20261205T135355Z-a452bb15/plan.md
  started_at: "2026-12-05T13:55:22.883Z"
  completed_at: "2026-12-05T14:04:15.516Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `derived_from` checks now read `external_projects` projects from the target repository, resolved like `register add` including the local `path` override. They read the integration branch, plus the register sync branch when `sync`/`register_sync` is enabled. When the item can't be checked, a warning is printed and the command continues; a missing ID is still an error. Added 4 integration tests in the PJR-7QR8 setup, updated the command reference, and filled in the ticket's results section with a CHANGELOG draft. To confirm the tests fail without the fix, `src/register/derivation.ts` was temporarily stashed, then restored with `git stash apply` and the entry dropped.

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `src/register/derivation.ts`: 変更、+110 / -22 行
- `src/shared/register-branch.ts`: 変更、+20 / -1 行
- `tests/src/register/derivation-external.integration.test.ts`: 追加、+245 / -0 行

## 3. 申し送り

- `src/register/dependency.ts` (`depends_on` check) has the same gap: it only reads `config.projects`, so a `depends_on` pointing at an `external_projects` project fails with `depends_on: unknown project`. Out of scope for PJR-B0R8; decide whether to open a separate item. Also recorded in the ticket under 残課題.
- CHANGELOG entry draft (not applied to `CHANGELOG.md`), category Fixed: `register build` / `register add` / `register update` の `derived_from` の確かめで、`external_projects` の project（alias または `project_id`）の項目を、相手のリポジトリの統合ブランチと、`sync` が有効なら登録簿の専用ブランチから確かめるようにした。相手のリポジトリが無いなどで確かめられないときは、止めずに警告を出す（PJR-B0R8）。
- Git state note: to verify the new tests fail without the fix, the executor ran `git stash push -m b0r8-verify-tmp src/register/derivation.ts`, then restored it with `git stash apply` and dropped that stash entry. Working tree changes are intact.

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
