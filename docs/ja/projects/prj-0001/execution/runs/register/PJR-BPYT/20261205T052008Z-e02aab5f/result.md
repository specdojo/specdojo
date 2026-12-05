---
specdojo:
  id: prj-0001:xer-pjr-bpyt-20261205t052008z-e02aab5f
  type: exec-result
  task_id: PJR-BPYT
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BPYT/20261205T052008Z-e02aab5f/plan.md
  started_at: "2026-12-05T05:20:16.337Z"
  completed_at: "2026-12-05T05:47:27.429Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 失敗した3構成に共通するテスト準備を修正しました。hook 起動前に使い捨てのローカル bare remote を origin に登録し、develop と必要な同期ブランチを作成・push します。個票も更新しました。本体実装は維持し、統合テストの再実行は親 runner に委ねています。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+8 / -0 行
- `src/commands/git.ts`: 変更、+34 / -16 行
- `src/docs/doc-index.ts`: 変更、+14 / -5 行
- `src/exec/commands.ts`: 変更、+42 / -18 行
- `src/register/branch-commands.ts`: 変更、+44 / -29 行
- `tests/src/docs/doc-index.test.ts`: 変更、+8 / -1 行
- `tests/tools/grade-per-document.test.ts`: 変更、+32 / -0 行
- `tools/check-register-push.mjs`: 変更、+9 / -8 行
- `tools/check-run-record-layout-push.mjs`: 変更、+6 / -9 行
- `tools/grade/run-per-document.sh`: 変更、+9 / -2 行
- `src/shared/local-projects.ts`: 追加、+13 / -0 行
- `tests/src/shared/local-projects.test.ts`: 追加、+30 / -0 行
- `tests/tools/local-project-hooks.integration.test.ts`: 追加、+203 / -0 行
- `tools/grade/resolve-project.mjs`: 追加、+17 / -0 行
- `tools/push-projects.mjs`: 追加、+23 / -0 行

## 3. 申し送り

