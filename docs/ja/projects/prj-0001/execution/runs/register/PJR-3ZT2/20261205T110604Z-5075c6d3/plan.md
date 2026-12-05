---
specdojo:
  id: prj-0001:xep-pjr-3zt2-20261205t110604z-5075c6d3
  type: exec-plan
  rulebook: none
  task_id: PJR-3ZT2
  name: "登録簿の同期用 worktree で、本家の pre-commit の markdownlint が道具を見つけられず commit が止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-3ZT2 登録簿の同期用 worktree で、本家の pre-commit の markdownlint が道具を見つけられず commit が止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-3ZT2「登録簿の同期用 worktree で、本家の pre-commit の markdownlint が道具を見つけられず commit が止まる」に対応する。

外部の project から本家の prj-0001 へ `register add --commit` で起票すると、同期用の worktree での commit が `markdownlint-cli is not installed (needed for markdownlint)` で止まる。`specdojo-docs-lint.js` の `packageBin` が自分の置き場所から上の階層だけを探し、リポジトリの外の `<worktree_base>/.sync/` にある worktree では `node_modules` が見つからない

## 2. 対象項目

- `id`: PJR-3ZT2
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-3zt2-sync-worktree-docs-lint-bin.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-3ZT2/20261205T110604Z-5075c6d3/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用側（coderdojo-lessons-specdojo、specdojo 0.13.0）から、`external_projects` で本家の prj-0001 へ `register add --project specdojo --commit` を流した（2026-12-05）。個票とイベントは `/workspaces/coderdojo-lessons-workspace/worktrees/.sync/<hash>/sync/register/<hash>/worktree` に書かれたが、commit が失敗し、`Register commit failed for PJR-CX0J: git commit failed: … Error: markdownlint-cli is not installed (needed for markdownlint)` と出た。
- 失敗したのは本家の `lefthook.yml` の Markdown の段（`node packages/docs-lint/bin/specdojo-docs-lint.js markdownlint {staged_files}`）。`packageBin` は `packageRoot` から親の階層へ `node_modules/<package>/package.json` を探し、ルートまで見つからないと例外にする。本家の主の作業ツリー（`../specdojo`）には `node_modules/markdownlint-cli` がある。
- 0.12.0（PJR-37YQ）で同期用の worktree の既定の置き場が `<worktree_base>/.sync/` へ移り、リポジトリの外になったため、親をたどっても主の作業ツリーの `node_modules` に届かない。0.11.0（PJR-NTWB）で利用者に配る pre-commit の入口には主の作業ツリーの `node_modules` を探す修正が入ったが、本家自身の hook の `specdojo-docs-lint.js` には当たっていない。
- 利用側は、同期用の worktree に本家の `node_modules` への symlink を置いて commit し、`register branch-push --project prj-0001 --sync register` で送って回避した。手当てをしない間は、止まった記帳の復旧を終えるまで次の `register add` も `A previous register sync failed with unpublished bookkeeping` で拒まれる。

## 3. 進め方

1. 個票（存在する場合）を読み、目的・完了条件・制約を把握する。登録簿の一覧は大きいため読まない。
2. 個票に完了条件がある場合はそれを作業の基準にする。無い場合はタイトルと説明から完了条件の仮説を立て、記録する。pipeline では個票の対応結果と executor の報告の `handoff` に書き、result を直接書ける実行形式では result に明記する。
3. 関連する成果物・設計書・実装を確認し、対象ファイルを特定して変更する。
4. 個票が存在する場合は、個票の作業内容・対応結果セクションを実施内容で更新する。作業内容の表は、各行の状態とメモを実績に合わせる。終えた行は状態を `done` にし、`_TODO_` を残さない。executor が実行できない行（grade の起動など）は状態を `open` のまま残し、その理由をメモに書く。理由のない `done` 以外の行や `_TODO_` の残る行があると、post-review と `register close` は完了にしない。
5. 個票の完了条件が result への記載を求める場合、pipeline の executor は個票の対応結果と報告の `handoff` の両方に書く。reporter と runner が result の申し送りへ反映する。executor は result を直接編集しない。
6. 判断に迷う箇所は _TODO_ / _ASSUMPTION_ で残し、根拠と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

## 4. 完了手順

1. 「進め方」に従って対応を完了する。
2. 共通規約に従って、必要な整形・静的検査を実行する。
3. result に実施内容・変更ファイル・申し送りを記入する。pipeline では executor は実施内容・変更ファイル・検証結果を報告し、申し送りを `handoff` に記載する。reporter と runner が result を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。
4. 登録簿（`pjr-index.md`）の行と個票のステータス項目は変更しない。状態遷移（review / close など）は runner と人間が行う。

## 5. 異常終了の条件

- 前提不足・対象ファイル不明・静的検査未解消の場合は異常終了する（終了コード 1）。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は登録簿の状態を変更せず、終了コードと標準エラー出力で runner に結果を返す。

## 再開の指示（2026-12-05T11:17:51.466Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の統合テストで tests/packages/docs-lint/specdojo-docs-lint-worktree.integration.test.ts の「runs real markdownlint from an external linked worktree using its files and config」だけが落ちた。markdownlint-cli の実際の出力は 'input.md:3 error MD001/heading-increment Heading levels should only increment by one level at a time [Expected: h2; Actual: h3]' で、期待値 'input.md:3 MD001' を含まない。実装（道具の探し方）は動いているので、期待値を出力の形に依存しすぎない確かめ方（例: 'input.md:3' と 'MD001' をそれぞれ含む、または正規表現）に直す。ほかの 10 件は通っている。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
