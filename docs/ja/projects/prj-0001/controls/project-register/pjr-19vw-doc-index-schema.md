---
specdojo:
  id: prj-0001:pjr-19vw-doc-index-schema
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T09:35:34Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-06T10:06:17Z"
  conclusion: doc-index.json の形を doc-index.schema.yaml に定め、index build が書く前に検査して通らない形を書かないようにした。拡張が読むキーを含め、ガイドに拡張を分けるときの約束ごととして書いた
  derived_from:
    - PJR-XFVY
    - PJR-9KF7
---

# PJR-19VW doc-index.json の形を schema にする

## 1. 概要

PJR-XFVY の材料（PJR-9KF7）で見つかった v0.20.0 の前に足りない約束ごと: doc-index.json の形を schema にする

## 2. 入力

- PJR-9KF7 の約束ごとの一覧で、形を確かめる手段か移行の道が足りないと分かった（2026-12-06）

## 3. 完了条件

- `.specdojo/doc-index.json` の形を `docs/specdojo/schemas/v1/doc-index.schema.yaml` に定める。`version`・`entries` と各項目のキー、`<repo>:<path>` の値の形（PJR-2H8W・PJR-WAXV で足した分を含む）を含める。
- `specdojo index build` が書く `doc-index.json` が schema を通ることを、1 つのリポジトリの形と `repos` を宣言した形の両方でテストで確かめる。
- `index build` の後に schema で検査し、通らない形を書かないようにする（または検査のコマンドを足す）。どちらにしたかと理由を個票の対応結果に書く。
- VS Code の拡張（`packages/vscode-specdojo`）が読むキーが schema に含まれることを確かめ、拡張を別のリポジトリに分けるときの約束ごととしてガイドに書く。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。
- コマンドリファレンスとドキュメント構成のガイドを直し、CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                   | 担当     | 状態 | メモ                                                                      |
| --- | -------------------------------------- | -------- | ---- | ------------------------------------------------------------------------- |
| 1   | doc-index.schema.yaml を定める         | DEV      | done | `docs/specdojo/schemas/v1/doc-index.schema.yaml`                          |
| 2   | index build の検査とテスト             | DEV      | done | `src/docs/doc-index-schema.ts`、`tests/src/docs/doc-index-schema.test.ts` |
| 3   | ガイド・コマンドリファレンス           | DEV      | done | docs-structure-guide 10.3.1、command-reference                            |
| 4   | test-unit・test-integration・typecheck | 親の検証 | open | executor は届かないため親の検証で確かめる                                 |

## 5. 対応結果

- schema を `docs/specdojo/schemas/v1/doc-index.schema.yaml` に定めた。`version`・`entries`・`localized` と、場所の `<path>`・`<path>:<line>`・`<repo>:<path>` を含む。
- 検査の方式: コマンドを足さず、`buildDocIndex` が書く前に Ajv で検査し、通らない形は書かずに失敗させる。理由は、`index build` の全呼び出し（`build`・`index replace --build`）が同じ入口を通り、不正な形が残らないため。
- テスト: 1 つのリポジトリ、`workingKataRepo` による `<repo>:<path>`、`locales` の `localized` が schema を通ること、拡張が読むキーが schema に含まれること、不正な形の拒否を `tests/src/docs/doc-index-schema.test.ts` で確かめた。
- ガイド: docs-structure-guide に「doc-index.json の約束ごと」を足し、拡張を分けるときの契約とした。コマンドリファレンスの `build --only index` に検査を追記した。
- CHANGELOG に書く事項（`[Unreleased]` の追加）: `.specdojo/doc-index.json` の形を `doc-index.schema.yaml` に定めた。`specdojo build --only index` は書く前に検査し、通らない形は書かずに失敗する。
- 残課題: `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。executor は単体の該当テストと `tsc --noEmit` が通ることだけ確認した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index]]
