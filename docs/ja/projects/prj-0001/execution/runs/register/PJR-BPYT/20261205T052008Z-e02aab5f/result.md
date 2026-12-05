---
specdojo:
  id: prj-0001:xer-pjr-bpyt-20261205t052008z-e02aab5f
  type: exec-result
  task_id: PJR-BPYT
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BPYT/20261205T052008Z-e02aab5f/plan.md
  started_at: "2026-12-05T05:20:16.337Z"
  completed_at: "2026-12-05T05:39:40.040Z"
  agent: sol-executor
  block_reason: "parent validation failed: test-integration"
---

# Edit Result

## 1. 実施内容

- lefthook・CI・routine・grade が prj-0001 を決め打ちしていた問題に対し、本体側の実装を直しました。全ローカル project を対象にする `--all-projects` を追加し、grade の既定 project を解決する処理と index の glob 対応も加えました。
- 保護された設定（`lefthook.yml`、`.specdojo/index-config.yaml`、`.devcontainer/specdojo-routine.cron`、`.github/workflows/check-run-record-layout.yml`）は変更していません。変更案の差分は個票と handoff に記録し、`git apply --check` で適用可能と確認しています。
- executor の検証は build、prettier、構文検査、履歴リンク、catalog 検証、`git diff --check` が通りました。親 runner の検証では `npm run test:integration` が失敗しています。失敗箇所は `tests/tools/local-project-hooks.integration.test.ts` の pre-commit 実行で、終了コード 0 を期待したところ 1 でした。lint、typecheck、`npm run test:unit`、`npm run test:docs`、`npm run validate:schema` は通りました。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: `--all-projects` の仕様と、`--project` との排他、対象 project の選び方をコマンドリファレンスに追記しました。
- `src/commands/git.ts`: `git` コマンドに `--all-projects` を追加し、全ローカル project の lock 警告を出せるようにしました。
- `src/docs/doc-index.ts`: index 設定の `nested_id_files` で glob を使えるようにしました。
- `src/exec/commands.ts`: `exec validate` に `--all-projects` を追加し、全ローカル project の実行記録を検査できるようにしました。
- `src/register/branch-commands.ts`: `register branch-guard` に `--all-projects` を追加し、全ローカル project の登録簿を検査できるようにしました。
- `tests/src/docs/doc-index.test.ts`: `nested_id_files` の glob 対応を確認する回帰テストを追加しました。
- `tests/tools/grade-per-document.test.ts`: grade の既定 project 解決に合わせてテストを更新しました。
- `tools/check-register-push.mjs`: `--all-projects` で、登録簿の同期が有効な全ローカル project を push 検査できるようにしました。
- `tools/check-run-record-layout-push.mjs`: `--all-projects` で、全ローカル project の実行記録レイアウトを push 検査できるようにしました。
- `tools/grade/run-per-document.sh`: prj-0001 の固定既定をやめ、project 解決を `resolve-project.mjs` に任せるようにしました。
- `src/shared/local-projects.ts`: 全ローカル project（`projects` 全件）を選ぶ共通処理を新設しました。`external_projects` と環境変数による絞り込みは適用しません。
- `tests/src/shared/local-projects.test.ts`: 全ローカル project を選ぶ共通処理の単体テストを新設しました。
- `tests/tools/local-project-hooks.integration.test.ts`: 一時 checkout で、提案した pre-commit・pre-push を lefthook から起動する統合テストを新設しました。
- `tools/grade/resolve-project.mjs`: grade の既定 project を設定から解決するスクリプトを新設しました。
- `tools/push-projects.mjs`: push 検査で、対象 project を解決する共通スクリプトを新設しました。

## 3. 申し送り

