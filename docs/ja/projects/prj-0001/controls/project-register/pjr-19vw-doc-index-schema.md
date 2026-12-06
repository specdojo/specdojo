---
specdojo:
  id: prj-0001:pjr-19vw-doc-index-schema
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T09:35:34Z"
  due_on: "2026-12-24"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