- 再開時の変更は `tests/tools/local-project-hooks.integration.test.ts` の準備と個票の対応結果です。初回の3件の失敗原因は同期を有効にしながら `origin` を用意していなかったことでした。修正後の統合テストとその他の親検証の合否は runner が確定してください。
- 保護された設定は未変更です。以下の変更案は個票にも全文を記載しています。承認後にオーケストレーターが反映し、CLI を再ビルドして実際の hook・CI・cron を確認してください。cron はコンテナ内の設置先も更新してください。result と登録簿の状態は変更していません。
- `lefthook.yml` の変更案全文: ```diff --- a/lefthook.yml +++ b/lefthook.yml @@ -7,11 +7,11 @@ # hook の入口を devDependency に頼らせないため、tsx ではなく build 済みの dist を使い、無ければ何もしない。 git-lock-warning: - run: "[ -f dist/specdojo.js ] && node dist/specdojo.js git --project prj-0001 --warn-unlocked || true" + run: "[ -f dist/specdojo.js ] && node dist/specdojo.js git --all-projects --warn-unlocked || true" # register_sync を有効にしたため、develop などで個票・イベントを直接変える commit を止める。 # 登録簿の専用ブランチの上では通す。hook の入口を devDependency に頼らせないため dist を使い、無ければ何もしない。 register-branch-guard: - glob: "docs/ja/projects/prj-0001/{controls/project-register,execution/exec/events}/**" - run: "[ ! -f dist/specdojo.js ] || node dist/specdojo.js register branch-guard --project prj-0001 --staged" + glob: "docs/ja/projects/*/{controls/project-register,execution/exec/events}/**" + run: "[ ! -f dist/specdojo.js ] || node dist/specdojo.js register branch-guard --all-projects --staged" # docs-build（vitepress build）は rendering pages 時にメモリを大量消費し、 @@ -104,5 +104,5 @@ # push の検査（PJR-FBP0、CI の Check register branch push と同じ）を 1 つにまとめる。 protect-main: - run: input="$(cat)"; printf '%s\n' "$input" | node tools/protect-main-push.mjs && printf '%s\n' "$input" | node tools/check-run-record-layout-push.mjs --project prj-0001 && printf '%s\n' "$input" | node tools/check-register-push.mjs --project prj-0001 + run: input="$(cat)"; printf '%s\n' "$input" | node tools/protect-main-push.mjs && printf '%s\n' "$input" | node tools/check-run-record-layout-push.mjs --all-projects && printf '%s\n' "$input" | node tools/check-register-push.mjs --all-projects use_stdin: true```
- `.specdojo/index-config.yaml` の変更案全文: ```diff --- a/.specdojo/index-config.yaml +++ b/.specdojo/index-config.yaml @@ -9,5 +9,5 @@ # ネストされた id フィールドもインデックス対象にするファイル。 # -# - file : リポジトリルートからの相対パス +# - file : リポジトリルートからの相対パスまたは glob # - collect_from : 収集対象を定義するオブジェクトのリスト # - field : id を収集するフィールドパス（ドット区切りでネスト可、配列は自動展開） @@ -24,5 +24,5 @@ nested_id_files: - - file: docs/ja/projects/prj-0001/030-project-management/pm-review-viewpoints.yaml + - file: docs/ja/projects/*/030-project-management/pm-review-viewpoints.yaml collect_from: - field: viewpoints```
- `.devcontainer/specdojo-routine.cron` の変更案全文: ```diff --- a/.devcontainer/specdojo-routine.cron +++ b/.devcontainer/specdojo-routine.cron @@ -12,3 +12,3 @@ # cron 自体の停止を routine の実行結果と区別できるよう、5分ごとに生存時刻を更新する。 */5 * * * * node /usr/bin/date -u +\%Y-\%m-\%dT\%H:\%M:\%SZ &gt; __WORKSPACE_DIR__/logs/routine-cron-heartbeat.log -0 * * * * node cd __WORKSPACE_DIR__ && /usr/local/bin/node dist/specdojo.js routine run --project prj-0001 --due &gt;&gt; logs/routine-exec-cycle.log 2&gt;&1 +0 * * * * node cd __WORKSPACE_DIR__ && /usr/local/bin/node dist/specdojo.js routine run --due &gt;&gt; logs/routine-exec-cycle.log 2&gt;&1```
- `.github/workflows/check-run-record-layout.yml` の変更案全文: ```diff --- a/.github/workflows/check-run-record-layout.yml +++ b/.github/workflows/check-run-record-layout.yml @@ -23,5 +23,5 @@ - run: npm ci - name: Check execution record layout and locks - run: node --import tsx src/specdojo.ts exec validate --project prj-0001 --records-only + run: node --import tsx src/specdojo.ts exec validate --all-projects --records-only - name: Check guide trees and layout regressions run: npm run test:unit -- tests/src/exec/run-records.test.ts tests/src/exec/validate-records.test.ts```
- `--all-projects` は `--project` と排他的です。`projects` 全件を選び、`external_projects` と環境変数による絞り込みは適用しません。登録簿の検査は `sync.enabled` または互換の `register_sync.enabled` が有効なものに限ります。onboarding は新規初期化の既定 project、deploy は公開文書セットの履歴、orchestrator-sync は配布 skill の接頭辞を扱うため維持しています。
- CHANGELOG に書く事項: 区分 Fixed。文案「本体 checkout の hook・実行記録の CI 検査・routine・grade が prj-0001 の固定指定に依存しないようにし、別の project を主にして prj-0001 を外部に置く構成へ対応した。」保護設定の反映と検証後のリリースで採用してください。`CHANGELOG.md` は変更していません。
- 適用外の検証: `npm run validate:schema:file`（保護された YAML 設定は変更案を記録しただけで、実ファイルは変更していません。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
