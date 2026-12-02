---
specdojo:
  id: prj-0001:xer-pjr-2qbj-20261202t220002z-48a6a631
  type: exec-result
  task_id: PJR-2QBJ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2QBJ/20261202T220002Z-48a6a631/plan.md
  started_at: "2026-12-02T22:00:08.668Z"
  completed_at: "2026-12-02T22:15:57.262Z"
  agent: sol-executor
  block_reason: "parent validation failed: lint-ts"
---

# Edit Result

## 1. 実施内容

- 統合先の無関係な `stage` 済み・未 `stage` 変更を保持する処理、および `grade run --commit` による lifecycle 排他・対象限定 commit を実装しました。
- 統合テスト、`exec` 運用ガイド、`worktree` ガイド、コマンドリファレンス、および個票を更新しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: `exec` 運用ガイドを更新し、新しい統合フローについて記述しました。
- `docs/ja/specdojo/guides/exec-worktree-guide.md`: `worktree` 運用ガイドを更新しました。
- `docs/ja/specdojo/references/command-reference.md`: コマンドリファレンスを更新しました。
- `src/exec/repo-integration.ts`: リポジトリ統合に関するロジックを修正しました。
- `src/exec/run/schedule-task.ts`: `schedule-task.ts` を更新しました。
- `src/exec/worktree-ops-merge.ts`: `worktree-ops-merge.ts` を更新しました。
- `src/grade/command-run.ts`: `grade run` コマンドの挙動を更新しました。
- `src/grade/run.ts`: `grade run` の実装を更新しました。
- `tests/src/exec/register-pipeline-e2e-runs.integration.test.ts`: E2E 統合テストを更新しました。
- `tests/src/exec/task-repos.integration.test.ts`: タスクリポジトリに関する統合テストを更新しました。
- `tests/src/exec/worktree-ops.integration.test.ts`: `worktree-ops` に関する統合テストを更新しました。
- `src/exec/merge-staged-changes.ts`: 追加、+48 / -0 行
- `src/grade/commit.ts`: 追加、+39 / -0 行
- `tests/src/grade/commit.integration.test.ts`: 追加、+200 / -0 行

## 3. 申し送り

- 統合後、本体で `npm run build` を実行し、新しいプロセスで `npm start -- exec smoke --project prj-0001 --register PJR-JSEY --targets PJR-2QBJ --executor-by claude-executor --reporter-by gemma26-reporter` を実行してから `close` を判断する必要があります。実 agent と統合後の本体が必要なため executor では未実施です。個票にも記録済みです。
- CHANGELOG.md は変更していません。v0.12.0 向けの Fixed（統合時の無関係な変更の保持）と Added（`grade run --commit`）の文案を個票の「CHANGELOG に書く事項」に記録済みです。
- 統合後、本体で npm run build を実行し、新しいプロセスで npm start -- exec smoke --project prj-0001 --register PJR-JSEY --targets PJR-2QBJ --executor-by claude-executor --reporter-by gemma26-reporter を実行してから close を判断する。実 agent と統合後の本体が必要なため executor では未実施。個票にも記録済み。
- CHANGELOG.md は変更していない。v0.12.0 向けの Fixed（統合時の無関係な変更の保持）と Added（grade run --commit）の文案を個票の「CHANGELOG に書く事項」に記録済み。
- 適用外の検証: `npm run validate:schema:file`（適用条件となる `*.yaml`・`*.yml` の変更がない。）
- 人の確認が必要: `npm start -- exec smoke --project prj-0001 --register PJR-JSEY --targets PJR-2QBJ --executor-by claude-executor --reporter-by gemma26-reporter`（統合後の本体での build と実 agent の起動が必要。個票と handoff に申し送り済み。）

## 4. 進め方

統合先の無関係な変更を保持する仕組みと、`grade run --commit` による commit の制御を実装しました。これに伴い、関連するドキュメント、ソースコード、およびテストコードの更新を行いました。
