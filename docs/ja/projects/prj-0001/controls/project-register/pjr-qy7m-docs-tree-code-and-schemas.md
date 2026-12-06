---
specdojo:
  id: prj-0001:pjr-qy7m-docs-tree-code-and-schemas
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-06T12:08:55Z"
  due_on: "2026-12-17"
  block_reason: 'executor reported incomplete: yaml-metadata.cjs を lib/ へ移し、参照・schema の言語扱い・ガイド・個票・テストを更新した。ただし package.json の files に "lib" を足す編集が権限で拒否され、配布物に lib が入らない。; rate limit fallback: neon-executor -> sonnet-…'
  derived_from:
    - PJR-S3PZ
---

# PJR-QY7M 文書のツリーにあるコードを移し、言語ごとの schema の扱いをそろえる

## 1. 概要

docs/specdojo/lib/yaml-metadata.cjs を文書のツリーの外へ移し、docs/ja/specdojo/schemas の中身の schema を言語ごとの扱いにそろえ、templates の 2 つの意味の違いをガイドに書く

## 2. 入力

- 2026-12-06 の置き場の 3 回目の確認で見つかった。specdojo-cli も履歴なしで始めるため、移す前に置き場をそろえる（利用者）

## 3. 完了条件

- `docs/specdojo/lib/yaml-metadata.cjs`（CLI の `src/shared/document-metadata.ts` と `packages/docs-lint` が共有するコード）を、文書のツリーの外のコードの置き場へ移す。置き場の案と理由を個票の対応結果に書く。CLI・docs-lint・配布物（`package.json` の `files`）・`npm pack` の中身が、移した後も同じに動くことをテストで確かめる。
- `docs/ja/specdojo/schemas/v1/` の中身の schema 3 件（guide・philosophy・reference）を、型の一覧（`src/kata/command.ts`）で言語ごとの扱いにそろえる。置き場は変えない。`kata list` などの表示と検査が変わらないことをテストで確かめる。
- ドキュメント構成ガイドに、リポジトリ直下の `templates/`（配る雛形）と `docs/<locale>/specdojo/templates/`（型の template）の違いを 1 行で書く。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
