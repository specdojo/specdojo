---
specdojo:
  id: prj-0001:pjr-nn3c-cli-stability-labels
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
  registered_at: "2026-12-06T09:35:47Z"
  due_on: "2026-12-24"
  block_reason: "parent validation failed: test-unit"
  derived_from:
    - PJR-XFVY
    - PJR-9KF7
---

# PJR-NN3C CLI のコマンドとオプションに stable と experimental の区分を表示する

## 1. 概要

PJR-XFVY の材料（PJR-9KF7）で見つかった v0.20.0 の前に足りない約束ごと: CLI のコマンドとオプションに stable と experimental の区分を表示する

## 2. 入力

- PJR-9KF7 の約束ごとの一覧で、形を確かめる手段か移行の道が足りないと分かった（2026-12-06）

## 3. 完了条件

- CLI のコマンドとオプションに安定（stable）か試し（experimental）かの区分を持たせ、`--help` とコマンドリファレンスに表示する仕組みを作る。区分の正本を 1 か所（コードまたは設定の表）に置き、リファレンスと `--help` が食い違わないことをテストで確かめる。
- 区分の初期値は PJR-9KF7 の対応結果の案（`init`・`update`・`build`・`register` など日常で使うものは stable、ほかは experimental）を使い、確定は PJR-XFVY で利用者が行う。個票の対応結果に、案のまま入れた区分の一覧を書く。
- experimental のコマンドを使ったときの知らせ方（出力に出すか、出さないか）を決め、理由を個票の対応結果に書く。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。
- コマンドリファレンスを直し、CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
