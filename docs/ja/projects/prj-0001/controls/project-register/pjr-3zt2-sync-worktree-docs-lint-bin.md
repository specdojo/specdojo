---
specdojo:
  id: prj-0001:pjr-3zt2-sync-worktree-docs-lint-bin
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T10:52:24Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T11:33:28Z"
  conclusion: docs-lint の packageBin が、親の階層で見つからないとき git の共通ディレクトリから主の作業ツリーの node_modules を探すようにした。Prettier・Mermaid・D2 の入口の残りは別の issue に分けた
---

# PJR-3ZT2 登録簿の同期用 worktree で、本家の pre-commit の markdownlint が道具を見つけられず commit が止まる

## 1. 課題内容

外部の project から本家の prj-0001 へ `register add --commit` で起票すると、同期用の worktree での commit が `markdownlint-cli is not installed (needed for markdownlint)` で止まる。`specdojo-docs-lint.js` の `packageBin` が自分の置き場所から上の階層だけを探し、リポジトリの外の `<worktree_base>/.sync/` にある worktree では `node_modules` が見つからない

## 2. 入力

- 利用側（coderdojo-lessons-specdojo、specdojo 0.13.0）から、`external_projects` で本家の prj-0001 へ `register add --project specdojo --commit` を流した（2026-12-05）。個票とイベントは `/workspaces/coderdojo-lessons-workspace/worktrees/.sync/<hash>/sync/register/<hash>/worktree` に書かれたが、commit が失敗し、`Register commit failed for PJR-CX0J: git commit failed: … Error: markdownlint-cli is not installed (needed for markdownlint)` と出た。
- 失敗したのは本家の `lefthook.yml` の Markdown の段（`node packages/docs-lint/bin/specdojo-docs-lint.js markdownlint {staged_files}`）。`packageBin` は `packageRoot` から親の階層へ `node_modules/<package>/package.json` を探し、ルートまで見つからないと例外にする。本家の主の作業ツリー（`../specdojo`）には `node_modules/markdownlint-cli` がある。
- 0.12.0（PJR-37YQ）で同期用の worktree の既定の置き場が `<worktree_base>/.sync/` へ移り、リポジトリの外になったため、親をたどっても主の作業ツリーの `node_modules` に届かない。0.11.0（PJR-NTWB）で利用者に配る pre-commit の入口には主の作業ツリーの `node_modules` を探す修正が入ったが、本家自身の hook の `specdojo-docs-lint.js` には当たっていない。
- 利用側は、同期用の worktree に本家の `node_modules` への symlink を置いて commit し、`register branch-push --project prj-0001 --sync register` で送って回避した。手当てをしない間は、止まった記帳の復旧を終えるまで次の `register add` も `A previous register sync failed with unpublished bookkeeping` で拒まれる。

## 3. 影響範囲

| 観点         | 影響                                                                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| スコープ     | `packages/docs-lint/bin/specdojo-docs-lint.js` の `packageBin` と、本家の `lefthook.yml` の pre-commit から呼ぶ docs-lint の段 |
| スケジュール | 期限 12/17。外の project からの起票のたびに止まるため、早めに直す。v0.13.1 に含める見込み                                      |
| コスト       | 道具の探し方の追加と統合テスト                                                                                                 |
| 品質         | 同期用の worktree（リポジトリの外の `<worktree_base>/.sync/`）でも、本家の pre-commit が止まらない                             |
| 関係者       | DEV、外の project のオーケストレーター（coderdojo-lessons-specdojo など）                                                      |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                        |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `packageBin` が自分の置き場所から親の階層だけを探す。0.12.0（PJR-37YQ）で同期用の worktree がリポジトリの外へ移り、主の作業ツリーの `node_modules` に届かなくなった。0.11.0（PJR-NTWB）の直しは利用者に配る入口だけに入った |
| 対応策   | 親の階層で見つからないとき、Git の共通ディレクトリ（`git rev-parse --git-common-dir`）から主の作業ツリーを求め、その `node_modules` を探す。PJR-NTWB と同じ考え方にそろえる                                                 |
| 依存事項 | なし                                                                                                                                                                                                                        |
| 完了条件 | 下の一覧                                                                                                                                                                                                                    |

完了条件:

- `packages/docs-lint/bin/specdojo-docs-lint.js` の `packageBin` が、親の階層で見つからないとき、主の作業ツリーの `node_modules` を探すようにする。入口は Node 標準だけで動く形（TypeScript 実装ルールの「hook や `prepare` の入口」）を保ち、Git が使えない・主の作業ツリーが求まらないときは今と同じ誤りを出す。PJR-NTWB で入れた直しの実装を探し、共通にできるかを確かめて、判断を書く。
- 同じ問題を持つほかの hook の入口（`lefthook.yml` の pre-commit から呼ぶ道具）が無いかを洗い出し、表にして対応結果に書く。直せる小さなものは直す。
- リポジトリの外に置いた linked worktree（同期用の worktree と同じ形）から docs-lint の markdownlint を呼ぶと道具が見つかることを、実際の Git の統合テストで確かめる。`node_modules` が親の階層にある通常の場合の動きは変わらないことも確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

### 5.1. 実施内容と検証

