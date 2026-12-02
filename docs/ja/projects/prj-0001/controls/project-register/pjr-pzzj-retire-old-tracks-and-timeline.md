---
specdojo:
  id: prj-0001:pjr-pzzj-retire-old-tracks-and-timeline
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  registered_at: "2026-12-02T13:15:30Z"
---

# PJR-PZZJ 使い終わった data-flow・data-flow-pdca の track と tml-index.yaml を廃棄する

## 1. 概要

docs:dev の warning で、data-flow・data-flow-pdca の track が strategy から作り直した結果と食い違い、tml-index.yaml が非推奨と出る。使っていないことを確かめてから廃棄する

## 2. 入力

- 使っていなければ廃棄する（2026-12-02 の利用者の判断）。tml-index.yaml の先頭の「削除は利用者が判断する（PJR-VYSC・PJR-JM29）」の判断に当たる
- data-flow と data-flow-pdca の track の最後のイベントは 2026-11-15。routine・job からは参照されていない（2026-12-02 のオーケストレーターの調べ）

## 3. 完了条件

- `data-flow`・`data-flow-pdca` の track（`docs/ja/projects/prj-0001/schedule/` の strategy と track）が使われていないことを確かめる。確かめるのは、終わっていないタスクが無いこと、ほかの track・strategy・epic・routine・job から参照されていないこと。結果を個票の対応結果に書く。
- 使われていなければ、schedule の rulebook とガイドにある廃棄・非推奨の決まりに従って廃棄する。決まりが無ければ、`status: deprecated` にして置き場を決め、決めた内容と理由を対応結果に書く。過去の実行記録（イベント・run）は消さない。
- `docs/ja/projects/prj-0001/timeline/tml-index.yaml` は、`dashboard build` が今も読んでいるため、無くしたときに dashboard の出力（全体計画の表示など）が変わらないかを確かめる。変わらなければ廃棄し、変わる場合は廃棄せずに、何が変わるかと移行に要ることを対応結果に書く。
- 廃棄の後に、`specdojo exec validate`・`specdojo schedule build`（対象の track）・`specdojo dashboard build` が通り、docs:dev の起動で出ていた track と strategy の食い違いの warning と、`tml-index.yaml` の非推奨の warning が出なくなることを確かめる。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。利用者向けの変更ではないため、「CHANGELOG に書く事項」は「なし」と書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
