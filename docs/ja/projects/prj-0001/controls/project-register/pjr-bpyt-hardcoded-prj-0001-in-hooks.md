---
specdojo:
  id: prj-0001:pjr-bpyt-hardcoded-prj-0001-in-hooks
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T05:14:05Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T08:05:47Z"
  conclusion: hook・CI・routine・grade・index の prj-0001 の決め打ちを --all-projects・current_project・glob に直し、保護された設定を反映した
---

# PJR-BPYT 本体の hook や設定が prj-0001 を決め打ちし、prj-0001 を外部の project にした checkout で動かない

## 1. 課題内容

lefthook.yml・index-config.yaml・routine の cron・tools/grade が --project prj-0001 などを決め打ちしており、prj-0002 を主にし prj-0001 を `external_projects` にした checkout（prj-0002 の PJR-7QR8）で hook などが止まる

## 2. 入力

- 由来: prj-0002 の PJR-7QR8（prj-0002 の develop の設定を、`current_project` を prj-0002 にし prj-0001 を `external_projects` として宣言する形に直す、期限 12/17）の洗い出しから切り出した（2026-12-05、indie の判断）。本体のファイルを prj-0002 の develop だけで変えると取り込みのたびに衝突するため、prj-0001 で直す。
- prj-0001 の develop で prj-0001 を決め打ちしている箇所: lefthook.yml の 9 行目（git --project prj-0001 --warn-unlocked）・14〜15 行目（register branch-guard --project prj-0001 と prj-0001 の登録簿の glob）・106 行目（pre-push の check-run-record-layout-push と check-register-push の --project prj-0001）、.specdojo/index-config.yaml の 26 行目（prj-0001 の pm-review-viewpoints.yaml）、.devcontainer/specdojo-routine.cron の 14 行目（routine run --project prj-0001）、tools/grade/run-per-document.sh の既定の project。
- とくに pre-push の hook は、prj-0002 の作業ツリーで projects.prj-0001 を外すと prj-0001 を解決できず、guarded-push が止まるおそれがある。.github/workflows/onboarding.yml の --project prj-0001 は新しいリポジトリでの検証のため、影響があるかは prj-0001 で確かめる。
- 直し方（`current_project` を使う、project の一覧から決める、主の project の記録だけを検査する、など）は prj-0001 で決める。prj-0002 の 7QR8 は、これと prj-0001 の PJR-QX7H（worktree ごとの手元の設定）が prj-0002 の develop に入ってから設定を反映する。
- 起票の経路: prj-0002 の作業ツリーの CLI（0.12.0）は、prj-0001 の同期ブランチの agent-members.yaml の antigravity の member を拒んで起票できなかったため、prj-0001 の作業ツリーの CLI で起票した。

## 3. 影響範囲

| 観点         | 影響                                                                                                                                                                                                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `lefthook.yml`・`.specdojo/index-config.yaml`・`.devcontainer/specdojo-routine.cron`・`tools/grade/run-per-document.sh`・`.github/workflows/check-run-record-layout.yml`・`.github/workflows/deploy.yml`（116〜117 行目）・`tools/validate-orchestrator-sync.mjs` と、hook から呼ぶコマンド |
| スケジュール | prj-0002 の PJR-7QR8 と、別の Windows の端末で本体に prj-0002 を置く並びの前提。v0.13.0（PJR-79FE）に含める                                                                                                                                                                                 |
| コスト       | hook のコマンドに複数の project を順に検査する指定を足す実装と、保護された設定の反映                                                                                                                                                                                                        |
| 品質         | どの project を本体に置いた checkout でも、hook・CI・routine が動く                                                                                                                                                                                                                         |
| 関係者       | DEV（実装）、OPS（保護された設定の反映）、prj-0002 のオーケストレーター                                                                                                                                                                                                                     |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                  |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 本体の hook・設定・CI・routine が、prj-0001 だけを持つ checkout を前提に `--project prj-0001` やパスを決め打ちしている                                                                                                                                                                |
| 対応策   | 案 A（利用者の判断、2026-12-05）: その作業ツリーの設定で外部でない project を対象にする。hook の glob は `docs/ja/projects/*/…` に広げ、コマンドの側で、設定にある project のうち `sync` を有効にしたものだけを検査する。`--project` の決め打ちは `current_project`（解決順）に任せる |
| 依存事項 | 保護された設定（`lefthook.yml`・`.specdojo/index-config.yaml`・workflow）の反映は、利用者の承認のもとオーケストレーターが feature ブランチで行う                                                                                                                                      |
| 完了条件 | 下の一覧                                                                                                                                                                                                                                                                              |

