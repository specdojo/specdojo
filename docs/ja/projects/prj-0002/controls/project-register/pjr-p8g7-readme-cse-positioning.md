---
specdojo:
  id: prj-0002:pjr-p8g7-readme-cse-positioning
  type: project
  status: deprecated
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: rejected
  priority: medium
  owner: BA
  registered_at: "2026-11-21T09:48:15Z"
  due_on: null
  completed_at: "2026-11-28T22:15:15Z"
  conclusion: specdojo 本体の修正は prj-0001 の責務とするため、prj-0001 の PJR-3FPD へ移した。prj-0002 で直した README は feature/prj-0002/playbook-scope で P8G7 の前に戻した
  derived_from:
    - PJR-PW1Y
  commit_type: docs
---

# PJR-P8G7 README と package.json の紹介文を Continuous Specification Engineering の位置付けに合わせる

## 1. 概要

README 冒頭と package.json の description を、specdojo-philosophy の分野の定義に合わせて直す

## 2. 入力

- 正本は specdojo-philosophy の「分野: Continuous Specification Engineering」の章（定義の文・近い概念との関係・略称の扱い）。
- README 冒頭の「SpecDojo は、Spec道（仕様道）の道場です。」を「SpecDojo は、Continuous Specification Engineering（愛称 Spec道）を実践する道場です。」の趣旨に直し、続く文の「仕様駆動開発のツールに対しては、その上流で…」は残す。定義の文と関係の表は再掲せず、正本の章を参照する一文を置く。
- package.json の description（npm に出る英語の紹介文）を、正本の英語の定義の文に合わせて Continuous Specification Engineering を含む文へ直す。
- 略称は CSpE（正本の「略称の扱い」）。使う場合は初出を「Continuous Specification Engineering（CSpE）」とする。CSE などの別の略称を書かない。

## 3. 完了条件

- README 冒頭で、SpecDojo が Continuous Specification Engineering（愛称 Spec道）を実践する道場であることが読み取れる。
- README から specdojo-philosophy の分野の定義の章を参照でき、定義の文と関係の表を再掲していない。
- `package.json` は保護された設定のため、executor は変更しない。`description` を英語の定義の文と矛盾しない文にする案を、個票の対応結果と報告の `handoff` に書く。反映は利用者の承認のもとで行う。
- 略称を使う場合は CSpE で、初出が「Continuous Specification Engineering（CSpE）」になっている。CSE などの別の略称を使っていない。
- `npm run lint:md` が通る。
- 2 回目の実行（2026-11-28）: README の正本の章への参照の表示名を、正本の H1 の「SpecDojo の考え方」に合わせる。ほかの文は変えない。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                                           |
| --- | ------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------- |
| 1   | README 冒頭の位置付けの文を直し、正本の章への参照を置く | BA   | done | 反映済み                                                       |
| 2   | `package.json` の `description` を直す                  | BA   | open | 保護された設定のため executor は変更しない。案を対応結果に記載 |

## 5. 対応結果

- `README.md` 冒頭を「Continuous Specification Engineering（CSpE、愛称 Spec道）を実践する道場」へ直し、正本の章への参照を置いた。定義の文と関係の表は再掲していない。続く「仕様駆動開発のツールに対しては、その上流で…」は残した。
- `package.json` は保護された設定のため変更していない。`description` の案（利用者の承認のもとで反映する）:
  `A dojo for Continuous Specification Engineering (CSpE), the discipline of keeping specifications and designs current: record decisions with a register, author specs with kata, verify them through grading, and keep sharpening them with AI.`
- 2 回目の実行（2026-11-28）: README の正本の章への参照の表示名を「SpecDojo の哲学」から正本 H1 の「SpecDojo の考え方」へ直した。ほかの文は変えていない。
- 残課題: 上記 `description` の反映（承認待ち）。

## 6. 関連ドキュメント

- [[specdojo:specdojo-philosophy]]: 正本。「分野: Continuous Specification Engineering」の章。
- [[prj-0002:pjr-pw1y-cse-definition]]: 派生元。定義の文・関係の表・略称の扱いと反映の範囲の決定。
- README（リポジトリルートの `README.md`）と `package.json`: 対象。
