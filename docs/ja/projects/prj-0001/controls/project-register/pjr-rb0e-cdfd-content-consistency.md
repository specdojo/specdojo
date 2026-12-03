---
specdojo:
  id: prj-0001:pjr-rb0e-cdfd-content-consistency
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-03T21:45:12Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-GHVT
---

# PJR-RB0E CDFD の文書の中身の食い違い（P-08 の経路など）を直す

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 2026-12-04 の grade（run id ghvt-cdfd-2026-12-04）で、cdfd-overview（needs-work 80）・cdfd-routine（84）・cdfd-uc-register（79）・cdfd-uc-routine（87）・cdfd-uc-schedule（79）が needs-work だった。指摘の多くは図の形ではなく中身の食い違い（登録項目が P-08 を経由するか、routine の次回判定の状態の置き場など）
- 利用者の判断（2026-12-04）: 食い違いを直す todo を起票してから、CDFD の確定に進む

## 3. 完了条件

- 上の 5 文書の grade の結果（`execution/grade/results/` の各文書の結果）の major の指摘を、1 件ずつ直す。直す先が CDFD の文書か、実装か、ほかの業務仕様の文書かを見分け、CDFD の文書の範囲で直せるものを直す。直さないものは理由と、どこで扱うべきかを個票の対応結果に表で書く。
- 文書どうしの食い違い（登録項目が P-08 を経由するか、など）は、全体概要とユースケース別・プロセスグループ別で同じ結論にそろえる。どちらを正とするかは実装（`src/`）の今の動きで確かめ、根拠のファイルと場所を書く。実装と食い違う場合は実装に無条件に合わせず、`_UNDECIDED_` として判断に要る点を書く。
- 図の形と色は変えない（新しい型の形のまま）。受け渡しを足したり消したりした場合は、その理由を書く。
- 文書の `status` は変えない。cdfd-uc-register は ready のまま中身が変わっているため、ready のままでよいかの判断に要る点を個票の対応結果に書く（判断は人が行う）。
- minor の指摘は直さなくてよい。直した文書を grade し直すのはオーケストレーターが行う。
- 作業を終える前に `npm run -s lint:md`・`npm run lint:d2` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