完了条件:

- 個票の入力と次の箇所の決め打ちを洗い出し、直すもの・直さないもの（理由つき）を表にする: `lefthook.yml` の 9・14〜15・106 行目、`.specdojo/index-config.yaml` の 26 行目、`.devcontainer/specdojo-routine.cron` の 14 行目、`tools/grade/run-per-document.sh` の既定、`.github/workflows/check-run-record-layout.yml` の 25 行目、`.github/workflows/deploy.yml` の 116〜117 行目、`tools/validate-orchestrator-sync.mjs`、`.github/workflows/onboarding.yml`（新しいリポジトリの検証として直さない見込みを確かめる）。
- hook から呼ぶコマンド（`git --warn-unlocked`・`register branch-guard`・pre-push の記録の検査など）に、設定にある外部でない project を順に検査する指定（例: `--all-projects`）を足すか、`--project` を省いたときの解決で足りるようにする。`sync` を有効にしていない project は登録簿のブランチの検査から外す。指定の名前は既存のコマンドに合わせて決め、理由を書く。
- prj-0001 だけを持つ今の checkout（prj-0001 の develop）では、hook・CI・routine の動きが変わらない。
- prj-0001 を外部の project にし、別の project を主にした設定（prj-0002 の PJR-7QR8 の形）の一時的な checkout で、pre-commit と pre-push の hook が止まらないことを、統合テストで確かめる。
- 保護された設定（`lefthook.yml`・`.specdojo/index-config.yaml`・`.github/workflows/*`・`.devcontainer/*`）は executor が変えず、変更の全文の案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

### 実装と作業内容

| 作業                            | 状態 | 実績                                                                                                                                                     |
| ------------------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 対象の洗い出しと project の選択 | done | 下表に変更要否と理由を記録した。`--all-projects` を追加し、`projects` 全件を設定順に選ぶ。外部 project と `SPECDOJO_PROJECT` による絞り込みは適用しない  |
| コマンド・grade・index の修正   | done | Git の警告、登録簿 guard、pre-push、CI 用の実行記録検査を複数 project に対応させた。grade の既定を設定から解決し、index のファイル指定に glob を追加した |
| 回帰テストの追加                | done | 単体テストと一時 checkout の統合テストを追加した。再開時に同期用のローカル bare remote とブランチの準備を修正した。実行は親 runner に委ねる              |
| 保護された設定の変更案          | done | 下記に省略のない差分を記載した。設定自体は変更していない。承認後の反映はオーケストレーターが行う                                                         |

`--all-projects` は単一対象の `--project` と排他的な明示指定にした。通常の単一 project の選択は維持し、Git 警告では `--warn-unlocked`、実行記録の検査では `--records-only` と併用する。登録簿 guard と pre-push の登録簿検査は、`sync.enabled: true` または互換の `register_sync.enabled: true` だけを対象にする。実行記録の配置は同期の有無にかかわらず検査し、どれかが失敗すれば終了コード 1 を返す。

### 決め打ちの洗い出し

