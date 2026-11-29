---
specdojo:
  id: prj-0001:pjr-m3g0-dist-hooks-and-ci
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
  registered_at: "2026-11-29T22:51:34Z"
  due_on: "2026-12-10"
---

# PJR-M3G0 配る lefthook に認証情報と登録簿の検査と pre-push を足し、GitHub Actions の workflow を選んで生成できるようにする

## 1. 概要

利用者のリポジトリに配る lefthook は pre-commit の一部だけで、実行記録の認証情報の検査・登録簿の専用ブランチの確かめ・pre-push の検査を配っていない。GitHub Actions の workflow も配っていない。これらを配る範囲に入れる

## 2. 入力

- indie の提起（2026-11-30）: git の workflow や lefthook.yaml は配布するものに入っていたか。入れた方がいいのでは
- オーケストレーターの確認（2026-11-30）: 配っているのは pre-commit の git-lock-warning・prettier・markdownlint・register-build（catalog があれば catalog-validate）と入口のスクリプトだけ。evidence-secret-scan・register-branch-guard・pre-push・GitHub Actions は配っていない
- オーケストレーターの推奨と indie の承認: lefthook には足し、main への push の拒否は選べる形にする。GitHub Actions は選んだ人だけに生成する。担当 DEV・期限 2026-12-10 は indie の指定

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
