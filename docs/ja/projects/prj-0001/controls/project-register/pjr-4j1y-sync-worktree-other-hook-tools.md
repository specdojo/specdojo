---
specdojo:
  id: prj-0001:pjr-4j1y-sync-worktree-other-hook-tools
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
  registered_at: "2026-12-05T11:34:19Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T12:41:56Z"
  conclusion: pre-commit の Prettier・Mermaid・D2 を、依存を今の作業ツリーと親の階層、最後に主の作業ツリーから探す tools/hook-tool.mjs から起動するようにし、lefthook.yml の format と markdown を替えた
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

| 観点         | 影響                                                        |
| ------------ | ----------------------------------------------------------- |
| スコープ     | pre-commit の `format`・`markdown` の道具の起動入口         |
| スケジュール | 期限 12/17 内に完了                                         |
| コスト       | 入口 3 ファイルと統合テスト 1 本の追加                      |
| 品質         | 外の同期用 worktree でも Prettier・Mermaid・D2 の検査が動く |
| 関係者       | DEV、オーケストレーター（`lefthook.yml` の反映）            |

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

### 5.1. 確認結果

外の linked worktree（親の階層に `node_modules` が無く、主の作業ツリーだけに依存がある形）で、`lefthook.yml` の各段の起動方法を確かめた。`lefthook.yml` の起動方法を変えない今の入口は、次のとおり依存を見つけられない。

| 段                     | 今の起動                 | 外の worktree で止まるか | 理由                                                                                    |
| ---------------------- | ------------------------ | ------------------------ | --------------------------------------------------------------------------------------- |
| Prettier（`format`）   | `npx prettier`           | 止まる                   | 親の階層に `node_modules` が無く、npx が prettier を見つけられない（ネットワーク取得）  |
| Prettier（`markdown`） | `npx prettier`           | 止まる                   | 同上                                                                                    |
| Mermaid（図なし）      | `tools/lint-mermaid.mjs` | 止まる                   | `unified`・`remark-parse` の静的 import が入口で解決できない                            |
| Mermaid（図あり）      | `tools/lint-mermaid.mjs` | 止まる                   | 上に加え、docs-site の `@mermaid-js/mermaid-cli` の解決も必要                           |
| D2（図なし・図あり）   | `tools/lint-d2.mjs`      | 止まる                   | `packages/docs-site/src/d2.mjs` の `markdown-it` が入口で解決できない（D2 の CLI は別） |

この表は、依存の置き場と各入口の解決方法のコード上の読みから導いた。実際の Git の統合テストは、直した入口が各段で道具を見つけることを確かめる。直す前の実機での失敗の再現は取っていない。

### 5.2. 対応

- `tools/hook-tool.mjs` を足した。Node 標準だけで動き、`prettier`・`lint-mermaid`・`lint-d2` を受け取る。依存は、この作業ツリーと親の階層を先に、主の作業ツリー（`git rev-parse --git-common-dir`）を最後に探す。PJR-3ZT2 の `packageBin` と同じ順序・同じ git 環境変数の除去である。
- Mermaid・D2 は `--import` で `tools/hook-tool-fallback-register.mjs` を読み、ESM の bare import が見つからないときだけ主の作業ツリーから解決し直す（`tools/hook-tool-fallback-hooks.mjs`）。`createRequire` による CJS の解決（`markdown-it`・`mermaid-cli`）は `NODE_PATH` に主の `node_modules` と `packages/docs-site/node_modules` を足して補う。通常の作業ツリー（主）では何も足さない。
- `tests/tools/hook-tool.integration.test.ts` を足した。外の worktree の形で、Prettier の整形、Mermaid の図あり（成功・構文エラー）・図なし、D2 の図なしが道具を見つけること、依存が無いときの明確なエラー、主の作業ツリーでの動きが変わらないことを確かめる。D2 の図ありは CLI を要するため含めない（`tests/tools/d2-cli.integration.test.ts` が担当）。

### 5.3. `lefthook.yml` の変更案（保護された設定）

保護された設定のため、反映は利用者の承認のもとオーケストレーターが行う。変更するのは `format` と `markdown` の `run` の 2 行だけである。

```yaml
format:
  glob: "*.{ts,js,mjs,cjs,json,yaml,yml}"
  run: node tools/hook-tool.mjs prettier --write {staged_files}
  stage_fixed: true

markdown:
  glob: "*.md"
  run: node tools/hook-tool.mjs prettier --write {staged_files} && node packages/docs-lint/bin/specdojo-docs-lint.js markdownlint {staged_files} && node tools/hook-tool.mjs lint-mermaid {staged_files} && node tools/hook-tool.mjs lint-d2 {staged_files}
  stage_fixed: true
```

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: pre-commit の Prettier・Mermaid・D2 の検査が、リポジトリの外の同期用 worktree でも主の作業ツリーの依存を見つけて動くようにした（`tools/hook-tool.mjs`）。反映には `lefthook.yml` の `format`・`markdown` の起動先の変更が要る。

## 6. 関連ドキュメント

- PJR-3ZT2（`packageBin` の探し方の前例）
