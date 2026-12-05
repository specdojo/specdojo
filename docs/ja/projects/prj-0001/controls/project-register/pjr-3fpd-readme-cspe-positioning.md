---
specdojo:
  id: prj-0001:pjr-3fpd-readme-cspe-positioning
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-28T22:13:13Z"
  completed_at: "2026-11-29T21:22:26Z"
  conclusion: README と package.json の紹介文を CSpE の位置付けに合わせた
---

# PJR-3FPD README と package.json の紹介文を Continuous Specification Engineering の位置付けに合わせる

## 1. 概要

README 冒頭と package.json の description を、specdojo-philosophy の分野の定義（Continuous Specification Engineering）に合わせて直す。prj-0002 の PJR-P8G7 から移した

## 2. 入力

- prj-0002 の PJR-P8G7 から移した。specdojo 本体の修正は prj-0001 の責務にすると indie が決めた（2026-11-29）。prj-0001 の同期ブランチの設定は prj-0002 を知らないため --from で指せず、ここに書く。
- 正本は specdojo-philosophy の「分野: Continuous Specification Engineering」の章（定義の文・近い概念との関係・略称の扱い）。2026-11-29 の時点で、この章は prj-0002 の develop（commit 58d39fc6e3、prj-0002 の PJR-PW1Y）にだけあり、prj-0001 の develop にはない。章が prj-0001 に入るまで着手しない。
- README 冒頭の「SpecDojo は、Spec道（仕様道）の道場です。」を「SpecDojo は、Continuous Specification Engineering（愛称 Spec道）を実践する道場です。」の趣旨に直し、続く文の「仕様駆動開発のツールに対しては、その上流で…」は残す。定義の文と関係の表は再掲せず、正本の章を参照する一文を置く。参照の表示名は正本の H1 の「SpecDojo の考え方」に合わせる。
- 略称は CSpE（正本の「略称の扱い」）。使う場合は初出を「Continuous Specification Engineering（CSpE）」とする。CSE などの別の略称を書かない。
- package.json は保護された設定のため、executor は変えない。prj-0002 の P8G7 で作った description の案: A dojo for Continuous Specification Engineering (CSpE), the discipline of keeping specifications and designs current: record decisions with a register, author specs with kata, verify them through grading, and keep sharpening them with AI.

## 3. 完了条件

- README の日本語の冒頭の「SpecDojo は、Spec道（仕様道）の道場です。」を、「SpecDojo は、Continuous Specification Engineering（CSpE、愛称 Spec道）を実践する道場です。」の趣旨に直す。続く「仕様駆動開発のツールに対しては、その上流で…」の文は残し、`specdojo-philosophy` の分野の章の近い概念との関係の表と矛盾しないことを確かめる。
- 定義の文と関係の表は README に再掲せず、`specdojo-philosophy` の「分野: Continuous Specification Engineering」の章を参照する一文を置く。参照の表示名は正本の H1 に合わせ、リンクは README の既存の書き方（文書サイトの URL）に合わせる。
- 略称は CSpE だけを使う。CSE などの別の略称を書かない。
- prj-0002 の PJR-P8G7 で直した README の文（`git show 5e03e544f0 -- README.md` で読める）を参考にしてよい。
- README の英語の概要（English overview）は変えない。直すべきと判断した場合は、案を個票の対応結果に書く。
- `package.json` の `description` は保護された設定のため変えない。入力の案を確かめ、直した案を個票の対応結果と報告の `handoff` に書く。反映は indie の承認のもとで行う。
- `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                     | 担当  | 状態 | メモ                                                    |
| --- | -------------------------------------------------------- | ----- | ---- | ------------------------------------------------------- |
| 1   | README の日本語の冒頭を CSpE の位置付けに直す            | BA    | done | README 11 行目を直した                                  |
| 2   | `package.json` の `description` の案を対応結果に書く     | BA    | done | 案を対応結果に記載                                      |
| 3   | `lint:md` と親の検証を通す                               | BA    | done | prettier は通過。`lint:md` と親の検証は親 runner が実行 |
| 4   | 文面と `description` の案を indie が確かめ、案を反映する | indie | open | 人の承認が必要なため executor は実行しない              |

## 5. 対応結果

### 5.1. 実施内容

- README の日本語冒頭を「SpecDojo は、Continuous Specification Engineering（CSpE、愛称 Spec道）を実践する道場です。」に直し、`specdojo-philosophy` の章（H1「SpecDojo の考え方」）を文書サイトの URL で参照する一文を置いた。続く「仕様駆動開発のツールに対しては、その上流で…」の文は残した。正本の章が prj-0001 の develop に存在することを確認した。
- 定義の文と関係の表は再掲していない。略称は CSpE のみ。English overview は変えていない（直す必要なしと判断）。

### 5.2. package.json の description の案

`package.json` は保護された設定のため変えていない。現行は `Spec-Dō` 表記である。次の案への置換を indie の承認のもとで行う。

```text
A dojo for Continuous Specification Engineering (CSpE), the discipline of keeping specifications and designs current: record decisions with a register, author specs with kata, verify them through grading, and keep sharpening them with AI.
```

### 5.3. CHANGELOG に書く事項

`CHANGELOG.md` は変えていない。区分は Changed、文案は「README と `package.json` の紹介文を Continuous Specification Engineering（CSpE）の位置付けに合わせた」。

## 6. 関連ドキュメント

- `specdojo:specdojo-philosophy`（正本の章「分野: Continuous Specification Engineering」）
