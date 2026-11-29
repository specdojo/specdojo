---
specdojo:
  id: prj-0001:pjr-8at2-register-speed-lock-batch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T23:04:03Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-4EFH
---

# PJR-8AT2 register の記帳を、ロックを分けることと複数の項目をまとめることでさらに速くする

## 1. 概要

00EK・XRR7・25TB・M1SQ の後も、run の統合と重なったときのロックの待ちと、1 件ごとの commit と push が残る。内訳を測り直し、ロックを分ける・複数の項目をまとめて記帳する、などで速くする

## 2. 入力

- indie の依頼（2026-11-30）: 他に register を高速化する対策はないか。オーケストレーターの案 1〜5 のうち推奨（測り直してから 1・2 を先に）で進める
- オーケストレーターの観測（2026-11-29）: run の統合と重なった記帳で、commit の前に約 2 分待った。13 件の close では 1 件ごとに約 40 秒かかった
- 担当 DEV・期限 2026-12-10 は推奨で、indie が承認した

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
