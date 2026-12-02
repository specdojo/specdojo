---
specdojo:
  id: prj-0001:pjr-pme9-guarded-push-expect-tip
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:56:43Z"
  due_on: "2026-12-10"
---

# PJR-PME9 guarded-push に送ってよい先端を指定するオプションを足す

## 1. 概要

guarded-push は実行した時点の先端を送るため、dry-run と承認の後に run の統合が commit されると、承認していない commit まで送る。送ってよい先端を指定し、違えば送らずに止まるオプションを足す

## 2. 入力

- 2026-12-02 に、承認した範囲（4dd90bf7bd..074699828c の 43 件）を確かめた直後に EKEJ・ABQ3 の統合が develop に commit され、guarded-push が 636e48077e まで 54 件を送った（確かめる前の 11 件を含む）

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
