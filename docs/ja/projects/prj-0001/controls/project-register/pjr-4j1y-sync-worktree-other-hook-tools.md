---
specdojo:
  id: prj-0001:pjr-4j1y-sync-worktree-other-hook-tools
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T11:34:19Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-3ZT2
---

# PJR-4J1Y 同期用 worktree で、本家の pre-commit の Prettier・Mermaid・D2 の検査が道具を見つけられないおそれがある

## 1. 課題内容

PJR-3ZT2 で docs-lint の markdownlint は主の作業ツリーの node_modules を探すよう直したが、同じ pre-commit の Prettier（npx）・Mermaid（tools/lint-mermaid.mjs）・D2（tools/lint-d2.mjs）の検査は、リポジトリの外の同期用 worktree では依存を見つけられないおそれが残る。確かめて直す

## 2. 入力

- 利用者の判断（2026-12-05）: PJR-3ZT2 の申し送りの残りを別の issue として起票する。担当は DEV、期限は 12/17
- PJR-3ZT2 の申し送り: format・markdown の npx prettier は主の作業ツリーの依存を明示的に探す入口がない。tools/lint-mermaid.mjs は unified・remark を静的 import し、図があれば docs-site 側の Mermaid の解決も要る。tools/lint-d2.mjs が読む docs-site の d2.mjs は markdown-it を入口で解決する。いずれも同期用 worktree で失敗し得る。案は、Node 標準だけで動く本家用の入口で、今と主の作業ツリーの依存を解決して各道具へ委譲すること。lefthook.yml の起動先の変更を伴う場合は保護された設定
- オーケストレーターの見立て: 個票とイベントは Mermaid・D2 の図をほとんど含まないため、外の project からの起票で実際に止まったのは markdownlint だけだった（coderdojo-lessons-specdojo の報告）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------- |
| 原因     | 同期用 worktree がリポジトリの外にあり、pre-commit の道具が親の階層から依存を見つけられない（PJR-3ZT2） |
| 対応策   | 止まる段を確かめ、主の作業ツリーの依存を解決して委譲する Node 標準だけの入口で直す                      |
| 依存事項 | `lefthook.yml` を変える場合は保護された設定のため、反映は利用者の承認のもとオーケストレーターが行う     |
| 完了条件 | 下の一覧                                                                                                |

完了条件:

- 同期用 worktree と同じ形（リポジトリの外の linked worktree で、親の階層に `node_modules` が無い）で、本家の `lefthook.yml` の pre-commit の Prettier・Mermaid・D2 の段を、Markdown（Mermaid・D2 の図を含むものと含まないもの）の commit で流し、止まるかを確かめて表にし、個票の対応結果に書く。
- 止まるものは、主の作業ツリーの依存を解決して道具へ委譲する、Node 標準だけで動く入口（TypeScript 実装ルールの「hook や `prepare` の入口」）で直す。PJR-3ZT2 の `packageBin` の探し方とそろえる。
- `lefthook.yml` の起動先を変える必要があれば、保護された設定のため、変更の全文の案を個票の対応結果と報告の `handoff` に書く。
- 実際の Git の統合テストで、同期用 worktree の形で各段が道具を見つけることと、通常の作業ツリーでの動きが変わらないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
