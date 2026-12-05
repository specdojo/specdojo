---
specdojo:
  id: prj-0001:pjr-n31g-overview-guide-cspe-positioning
  type: project
  status: deprecated
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: rejected
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-28T22:14:08Z"
  completed_at: "2026-11-28T23:33:23Z"
  conclusion: PJR-6V26 の 3 回目の実行に含めた（同じ概要ガイドの同じ箇所を扱うため）
---

# PJR-N31G 概要ガイドの「SpecDojoとは」を Continuous Specification Engineering の位置付けに合わせる

## 1. 概要

specdojo-overview-guide の「SpecDojoとは」の位置付けの文を直し、分野の定義の正本を参照させる。prj-0002 の PJR-KGH2 から移した

## 2. 入力

- prj-0002 の PJR-KGH2 から移した。specdojo 本体の修正は prj-0001 の責務にすると indie が決めた（2026-11-29）。prj-0001 の同期ブランチの設定は prj-0002 を知らないため --from で指せず、ここに書く。
- 正本は specdojo-philosophy の「分野: Continuous Specification Engineering」の章（定義の文・近い概念との関係・略称の扱い）。2026-11-29 の時点で、この章は prj-0002 の develop（commit 58d39fc6e3、prj-0002 の PJR-PW1Y）にだけあり、prj-0001 の develop にはない。章が prj-0001 に入るまで着手しない。
- PJR-6V26（理解の負債を中心の課題として、概要・ガイド・philosophy の記述を見直す）も概要ガイドを扱うため、同じ箇所を二度直さないよう、6V26 との順番を決めてから着手する。
- 「SpecDojoとは」冒頭の「SpecDojo は、Spec道（仕様道）の道場です。」を「SpecDojo は、Continuous Specification Engineering（愛称 Spec道）を実践する道場です。」の趣旨に直し、正本の章への参照を置く。定義の文と関係の表は再掲しない。
- 同じ章の「仕様駆動開発のツールに対しては、その上流で仕様と設計の体系を担います。」は正本の関係の表と矛盾しないことを確かめて残す。「目的別の次の読み物」の「SpecDojoの考え方を理解する」で、specdojo-philosophy の案内に分野の定義が含まれると分かるようにする。
- 概要ガイドは status ready のため、変更は人間の確認を経る。略称を使う場合は CSpE とし、初出を「Continuous Specification Engineering（CSpE）」とする。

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
