---
specdojo:
  id: prj-0001:pjr-te6p-cdfd-mermaid-layout-align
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
  registered_at: "2026-11-29T00:05:09Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-756E
    - PJR-DM1N
---

# PJR-TE6P CDFD の Mermaid の記法ルールを、まとまりの囲み・担当のレーン・シーケンス図の描き方にそろえる

## 1. 概要

PJR-DM1N と PJR-756E で D2 に決めた図の種類ごとの描き方を cdfd-mermaid-rulebook に足し、主の CDFD の rulebook の Mermaid の記述もそろえる

## 2. 入力

- indie の指摘（2026-11-29）: ユースケース別のシーケンス図は Mermaid でも描けるか。cdfd-mermaid-rulebook のメンテナンスも合わせて要るのではないか
- 今の cdfd-mermaid-rulebook は 3 種類の図を flowchart LR で描く決まりのまま。cdfd-uc-rulebook は記法の宣言がなければ Mermaid とし、ユースケース別を flowchart TB で描くと書いている（2026-11-29 の確認）
- Mermaid の sequenceDiagram は参加者を六角形にできない（参加者の種類は actor・database など）。D2 の `sequence_diagram` は shape: hexagon で開始・終了の出来事を六角形にしている
- 担当 BA・期限 2026-12-31 は PJR-756E にそろえた（indie が変えてよい）

## 3. 完了条件

- `cdfd-mermaid-rulebook` に、PJR-DM1N と PJR-756E で D2 に決めた図の種類ごとの描き方を、Mermaid で表す決まりとして足す。
  - 全体概要: `flowchart` の `subgraph` で業務のまとまりを囲み、まとまりの中に、主に読み書きするデータストアと物理保管を入れる。グループ自体を `subgraph` で表すことの禁止は、まとまりの囲みに限って外す。
  - プロセスグループ別: `subgraph` で担当ごとのレーンを作り、プロセスを担当のレーンに置く。データストアと物理保管はレーンの外に置く。受け渡しのラベルの先頭に手順の番号を付ける。
  - ユースケース別: `sequenceDiagram` で、参加する単位を縦の線に、受け渡しを上から順の矢印で描く。データストアは参加者の種類 `database` で表す。Mermaid の参加者は六角形にできないため、開始と終了の出来事の表し方を executor が決め、理由を個票の対応結果に書く。
  - 囲みの色と凡例の書き方を、D2 の決まり（`cdfd-d2-rulebook`）と意味がそろうように書く。
- `cdfd-mermaid-rulebook` の全体方針（方向の決まり）・本文構成・記述ガイド・禁止事項を、上の決まりと食い違わないように直す。
- `cdfd-uc-rulebook` と、図の描き方に触れる `cdfd-overview-rulebook`・`cdfd-rulebook` の Mermaid の記述（例: ユースケース別を `flowchart TB` で描く）を、上の決まりに合わせて直す。
- 決まりの例の Mermaid のコードを、文書サイトの mermaid（12.3）で描画できる形にする。`npm run docs:build` はオーケストレーターが統合の後に流すため、executor は流さない。
- `cdfd-d2-rulebook` と 3 つの sample、製品の CDFD は変えない。
- `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                             | 担当         | 状態 | メモ |
| --- | ---------------------------------------------------------------- | ------------ | ---- | ---- |
| 1   | `cdfd-mermaid-rulebook` に図の種類ごとの描き方を足し、各章を直す | BA           | open | -    |
| 2   | 主の CDFD の rulebook 3 つの Mermaid の記述をそろえる            | BA           | open | -    |
| 3   | `lint:md` と親の検証を通す                                       | BA           | open | -    |
| 4   | 統合の後に `docs:build` で mermaid の例の描画を確かめる          | orchestrator | open | -    |
| 5   | 文面を indie が確かめる                                          | indie        | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
