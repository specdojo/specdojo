---
specdojo:
  id: prj-0001:pjr-hhsd-cdfd-sequence-notation-rulebooks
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
  registered_at: "2026-11-29T02:37:19Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-756E
    - PJR-TE6P
---

# PJR-HHSD CDFD のシーケンス図の記法を、D2 と Mermaid の別の rulebook に分ける

## 1. 概要

ユースケース別のシーケンス図の記法を cdfd-d2-sequence-rulebook と cdfd-mermaid-sequence-rulebook に分け、今の 2 冊は flowchart の冊子として残す

## 2. 入力

- indie の指摘（2026-11-29）: Mermaid と D2 で、シーケンス図と flowchart は rulebook のファイルを分けたほうがよいのではないか
- indie の決定（2026-11-29）: 今の 2 冊は ID を変えずに flowchart の冊子として残し、シーケンス図の 2 冊を新しく作る（案 A）
- 担当 BA・期限 2026-12-31 は PJR-756E にそろえた（indie が変えてよい）

## 3. 完了条件

- CDFD のユースケース別の図（シーケンス図）の記法の決まりを、新しい 2 冊の rulebook（D2 は `cdfd-d2-sequence-rulebook`、Mermaid は `cdfd-mermaid-sequence-rulebook`）に分ける。今の `cdfd-d2-rulebook` と `cdfd-mermaid-rulebook` は ID を変えず、全体概要とプロセスグループ別（flowchart）の決まりの冊子として残す（indie の決定、2026-11-29、案 A）。
- 今の 2 冊から、シーケンス図だけに関わる決まり（`sequence_diagram`・`sequenceDiagram` の描き方、参加者の種類、開始・終了の出来事の表し方、線種など）を新しい冊子へ移し、重ねて残さない。
- 色・絵文字・凡例の考え方など両方に共通の決まりは flowchart の冊子に置き、シーケンス図の冊子からは wikilink で参照する。シーケンス図に当てはめるときの違いだけを、シーケンス図の冊子に書く。
- `cdfd-uc-rulebook` の `includes` をシーケンス図の 2 冊に、`cdfd-overview-rulebook` と `cdfd-rulebook` の `includes` を flowchart の 2 冊にそろえる。本文で記法の冊子を参照している箇所も合わせる。
- 新しい冊子は rulebook の作り方の標準と、ほかの記法の rulebook の書き方に合わせ、frontmatter・章の構成をそろえる。新しい冊子の id は kata の一覧（`kata list --kind rulebook`）に出ることを確かめる。
- `cdfd-uc-sample`・`cdfd-uc-template` など、ユースケース別の sample と template が記法の rulebook を参照している箇所があれば、新しい冊子に合わせる。
- 3 つの sample の図、過去の schedule の YAML、英語版（`docs/en/`）は変えない。
- `npm run -s lint:md`・`npm run lint:fm`・`npm run validate:schema` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                     | 担当  | 状態 | メモ |
| --- | -------------------------------------------------------- | ----- | ---- | ---- |
| 1   | シーケンス図の決まりを新しい 2 冊に移す                  | BA    | open | -    |
| 2   | 主の CDFD の rulebook 3 つの `includes` と参照をそろえる | BA    | open | -    |
| 3   | `lint:md`・`lint:fm`・`validate:schema` と親の検証を通す | BA    | open | -    |
| 4   | 文面と分け方を indie が確かめる                          | indie | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