- `packages/docs-lint/bin/specdojo-docs-lint.js` の依存探索を拡張した。従来の親ディレクトリの探索を優先し、見つからない場合だけ `git rev-parse --git-common-dir` で共通の `.git` の親を求め、主の作業ツリーの `node_modules` を探す。Node 標準だけで判定し、cwd・引数・ローカルの追加ルールはそのまま使う。Git が使えない場合や主の作業ツリーを特定できない場合の未導入エラーも維持した。
- PJR-NTWB の `templates/lefthook/tools/specdojo-pre-commit.mjs` の `toolRoot()` を確認した。配布用 hook は利用先へ単体でコピーされ、docs-lint は独立した npm パッケージとして配布されるため、相互 import による共通化はしない。共通の `.git` から主の作業ツリーを求める方式と、hook 由来の Git 環境変数を除いて探索する方式をそろえた。docs-lint は既存の探索順とパッケージごとの未導入エラーを保つ。
- `tests/packages/docs-lint/specdojo-docs-lint-worktree.integration.test.ts` に 11 件の回帰テストを追加した。実 Git でリポジトリ外の `.sync/hash/sync/register/hash/worktree` を作り、実物の markdownlint によるファイル・設定の検査、markdownlint / remark の探索、既存の `node_modules` に対象パッケージが無い場合、親の依存の優先、Git 不在、未導入、別リポジトリの Git 環境変数、bin 宣言の不備、主の作業ツリーを求められない構成を対象とする。依存へのリンクはテスト用の主の作業ツリーにだけ置き、linked worktree に置かない。
- 初回の親の統合テストは 11 件中 10 件が通過し、実物の markdownlint の出力に `error` が挟まるため 1 件が期待値の不一致で失敗した。再開時にファイル・行番号の `input.md:3` とルール ID の `MD001` をそれぞれ検査する形へ直した。終了コード 1 の検査は維持し、統合テストの再実行は親 runner に委ねる。
- Prettier、変更した JS / TS の `node --check`、`npm run validate:history-links`、`node --import tsx tools/catalog-validate-if-configured.mjs`、`node --import tsx src/specdojo.ts register build` は通過した。カタログ検査は未変更の参照先について警告を出したが、エラーはない。登録簿の生成は `tsx` の IPC が sandbox で拒否されたため、規約に従って Node の import 経由で実行した。統合テスト、型検査、TypeScript / Markdown / frontmatter 等の親検証は pipeline の指定に従って親 runner に委ねる。合否は runner が追加する evidence を正とする。

### 5.2. pre-commit の入口の確認

| 入口・道具                                            | 同期用 worktree での依存探索と対応                                                                                                                              |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `format` / `markdown` の `npx prettier`               | 主の作業ツリーの依存を明示的に探す入口がない。npm のキャッシュ等に頼らない起動への変更は `lefthook.yml` を含むため、下の申し送りへ記録した                      |
| `markdown` の docs-lint                               | 親の探索に主の作業ツリーへのフォールバックを追加した                                                                                                            |
| `markdown` の Mermaid                                 | `tools/lint-mermaid.mjs` が `unified` / remark を静的 import するため、同様に失敗し得る。図があれば docs-site 側の Mermaid の解決も必要。下の申し送りへ記録した |
| `markdown` の D2                                      | `tools/lint-d2.mjs` が読み込む docs-site の `d2.mjs` が `markdown-it` を入口で解決するため、同様に失敗し得る。下の申し送りへ記録した                            |
| Git lock 警告・登録簿 branch guard・trace 警告        | build 済みの `dist/specdojo.js` を使い、無ければ飛ばす。開発依存の読込み前に存在を確認するため、今回と同じ探索の問題はない                                      |
| `orchestrator-sync` / `evidence-secret-scan`          | Node 標準だけで起動する。今回と同じ問題はない                                                                                                                   |
| `typecheck` / `test`                                  | ローカル依存を要するが、同期で変更する個票・イベントは対象 glob に該当しない                                                                                    |
| `register-build` / `catalog-validate` / `index-build` | 同期用ブランチでは skip する。通常の worktree で使う `tsx` の探索は別途の入口整備の対象                                                                         |
| `catalog-build` / `exec-refresh`                      | `tsx` を要するが、同期する個票・イベントは対象 glob に該当しない                                                                                                |

### 5.3. 申し送り

残る入口の対策はオーケストレーターが別項目として起票・範囲を確定する。案は、Node 標準だけで動く本家用の入口で現在と主の作業ツリーの依存を解決し、Prettier と Mermaid / D2 へ委譲すること。Mermaid / D2 は入口の import に加えて docs-site 側の依存解決も関係するため、単純な bin 探索の追加では直らない。保護対象の `lefthook.yml` の起動先変更を伴う案は本 executor では実施していない。今回の markdownlint の修正だけで pre-commit 全体の無依存起動を保証するものではない。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: 本家の docs-lint が、リポジトリ外の同期用 worktree から主の作業ツリーの `node_modules` にある markdownlint を探せず、登録簿の commit が止まる不具合を修正。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ntwb-dist-hook-main-node-modules|PJR-NTWB 配る pre-commit の入口で主の作業ツリーの道具を使う]]
- [[sysd-cross-cutting-policy|横断方針]]（保護設定の変更とモジュール境界）
