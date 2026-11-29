---
specdojo:
  id: specdojo:cdfd-d2-sequence-rulebook
  type: rulebook
  deliverable_type: flow
  status: draft
  target_format: markdown
  recipe: not-needed
  sample: not-needed
  template: not-needed
  based_on:
    - specdojo:rulebook-authoring-standard
---

# D2 を用いたユースケース別概念データフロー図（シーケンス図） 作成ルール

Conceptual Data Flow Diagram Sequence Notation Rulebook for D2

D2 の `shape: sequence_diagram` でユースケース別 CDFD の受け渡しを時系列に表す記法ルールです。ユースケース別 CDFD の主 rulebook の `includes` から適用します。形状・色・絵文字・エッジラベル・凡例の考え方は [[specdojo:cdfd-d2-rulebook|D2 記法ルール]] を正とし、本書はシーケンス図に当てはめるときの違いだけを決めます。

## 1. 全体方針

- 先頭に `shape: sequence_diagram` を書き、`direction` は書きません。参加単位・データストア・物理保管と開始・終了の出来事を縦の線にし、受け渡しを起こる順に上から矢印で書きます。業務の順序は矢印の上下の並びだけが示します。
- 縦の線の形状は [[specdojo:cdfd-d2-rulebook|D2 記法ルール]] の対応表と同じ class（`process`・`event`・`store`・`physical_store`・`actor`）で区別します。情報と物の線種も同じです（物の流れは `material_flow` class）。
- 一画面で受け渡しを追いにくい場合の分割の目安は包含元が定めます。
- **共通の運用**: 役割は適用先のメンバー定義に、`status`・承認・改訂と廃止・未決事項の引き継ぎは [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] に従います。コードブロックは `npm run lint:d2` が終了コード 0 になることで確かめ、業務の受入確認に含めません。

## 2. 位置づけと用語定義

- **参加単位**: 包含元が定めるユースケースの参加者（プロセスグループの代表など）です。縦の線にし、その内部プロセスは描きません。
- **開始・終了の出来事**: 通常の流れの入口と出口の出来事です。「〜を下回った」「〜を記録した」のように発生を判断できる短い文にし、長ければ原文を保って `\n` で改行します。
- ノード ID と表示ラベルの付け方は [[specdojo:cdfd-d2-rulebook|D2 記法ルール]] の「位置づけと用語定義」に従います。

## 3. ファイル命名・ID規則

