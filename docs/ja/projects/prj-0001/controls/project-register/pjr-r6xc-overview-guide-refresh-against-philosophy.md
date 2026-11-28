---
specdojo:
  id: prj-0001:pjr-r6xc-overview-guide-refresh-against-philosophy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  registered_at: "2026-11-28T23:22:58Z"
  derived_from:
    - PJR-6V26
---

# PJR-R6XC 全体概要ガイドの SpecDojo Unit と基本的な流れを今の仕組みに合わせ、philosophy と突き合わせる

## 1. 概要

全体概要ガイドの SpecDojo Unit と基本的な流れの章の古い記述を今の仕組みに合わせ、全章を philosophy の 2 文書と突き合わせて食い違いを直す

## 2. 入力

- indie の指摘（2026-11-29）: specdojo-overview-guide の SpecDojo Unit と基本的な流れの記述が古いように見える。philosophy と整合が取れているかも確かめたい
- PJR-6V26 とは目的が違うため別の todo にした。6V26 の 2 回目（CSpE と Spec道の関係）が統合された後に流す（indie、2026-11-29）
- 担当・期限は未定

## 3. 完了条件

- `specdojo-overview-guide` の「SpecDojo Unit と二種類の文書」と「プロジェクトの基本的な流れ」の章で、今の仕組みと違う記述を洗い出し、直す。今の仕組みは、登録簿運用ガイド・実践の型活用ガイド・exec 運用ガイド・オーケストレーター運用ガイド・コマンドリファレンスなど今の版の文書で確かめる。洗い出した記述ごとに、どこが古いか・根拠の文書の名前・どう直したかを個票の対応結果に表で書く。
- 図（mermaid など）がある章は、図も本文と同じく今の仕組みに合わせる。
- `specdojo-overview-guide` の全章を、`specdojo-philosophy` と `needs-to-implementation-philosophy` と突き合わせ、用語・概念の関係・段の名前の食い違いを直す。食い違いがなかった章も、確かめたことを個票の対応結果に書く。
- philosophy の 2 文書は正本として変えない。philosophy 側を直すべきと判断したものは、直す案を個票の対応結果に書くだけにする。
- 理解の負債・CSpE・Spec道の記述（PJR-6V26 で書いたもの）は、意味を変えない。
- 英語版（`docs/en/`）・README は変えない。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                   | 担当  | 状態 | メモ |
| --- | ---------------------------------------------------------------------- | ----- | ---- | ---- |
| 1   | SpecDojo Unit と基本的な流れの章の古い記述を洗い出し、今の仕組みに直す | BA    | open | -    |
| 2   | 全章を philosophy の 2 文書と突き合わせ、食い違いを直す                | BA    | open | -    |
| 3   | `lint:md`・`validate:history-links` と親の検証を通す                   | BA    | open | -    |
| 4   | 文面を indie が確かめる                                                | indie | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
