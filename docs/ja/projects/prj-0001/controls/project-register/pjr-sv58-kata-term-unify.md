---
specdojo:
  id: prj-0001:pjr-sv58-kata-term-unify
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: medium
  registered_at: "2026-11-29T02:57:05Z"
---

# PJR-SV58 「実践の型」の言い方を「型」にそろえるか、範囲と移行の仕方を決める

## 1. 背景

文書・template の見出し・src の文言に残る「実践の型」を「型」にそろえるか、どこまでそろえ、利用者の文書の見出しをどう移すかを決める

## 2. 入力

- indie の指摘（2026-11-29）: 「実践の型」という言い方は「型」だけでよい気がする
- PJR-9G9Y で、実践体系を「型（Kata）」、遂行体系を「技（Waza）」に改めると決めた。「実践の型」はその前の言い方が残ったものとみられる
- 2026-11-29 の数: docs/ja/specdojo の 54 ファイルに 248 か所。rulebook と template の見出し「実践の型の適用」が 33 か所。src では plan・result・カタログなどに書き出す文言の 6 ファイル（src/exec/plans-core.ts・src/exec/results.ts・src/exec/review-kata.ts・src/catalog/build.ts・src/schedule/strategy-profiles.ts・src/schedule/strategy-generate-document.ts）。用語集の Kata の項目にもある
- 決めること: 範囲（ガイドだけか、文書全体と src の文言と template の見出しまでか）、「遂行の技」「実践の進め方」も「技」「流」にそろえるか、文書のタイトル（例: 実践の型活用ガイド）を変えるか、template の見出しを変える場合の利用者の文書の移行。文書の id は変えない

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