- 本 rulebook は独立した成果物を生成せず、`cdfd-uc-*.md` 内の D2 コードブロック（` ```d2 `）へ適用します。
- コードブロックに独立した文書 ID は付けず、包含する CDFD の ID と領域 ID で追跡します。分けた図の間では、共有する参加単位・データストアを同じ名称と領域 ID で接続し、引き渡し ID は付けません。

## 4. 推奨 Frontmatter 項目

成果物の `rulebook` は `specdojo:cdfd-uc-rulebook` とし、本記法を重複記載しません。記法単独では適用しません。

## 5. 本文構成（標準テンプレ）

コードは次表の順を基本とします。開始・終了の出来事は通常の流れ全体で必須とし、分割図や任意の戻りの図への再掲は不要です。

| 順序 | 区分                   | 必須     | 内容                                                                                     |
| ---- | ---------------------- | -------- | ---------------------------------------------------------------------------------------- |
| 1    | 図の形                 | ○        | `shape: sequence_diagram`                                                                |
| 2    | `classes` 定義         | ○        | 使う縦の線の大分類と `material_flow`。コンテナの class（`area`・`lane`）と凡例は置かない |
| 3    | 開始の出来事           | 条件付き | `class: event` の縦の線。一番左に宣言する                                                |
| 4    | 参加単位               | ○        | 正常系の通過順に宣言する                                                                 |
| 5    | 外部主体               | 任意     | 対象範囲外の入力元・出力先                                                               |
| 6    | データストア・物理保管 | 条件付き | 対象ケースで参照・更新するものだけ                                                       |
| 7    | 終了の出来事           | 条件付き | `class: event` の縦の線。一番右に宣言する                                                |
| 8    | 受け渡し               | ○        | ラベル付きエッジを起こる順に上から書く                                                   |
| 9    | 図直後の注記           | ○        | 共通凡例の参照（ない場合は既定凡例に従う旨）、使用線種、省略事項、共有する参加単位       |

## 6. 記述ガイド

### 6.1. 縦の線と出来事

- 縦の線は宣言した順に左から並ぶため、「本文構成（標準テンプレ）」の順に宣言します。
- 開始・終了の出来事には `class: event` を付けて六角形の縦の線にします。ノート（縦の線に付ける注記）は六角形にならないため、出来事をノートで表しません。
- 引き渡し条件のイベントは置かず、受け渡す情報・物を線のラベルで表します。

### 6.2. 受け渡しの矢印

- 最初の矢印は開始の出来事から最初の参加単位への「起動条件」、最後の矢印は最後の参加単位から終了の出来事への成果とします。
- 矢印の上下の並びが順序を表すため、手順の番号は付けません。
- 戻りも `a <- b` ではなく、渡す側から受け取る側へ `->` で書きます。縦の線の並びは宣言順で決まり、[[specdojo:cdfd-d2-rulebook|D2 記法ルール]] の「エッジ」にある `a <- b` による配置の制御が要らないためです。配置制御用の透明な線も使いません。
- 例外時の戻りの図も同じ書き方とし、開始・終了の出来事は包含元に従って省けます。
- groups（枠）と spans（活性区間）は使いません。CDFD は受け渡しだけを描くためです。

```d2
shape: sequence_diagram
classes: {
  process: {
    shape: rectangle
    style.border-radius: 8
  }
  event: {
    shape: hexagon
  }
  store: {
    shape: cylinder
  }
}
start: "在庫が補充基準を\n下回った" { class: event }
inventory: "在庫\nP-05〜P-06" { class: process }
purchasing: "仕入\nP-01〜P-02" { class: process }
inventory_record: "在庫記録" { class: store }
end: "仕入が入荷数量を\n記録した" { class: event }

start -> inventory: "起動条件"
inventory_record -> inventory: "在庫数量"
inventory -> purchasing: "補充依頼"
purchasing -> inventory_record: "入荷数量"
purchasing -> end: "入荷数量の記録結果"
```

### 6.3. 凡例と可読性

- 図直後の注記は [[specdojo:cdfd-d2-rulebook|D2 記法ルール]] の「凡例と可読性」に従います。共通凡例には、`sequence_diagram` の上からの並びが順序を表すことも書きます。
- 図の中には凡例を置きません。見本は全体概要の「凡例（本プロダクト共通）」の凡例の図に載せます（[[specdojo:cdfd-d2-rulebook|D2 記法ルール]] の「凡例と可読性」）。
- 物の流れを使わない場合は「`->` は情報・実行要求の流れ。本図は物の流れを対象外とする」と記述します。

### 6.4. 見栄えを整える最小限スタイル（任意）

色と絵文字は [[specdojo:cdfd-d2-rulebook|D2 記法ルール]] の「絵文字アイコン（任意）」と「見栄えを整える最小限スタイル（任意）」の割り当てを、縦の線の class にそのまま使います。

## 7. 禁止事項

<!-- prettier-ignore -->
| 禁止事項 | 理由 |
| --- | --- |
| ユースケース別 CDFD を `sequence_diagram` 以外で描く、出来事をノートで表す、groups・spans を使う | 時系列と出来事の形状が図の間でそろわなくなるため |
| 受け渡しに手順の番号を付ける、戻りを `<-` で書く、配置制御用の線を引く | 上からの並びと矢印の向きの意味が食い違うため |
| 参加単位の内部プロセスや引き渡し条件のイベントを縦の線にする | 参加単位の間の受け渡しを追えなくなるため |
