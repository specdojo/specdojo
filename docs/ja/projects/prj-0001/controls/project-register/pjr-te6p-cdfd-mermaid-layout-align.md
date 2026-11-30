---
specdojo:
  id: prj-0001:pjr-te6p-cdfd-mermaid-layout-align
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-29T00:05:09Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-30T11:36:53Z"
  conclusion: CDFD の Mermaid の記法ルールを、まとまりの囲み・担当のレーン・図の種類ごとの描き方に合わせた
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

| No  | 作業                                                             | 担当         | 状態 | メモ                                                                                 |
| --- | ---------------------------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------ |
| 1   | `cdfd-mermaid-rulebook` に図の種類ごとの描き方を足し、各章を直す | BA           | done | 「図の種類ごとの描き方」の章を足し、全体方針・本文構成・記述ガイド・禁止事項を直した |
| 2   | 主の CDFD の rulebook 3 つの Mermaid の記述をそろえる            | BA           | done | `flowchart TB` の記述と「D2 では」に限った記述を、記法を問わない書き方へ直した       |
| 3   | `lint:md` と親の検証を通す                                       | BA           | done | 例の 7 図を `tools/lint-mermaid.mjs` で確かめた。`lint:md` などは親の runner が流す  |
| 4   | 統合の後に `docs:build` で mermaid の例の描画を確かめる          | orchestrator | open | executor は `docs:build` を流さない決まりのため、統合の後にオーケストレーターが行う  |
| 5   | 文面を indie が確かめる                                          | indie        | open | 人の確認のため、executor は行えない                                                  |

## 5. 対応結果

### 5.1. 実施内容

- `cdfd-mermaid-rulebook` に「図の種類ごとの描き方」を足した。全体概要は `area` class の `subgraph` で業務のまとまりを囲み、プロセスグループ別は `lane` class の `subgraph` で担当のレーンを作って受け渡しに手順の番号を付け、ユースケース別は `sequenceDiagram` で描く。D2 と同じ意味の決まりは `cdfd-d2-rulebook` を参照し、Mermaid で表せない部分だけを書いた。
- 全体方針の方向を、全体概要とプロセスグループ別は `flowchart TB`（全体概要は `LR` も可）、ユースケース別は `sequenceDiagram` に改めた。本文構成の表に `classDef`・コンテナ・`class` 指定の行を足し、禁止事項を D2 にそろえて表にした。
- 担当はレーンで表すため、プロセスの表示ラベルに「（担当: ロール）」を付ける決まりと例を外した。
- `cdfd-uc-rulebook` の「Mermaid は `flowchart TB`」を `sequenceDiagram` に改め、`cdfd-rulebook`・`cdfd-overview-rulebook` の「D2 では」に限った囲み・凡例の記述を、記法を問わない書き方に改めた。
- 例の Mermaid は、文書サイトの mermaid 12.3.0 の構文検査（`node tools/lint-mermaid.mjs`）で 7 図とも通った。描画の確認はタスク 4 に残す。

### 5.2. 決めた点と理由

- 開始・終了の出来事: 参加者の種類 `boundary` にした。ほかの概念に使わない種類で、矢印の起点・終点にできるためである。ノートは矢印を結べず、既定の参加者ではプロセスと形状で区別できないため、使わないことにした。
- ほかの参加者の種類: データストアは `database`、物理保管は `collections`、外部主体は `actor`、参加単位は種類を指定しない既定の参加者にした。`database 名前` のキーワードの書き方は mermaid 12.3.0 で構文エラーになったため、`participant ID@{ "type": "..." } as 表示ラベル` の書き方に決めた。
- `sequenceDiagram` の線種: 線の太さを変えられないため、情報は `->>`（実線）、物は `-->>`（点線）とした。点線を応答に使わないことも書いた。
- `sequenceDiagram` の色: `classDef` を持たないため色を付けず、参加者の種類で区別することにした。
- 図の中の凡例: Mermaid には D2 の `d2-legend` に当たる仕組みがない。そのため D2 が図の中に載せる囲みの種類と線種は、図直後の注記に書くことにした。凡例用の `subgraph` は使わない（`subgraph` の決まりと食い違うため）。
- 囲みの色: D2 と同じ `area`（`#fafafa` / `#9e9e9e`）・`lane`（`#f3eef8` / `#9575cd`）とし、`subgraph` を置く図では `classDef` を必ず付けることにした。Mermaid の既定の囲みの塗りでは、まとまりとレーンを見分けられないためである。
- 戻りの線: Mermaid の `flowchart` には `a <- b` がない（構文エラーを確かめた）。そのため、渡す側から書いて並びを ELK に任せることにした。配置制御の線には `~~~` を使い、D2 と同じく、まとまりをまたぐ線とレーンどうしの線には使わないことにした。
- ノード ID: `end` は予約語のため ID に使わない、と書いた（D2 の例は `end` を ID にしている）。

### 5.3. CHANGELOG に書く事項

- 区分: Changed
- 文案: `cdfd-mermaid-rulebook` に図の種類ごとの描き方を足した。全体概要は `subgraph` による業務のまとまりの囲み、プロセスグループ別は担当のレーンと受け渡しの手順番号、ユースケース別は `sequenceDiagram`（開始・終了の出来事は `boundary` の参加者）で描く。あわせて主の CDFD の rulebook の Mermaid の記述をそろえた（PJR-TE6P）。

### 5.4. 残課題

- タスク 4（統合の後の `docs:build` による描画の確認）とタスク 5（indie による文面の確認）が残る。

## 6. 関連ドキュメント

- [[specdojo:cdfd-mermaid-rulebook|Mermaid を用いた概念データフロー図 作成ルール]]（変更先）
- [[specdojo:cdfd-d2-rulebook|D2 を用いた概念データフロー図 作成ルール]]（意味をそろえた正本。変更なし）
- [[specdojo:cdfd-overview-rulebook]]・[[specdojo:cdfd-rulebook]]・[[specdojo:cdfd-uc-rulebook]]（Mermaid の記述をそろえた）
- [[prj-0001:pjr-756e-cdfd-d2-layout-samples]]・[[prj-0001:pjr-dm1n-cdfd-diagram-layout]]（D2 の描き方を決めた項目）
