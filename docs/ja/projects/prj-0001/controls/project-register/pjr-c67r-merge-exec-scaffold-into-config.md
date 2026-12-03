---
specdojo:
  id: prj-0001:pjr-c67r-merge-exec-scaffold-into-config
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-03T21:45:07Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: 実装・文書・個票・回帰テストを更新。build と対象ファイルの検査は成功したが、全体の履歴リンク検査が変更対象外の既存 result で失敗した。"
  derived_from:
    - PJR-DWN5
---

# PJR-C67R exec scaffold の provider の設定を config scaffold にまとめる（DWN5 の C1）

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 利用者の判断（2026-12-04）: DWN5 の整理の案のうち、影響の小さい O1・O2・C1・C3 から 1 件ずつ todo にして流す
- DWN5 の調べ: exec scaffold と config scaffold --provider は同じ runProviderScaffold を呼ぶ。provider を省いたレビュー観点の雛形の作成は config scaffold に今は代わりがない

## 3. 完了条件

- `exec scaffold` の働きを、`config scaffold` で同じ結果になる指定へ移せるようにする。provider を省いたときのレビュー観点の雛形の作成は、`config scaffold` に明示の指定を足して移す。足す指定の名前は既存の `config scaffold` の指定の付け方に合わせ、決めた名前と理由を個票の対応結果に書く。
- `exec scaffold` は受け付けたまま、移し先の `config scaffold` の指定を示す非推奨の警告を出す。`--force`・`--dry-run` の扱いが両者で違う場合は、違いを個票の対応結果に表で書き、同じと思い込んで置き換えない。
- 利用者向けの文書（exec 設定ガイド・コマンドリファレンス・配るオーケストレーターの本文と skill）の案内を `config scaffold` に置き換える。
- 単体テストで、`config scaffold` の新しい指定が `exec scaffold` と同じファイルを作ることと、`exec scaffold` の警告を確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。保護された設定を変える必要があれば、案を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
