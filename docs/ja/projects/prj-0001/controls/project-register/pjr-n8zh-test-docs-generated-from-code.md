---
specdojo:
  id: prj-0001:pjr-n8zh-test-docs-generated-from-code
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T08:59:27Z"
  due_on: "2026-12-31"
---

# PJR-N8ZH テストの対象別の文書を、コードとテストのレポートから生成する方針を決める

## 1. 背景

テストは戦略・方針（tsp-index）とカタログ概要（`<level>c-index`）を手で書き、対象別（`<level>c-<term>`）はテストコードとレポートから生成する方針にするか、トレースの持ち方・手で残す範囲・単体テストで画面の部品を扱うかと併せて決める

## 2. 入力

- indie の提起（2026-11-29）: Vitest・Testing Library・Storybook・Playwright を前提にすれば、単体・内部結合・外部結合・総合・受入の各テストを自動化できる。テストはテスト戦略・方針とカタログ概要を書き、後はコードから生成する方針のほうが良いのではないか
- indie の提起（2026-11-29）: utc-index-sample と utc-index-rulebook は単体テストで画面を扱わないとしているが、Storybook や Vitest で単体でも画面のテストはある程度できる
- indie の懸念（2026-11-29）: トレースの管理が面倒になる。良い方法を決めたい
- オーケストレーターの推奨は案 B（コードを正本にし、対象別は生成、手で書くのは受入のシナリオと自動化しないテストだけ）。担当 ARC・期限 2026-12-31 は indie の指定

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