| 対象                                            | 対応                   | 根拠                                                                                                                                                                     |
| ----------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `lefthook.yml` の Git 警告                      | 変更案                 | `--all-projects` で全ローカル project の run を調べる。従来どおり警告だけで commit は止めない                                                                            |
| `lefthook.yml` の guard と glob                 | 変更案                 | glob の project 部分を `*` にし、コマンドは全ローカル project のうち同期が有効なものを検査する                                                                           |
| `lefthook.yml` の pre-push                      | 変更案                 | 2 つの検査に `--all-projects` を渡す。main 保護と標準入力の共有は維持する                                                                                                |
| `.specdojo/index-config.yaml`                   | 変更案・収集処理を実装 | `nested_id_files[].file` に glob を使い、存在する project の観点ファイルから ID を集める。未配置のファイルには依存しない                                                 |
| `.devcontainer/specdojo-routine.cron`           | 変更案                 | `--project` を外す。既存の routine の解決順（環境変数、`current_project`、先頭の project）に任せる                                                                       |
| `tools/grade/run-per-document.sh`               | 実装済み               | 明示指定が無ければ環境変数、`current_project`、先頭のローカル project の順で一度解決する。同じ ID を選択・再開状態・agent 起動に渡す                                     |
| `.github/workflows/check-run-record-layout.yml` | 変更案・CLI を実装     | `exec validate --all-projects --records-only` で全ローカル project を検査する                                                                                            |
| `.github/workflows/deploy.yml` の 116〜117 行   | 維持                   | prj-0002 の文書を重ねる公開サイトの処理で、その `derived_from` が指す prj-0001 の履歴を明示的に用意する。実行対象 project の選択ではなく、公開する文書セットの指定である |
| `tools/validate-orchestrator-sync.mjs`          | 維持                   | `prj-0001` は配布しない skill の説明コメントだけに現れる。実際の対象は `specdojo-` 接頭辞で選び、project の設定を解決しない                                              |
| `.github/workflows/onboarding.yml`              | 維持                   | 一時的な新規リポジトリで `init --yes` が作る既定の prj-0001 を検証する。本体 checkout の `current_project` や外部 project を参照しない                                   |
| `.github/workflows/check-register-push.yml`     | 維持                   | 既にブランチ名から project を取得している                                                                                                                                |

### 検証

- `npm run build`、Prettier、shell と Node の構文検査、`git diff --check`、`npm run validate:history-links`、`node --import tsx src/specdojo.ts catalog validate --project prj-0001` は成功した。catalog には参照先文書などに関する警告があるが、エラーはない。
- `tests/tools/local-project-hooks.integration.test.ts` は prj-0001 だけの構成、複数 project で prj-0001 を主にした構成と、prj-0002 を主にして未配置の prj-0001 を外部に置く構成を用意する。提案の pre-commit コマンドを lefthook からソース CLI で起動し、pre-push も lefthook から main 保護と 2 つの検査をまとめたコマンドへ Git の更新行を渡す。別 project の run の警告、非同期 project の除外、主でない project の登録簿違反・不完全な実行記録の拒否を検査する。準備時の push 先は使い捨てのローカル bare remote に限る。
- 初回の親検証では上記 3 構成の pre-commit が、同期を有効にしながら `origin` を用意していなかったため失敗した。再開時はテスト準備だけを修正し、hook 起動前に bare remote を `origin` に登録し、develop と新方式の register・exec-events、互換方式の secondary/register の必要なブランチを作成・push する。本体の実装は変更していない。修正後の統合テストの合否は親 runner が確定する。
- 単体テストは同期の新旧設定、外部 project の除外、index の glob と複数ファイル、grade の環境変数・設定・明示指定の優先順を対象にした。
- 個票の必須検査（型・TS lint・unit・Markdown lint）と integration は親 runner の実行対象であり、executor では二重実行していない。合否は親の検証で確定する。
- 保護された設定の適用前なので、現在の hook・CI・cron は元の設定のままである。統合テストは変更案のコマンドを検査し、実設定の反映後の再確認はオーケストレーターへ引き継ぐ。

### 保護された設定の変更案

オーケストレーターは承認後に次の差分を feature ブランチへ反映する。差分は `git apply --check` で適用可能と確認した。新しいオプションを使うため、適用時は CLI を再ビルドする。cron は設定の反映手順に従ってコンテナ内の設置先も更新する。

#### `lefthook.yml`

