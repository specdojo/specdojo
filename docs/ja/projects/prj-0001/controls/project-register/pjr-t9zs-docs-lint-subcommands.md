---
specdojo:
  id: prj-0001:pjr-t9zs-docs-lint-subcommands
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T22:50:36Z"
  due_on: "2026-12-08"
  block_reason: "executor reported incomplete: サブコマンドの実装を packages/docs-lint/src に置き bin に追加したが、packages/*/package.json の編集が権限で拒否され、依存・exports・tools の薄い入口化・テスト・README・設定案が未実施。既存の tools と docs-site は元のまま。"
  derived_from:
    - PJR-AV74
---

# PJR-T9ZS 文書の検査（変わった文書・mermaid・d2）をパッケージのコマンドにする

## 1. 概要

PJR-AV74（B1）で見つかった BRK-03 の残り。`tools/lint-changed.mjs`・`tools/lint-mermaid.mjs`・`tools/lint-d2.mjs` が `packages/docs-lint`・`packages/docs-site` を相対パスで読むため、分けた後の `specdojo-specdojo` で変わった文書と図の検査が動かない。移す前に、これらをパッケージのコマンドとして呼べるようにする。

## 2. 入力

- 利用者が 2026-12-07 に、移した後ではなく移す前に行うことを承認した（担当 DEV・期限 12/8、実行は sonnet、代わりは opus）
- npm への公開は移す日の v0.15.0 の公開に含める

## 3. 完了条件

1. 3 つの検査（今の `tools/lint-changed.mjs`・`tools/lint-mermaid.mjs`・`tools/lint-d2.mjs`）を `@specdojo/docs-lint` の bin のサブコマンドにする。mermaid は `mermaid` パッケージ（`docs-site` の `@mermaid-js/mermaid-cli` が使うのと同じ版に固定）の `parse` だけで検査し、puppeteer・Chromium・`@specdojo/docs-site` に依存しない。d2 は `d2` コマンドを呼ぶ。`docs-site` は `docs-lint` に依存させない（別々に公開するため）。期待する d2 の版（`D2_VERSION`）は両方のパッケージに置き、mermaid の版と d2 の版が `docs-site` とそろっていることを確かめるテストを置く。`docs-lint` の `package.json` の依存（`mermaid` `12.3.0`・`markdown-it`）はオーケストレーターが反映済み。
2. サブコマンドの実装は、リポジトリの相対パス（`packages/...`・`../packages/...`）を読まず、パッケージの中か、パッケージの依存から解決する。パッケージの `files` と `exports`（または `bin`）に必要なものが入っていることを `npm pack --dry-run` で確かめる。
3. `tools/lint-*.mjs` は新しいサブコマンドを呼ぶ薄い入口に変わり、今のリポジトリでの検査の結果（対象のファイルと、通る・落ちるの判定）は変わらない。`packages/docs-lint/package.json`・`packages/docs-site/package.json` は必要なら直してよい。root の `package.json` の scripts を変える必要があれば、案を個票の対応結果と報告の `handoff` に書く（root の `package.json` は直接変えない）。
4. 単体テストで、サブコマンドの引数の扱い・対象の選び方・失敗時の終了コードを確かめる。
5. PJR-AV74 の対応結果「設定の案」のうち、`parent_validations` と `specdojo-specdojo` 側の `tools/lint-*.mjs` の代わりの案を、新しいサブコマンドを使う形に書き直した案を、この個票の対応結果に書く。
6. パッケージの README（または該当ガイド）にサブコマンドの使い方を書く。
7. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
