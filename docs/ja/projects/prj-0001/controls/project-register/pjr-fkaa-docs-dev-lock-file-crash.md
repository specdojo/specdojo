---
specdojo:
  id: prj-0001:pjr-fkaa-docs-dev-lock-file-crash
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
  registered_at: "2026-12-02T12:08:35Z"
  due_on: "2026-12-10"
---

# PJR-FKAA docs:dev が実行中の run のロックのファイルを写そうとして落ちる

## 1. 概要

docs:dev の監視が execution/exec/.locks の一時ファイルの変化を kata-staging の syncFile に渡し、写す前にファイルが消えると copyFileSync の ENOENT で開発サーバごと落ちる。syncFile に起動時と同じ複製の除外規則を当て、消えたファイルで落ちないようにする

## 2. 入力

- 2026-12-02 に利用者が npm run docs:dev でページを開くと、ENOENT: copyfile execution/exec/.locks/change-scopes/registry.lock/owner.json → .vitepress/kata-staging/... で落ちた（PJR-03EC の run の実行中）
- v0.12.0 に入れる（2026-12-02 の利用者の判断。PJR-EKEJ の表示の確かめにも要る）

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
