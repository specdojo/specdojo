---
specdojo:
  id: prj-0001:pjr-qy7m-docs-tree-code-and-schemas
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-06T12:08:55Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T13:29:34Z"
  conclusion: yaml-metadata.cjs を lib/ へ移し（package.json の files に lib を承認のもと追加、8cc6c6c4c1）、ja の中身の schema 3 件を言語ごとの扱いにし、templates の 2 つの意味の違いをガイドに書いた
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

| No  | 作業                                              | 担当 | 状態 | メモ                                                                            |
| --- | ------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------- |
| 1   | `yaml-metadata.cjs` を `lib/` へ移し、参照を直す  | DEV  | done | CLI・docs-lint・テストの参照を更新                                              |
| 2   | `package.json` の `files` に `lib` を足す         | DEV  | done | 利用者承認のもと develop（`8cc6c6c4c1`）で追加済み。worktree への取り込みを確認 |
| 3   | schema 3 件を言語ごとの扱いにそろえる             | DEV  | done | `src/kata/command.ts` と `LOCALIZED_KATA_DIRS` を更新、テスト追加               |
| 4   | ドキュメント構成ガイドに `templates` の違いを書く | DEV  | done | 10.9 に追記                                                                     |
| 5   | test-unit・test-integration・typecheck            | DEV  | open | 対象テストは手元で通過。全件は親検証に委ねるため executor では未実行            |

## 5. 対応結果

- 置き場の案: リポジトリ直下の `lib/yaml-metadata.cjs`。`dist` は tsc の出力で `.cjs` を複写しないため入れられず、`src/` に置くと docs-lint（別 package）から相対で届きにくい。直下の `lib/` なら `src/shared`・`dist/shared` から同じ `../../lib/` で参照でき、docs-lint は `../../../lib/`（ソース）と `specdojo/lib/`（導入先）で解決できる。
- 参照を `src/shared/document-metadata.ts`・`packages/docs-lint/src/deliverable-type.cjs`・`tests/src/grade/yaml.test.ts` で更新した。
- schema: `docs/ja/specdojo/schemas` を `localized: true`（`ejectable: false`）にし、`schemas` を `LOCALIZED_KATA_DIRS` に加えた。置き場は変えていない。`tests/src/kata/command.test.ts` に言語・fallback・eject 不可のテストを追加した。
- ガイド: `docs-structure-guide` の「文書サイトと配布物の分担」に `templates/` と型の template の違い、コードの置き場を追記した。
- 配布物とテスト: `package.json` の `files` に `"lib"` が取り込まれていることを確認し、`tests/package-distribution.integration.test.ts`（`npm pack` の中身に `lib/yaml-metadata.cjs` が含まれること）および関連単体テスト（`tests/src/grade/yaml.test.ts`・`tests/src/kata/command.test.ts`・`tests/packages/docs-lint/deliverable-type.test.ts`・`tests/packages/docs-lint/yaml-deliverable-type.test.ts`・`tests/src/docs/template-resolution.test.ts`）が手元で通過した。全件の `test-unit`・`test-integration`・`typecheck` は親検証に委ねる。
- CHANGELOG に書く事項（Unreleased）: 共有コード `yaml-metadata.cjs` を `docs/specdojo/lib/` からリポジトリ直下の `lib/` へ移した。`docs/<locale>/specdojo/schemas` の schema を `kata_locale` の言語ごとの variant として扱う（`kata list --all` の locale 表示）。

## 6. 関連ドキュメント

- [[specdojo:docs-structure-guide]]