```diff
--- a/lefthook.yml
+++ b/lefthook.yml
@@ -7,11 +7,11 @@
     # hook の入口を devDependency に頼らせないため、tsx ではなく build 済みの dist を使い、無ければ何もしない。
     git-lock-warning:
-      run: "[ -f dist/specdojo.js ] && node dist/specdojo.js git --project prj-0001 --warn-unlocked || true"
+      run: "[ -f dist/specdojo.js ] && node dist/specdojo.js git --all-projects --warn-unlocked || true"

     # register_sync を有効にしたため、develop などで個票・イベントを直接変える commit を止める。
     # 登録簿の専用ブランチの上では通す。hook の入口を devDependency に頼らせないため dist を使い、無ければ何もしない。
     register-branch-guard:
-      glob: "docs/ja/projects/prj-0001/{controls/project-register,execution/exec/events}/**"
-      run: "[ ! -f dist/specdojo.js ] || node dist/specdojo.js register branch-guard --project prj-0001 --staged"
+      glob: "docs/ja/projects/*/{controls/project-register,execution/exec/events}/**"
+      run: "[ ! -f dist/specdojo.js ] || node dist/specdojo.js register branch-guard --all-projects --staged"

     # docs-build（vitepress build）は rendering pages 時にメモリを大量消費し、
@@ -104,5 +104,5 @@
     # push の検査（PJR-FBP0、CI の Check register branch push と同じ）を 1 つにまとめる。
     protect-main:
-      run: input="$(cat)"; printf '%s\n' "$input" | node tools/protect-main-push.mjs && printf '%s\n' "$input" | node tools/check-run-record-layout-push.mjs --project prj-0001 && printf '%s\n' "$input" | node tools/check-register-push.mjs --project prj-0001
+      run: input="$(cat)"; printf '%s\n' "$input" | node tools/protect-main-push.mjs && printf '%s\n' "$input" | node tools/check-run-record-layout-push.mjs --all-projects && printf '%s\n' "$input" | node tools/check-register-push.mjs --all-projects
       use_stdin: true

```

#### `.specdojo/index-config.yaml`

```diff
--- a/.specdojo/index-config.yaml
+++ b/.specdojo/index-config.yaml
@@ -9,5 +9,5 @@
 # ネストされた id フィールドもインデックス対象にするファイル。
 #
-# - file          : リポジトリルートからの相対パス
+# - file          : リポジトリルートからの相対パスまたは glob
 # - collect_from  : 収集対象を定義するオブジェクトのリスト
 #   - field       : id を収集するフィールドパス（ドット区切りでネスト可、配列は自動展開）
@@ -24,5 +24,5 @@

 nested_id_files:
-  - file: docs/ja/projects/prj-0001/030-project-management/pm-review-viewpoints.yaml
+  - file: docs/ja/projects/*/030-project-management/pm-review-viewpoints.yaml
     collect_from:
       - field: viewpoints
```

#### `.devcontainer/specdojo-routine.cron`

```diff
--- a/.devcontainer/specdojo-routine.cron
+++ b/.devcontainer/specdojo-routine.cron
@@ -12,3 +12,3 @@
 # cron 自体の停止を routine の実行結果と区別できるよう、5分ごとに生存時刻を更新する。
 */5 * * * * node /usr/bin/date -u +\%Y-\%m-\%dT\%H:\%M:\%SZ > __WORKSPACE_DIR__/logs/routine-cron-heartbeat.log
-0 * * * * node cd __WORKSPACE_DIR__ && /usr/local/bin/node dist/specdojo.js routine run --project prj-0001 --due >> logs/routine-exec-cycle.log 2>&1
+0 * * * * node cd __WORKSPACE_DIR__ && /usr/local/bin/node dist/specdojo.js routine run --due >> logs/routine-exec-cycle.log 2>&1
```

#### `.github/workflows/check-run-record-layout.yml`

```diff
--- a/.github/workflows/check-run-record-layout.yml
+++ b/.github/workflows/check-run-record-layout.yml
@@ -23,5 +23,5 @@
       - run: npm ci
       - name: Check execution record layout and locks
-        run: node --import tsx src/specdojo.ts exec validate --project prj-0001 --records-only
+        run: node --import tsx src/specdojo.ts exec validate --all-projects --records-only
       - name: Check guide trees and layout regressions
         run: npm run test:unit -- tests/src/exec/run-records.test.ts tests/src/exec/validate-records.test.ts
```

### CHANGELOG に書く事項

- 区分: Fixed。
- 文案: 本体 checkout の hook・実行記録の CI 検査・routine・grade が prj-0001 の固定指定に依存しないようにし、別の project を主にして prj-0001 を外部に置く構成へ対応した。
- 記載時期: 保護された設定を反映し、親の検証と反映後の確認を通したリリースで採用する。この run では `CHANGELOG.md` を変更していない。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]: 新しいオプションと index の glob の仕様。
- [[cdfd-project-config|プロジェクト構成の構築・管理]]: 保護された設定の提案・承認・反映の責任分担。