- 親 runner の `npm run test:integration` が失敗しています。失敗は `tests/tools/local-project-hooks.integration.test.ts` の 136 行目付近で、pre-commit の終了コードが 0 でなく 1 でした。原因は未調査で、詳細はログ `parent-validation-attempt-1-test-integration.log` にあります。保護設定の反映の前に、この失敗の解消が必要です。
- executor の `validate:schema:file` は `not_applicable` としています。理由は、YAML 設定の実ファイルを変更していないことです。
- 保護された設定は未変更です。承認後、以下の4件をオーケストレーターが feature ブランチへ反映し、CLI を再ビルドしてください。差分は `git apply --check` で確認済みです。反映後は実際の hook・CI・cron を確認し、cron の設置先も更新してください。統合テストは一時 checkout で提案の pre-commit・pre-push を lefthook から起動します。result と登録簿の状態は executor では変更していません。
- `lefthook.yml` の変更案全文: ```diff --- a/lefthook.yml +++ b/lefthook.yml @@ -7,11 +7,11 @@ # hook の入口を devDependency に頼らせないため、tsx ではなく build 済みの dist を使い、無ければ何もしない。 git-lock-warning: - run: "[ -f dist/specdojo.js ] && node dist/specdojo.js git --project prj-0001 --warn-unlocked || true" + run: "[ -f dist/specdojo.js ] && node dist/specdojo.js git --all-projects --warn-unlocked || true" # register_sync を有効にしたため、develop などで個票・イベントを直接変える commit を止める。 # 登録簿の専用ブランチの上では通す。hook の入口を devDependency に頼らせないため dist を使い、無ければ何もしない。 register-branch-guard: - glob: "docs/ja/projects/prj-0001/{controls/project-register,execution/exec/events}/**" - run: "[ ! -f dist/specdojo.js ] || node dist/specdojo.js register branch-guard --project prj-0001 --staged" + glob: "docs/ja/projects/*/{controls/project-register,execution/exec/events}/**" + run: "[ ! -f dist/specdojo.js ] || node dist/specdojo.js register branch-guard --all-projects --staged" # docs-build（vitepress build）は rendering pages 時にメモリを大量消費し、 @@ -104,5 +104,5 @@ # push の検査（PJR-FBP0、CI の Check register branch push と同じ）を 1 つにまとめる。 protect-main: - run: input="$(cat)"; printf '%s\n' "$input" | node tools/protect-main-push.mjs && printf '%s\n' "$input" | node tools/check-run-record-layout-push.mjs --project prj-0001 && printf '%s\n' "$input" | node tools/check-register-push.mjs --project prj-0001 + run: input="$(cat)"; printf '%s\n' "$input" | node tools/protect-main-push.mjs && printf '%s\n' "$input" | node tools/check-run-record-layout-push.mjs --all-projects && printf '%s\n' "$input" | node tools/check-register-push.mjs --all-projects use_stdin: true```
- `.specdojo/index-config.yaml` の変更案全文: ```diff --- a/.specdojo/index-config.yaml +++ b/.specdojo/index-config.yaml @@ -9,5 +9,5 @@ # ネストされた id フィールドもインデックス対象にするファイル。 # -# - file : リポジトリルートからの相対パス +# - file : リポジトリルートからの相対パスまたは glob # - collect_from : 収集対象を定義するオブジェクトのリスト # - field : id を収集するフィールドパス（ドット区切りでネスト可、配列は自動展開） @@ -24,5 +24,5 @@ nested_id_files: - - file: docs/ja/projects/prj-0001/030-project-management/pm-review-viewpoints.yaml + - file: docs/ja/projects/*/030-project-management/pm-review-viewpoints.yaml collect_from: - field: viewpoints```
- `.devcontainer/specdojo-routine.cron` の変更案全文: ```diff --- a/.devcontainer/specdojo-routine.cron +++ b/.devcontainer/specdojo-routine.cron @@ -12,3 +12,3 @@ # cron 自体の停止を routine の実行結果と区別できるよう、5分ごとに生存時刻を更新する。 */5 * * * * node /usr/bin/date -u +\%Y-\%m-\%dT\%H:\%M:\%SZ &gt; __WORKSPACE_DIR__/logs/routine-cron-heartbeat.log -0 * * * * node cd __WORKSPACE_DIR__ && /usr/local/bin/node dist/specdojo.js routine run --project prj-0001 --due &gt;&gt; logs/routine-exec-cycle.log 2&gt;&1 +0 * * * * node cd __WORKSPACE_DIR__ && /usr/local/bin/node dist/specdojo.js routine run --due &gt;&gt; logs/routine-exec-cycle.log 2&gt;&1```
- `.github/workflows/check-run-record-layout.yml` の変更案全文: ```diff --- a/.github/workflows/check-run-record-layout.yml +++ b/.github/workflows/check-run-record-layout.yml @@ -23,5 +23,5 @@ - run: npm ci - name: Check execution record layout and locks - run: node --import tsx src/specdojo.ts exec validate --project prj-0001 --records-only + run: node --import tsx src/specdojo.ts exec validate --all-projects --records-only - name: Check guide trees and layout regressions run: npm run test:unit -- tests/src/exec/run-records.test.ts tests/src/exec/validate-records.test.ts```
- `--all-projects` は `--project` と排他的な指定です。`projects` 全件を選び、`external_projects` と環境変数による絞り込みは適用しません。登録簿の検査は `sync.enabled` または互換の `register_sync.enabled` が有効なものに限ります。onboarding は新規初期化の既定 project、deploy は公開文書セットの履歴、orchestrator-sync は配布 skill の接頭辞を扱うため維持しました。詳しい洗い出し表は個票に記録済みです。
- CHANGELOG に書く事項: 区分 Fixed。文案「本体 checkout の hook・実行記録の CI 検査・routine・grade が prj-0001 の固定指定に依存しないようにし、別の project を主にして prj-0001 を外部に置く構成へ対応した。」保護設定の反映と検証後のリリースで採用してください。この run では `CHANGELOG.md` を変更していません。
- 適用外の検証: `npm run validate:schema:file`（YAML 設定は個票と handoff に差分を提案しただけで、実ファイルは変更していません。）

## 4. 進め方

本体側のコードで `--all-projects` と project 解決の共通処理を用意し、hook、CI、cron、grade が特定の project に依存しないようにしました。保護設定は変更せず、差分を提案する形にしました。
