---
specdojo:
  id: specdojo:cdfd-uc-lanes-sample
  type: flow
  status: draft
  rulebook: specdojo:cdfd-uc-rulebook
  based_on:
    - specdojo:cdfd-uc-sample
  supersedes: []
---

# 概念データフロー図（ユースケース別）: 欠品から補充まで（レーンを縦に並べる比較版）

本書は正の sample ではなく、[[specdojo:cdfd-uc-sample|概念データフロー図（ユースケース別）: 欠品から補充まで]] のシーケンス図を、BPMN の縦のレーンの形（参加単位ごとの列を左右に並べ、受け渡しを上から時系列に並べる形）の図に描き直した比較用の版であり、どちらの形を採るかは indie が決める。

## 1. 比較の範囲

図の中身（参加単位、データストア、受け渡し、手順の番号）は元の sample の「概念データフロー」と同じとし、レーンの描き方だけを変える。目的、適用範囲、プロセス領域、データストアは元の sample を正本とし、本書では再掲しない。

レーンと時点を格子で描くため、図の種類を `sequence_diagram` から通常の図に替える。最上位の `grid-columns` で参加単位ごとのレーンを列にし、各レーンを同じ数の `grid-rows` に分けて 1 行を 1 つの時点とする。することが無いマスには、枠と文字を透明にした同じ大きさの空のマスを置く。データストアは、よく受け渡すレーンの隣の 1 列にまとめる。

## 2. 概念データフロー

### 2.1. 欠品から売場補充まで

```d2
direction: down

classes: {
  lane: {
    grid-rows: 5
    vertical-gap: 100
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
      font-color: "#000000"
    }
  }
  store_lane: {
    grid-rows: 5
    vertical-gap: 100
    style: {
      fill: "#ffffff"
      stroke: "#9e9e9e"
      stroke-dash: 4
      font-color: "#000000"
    }
  }
  blank: {
    width: 220
    height: 90
    style: {
      fill: "transparent"
      stroke: "transparent"
      font-color: "transparent"
    }
  }
  process: {
    width: 220
    height: 90
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e3f2fd"
      stroke: "#1e88e5"
      font-color: "#000000"
    }
  }
  event: {
    width: 220
    height: 90
    shape: hexagon
    style: {
      fill: "#fff3e0"
      stroke: "#fb8c00"
      font-color: "#000000"
    }
  }
  store_master: {
    width: 220
    height: 90
    shape: cylinder
    style: {
      fill: "#e8f5e9"
      stroke: "#43a047"
      font-color: "#000000"
    }
  }
  store_transaction: {
    width: 220
    height: 90
    shape: cylinder
    style: {
      fill: "#c8e6c9"
      stroke: "#2e7d32"
      font-color: "#000000"
    }
  }
  physical_store: {
    width: 220
    height: 90
    shape: rectangle
    style: {
      border-radius: 20
      fill: "#c8e6c9"
      stroke: "#2e7d32"
      font-color: "#000000"
    }
  }
  material_flow: {
    style: {
      stroke-width: 3
    }
  }
}

# 列が担当のレーン、行が上からの時点。r<行> は、その時点にすることが無い空のマス
grid-columns: 4
grid-gap: 0

inventory_lane: "在庫" {
  class: lane
  width: 440
  start: "⚡ 在庫が補充基準を\n下回った" { class: event }
  inventory: "📦 在庫\nP-05〜P-06" { class: process }
  r3: "" { class: blank }
  r4: "" { class: blank }
  r5: "" { class: blank }
}
stores: "データストア" {
  class: store_lane
  width: 440
  product_master: "📐 商品台帳" { class: store_master }
  r2: "" { class: blank }
  inventory_record: "📒 在庫記録" { class: store_transaction }
  purchase_record: "📒 仕入記録" { class: store_transaction }
  display_shelf: "🏬 売場棚" { class: physical_store }
}
purchasing_lane: "仕入" {
  class: lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  purchasing: "🚚 仕入\nP-01〜P-02" { class: process }
  r4: "" { class: blank }
  r5: "" { class: blank }
}
sales_lane: "販売" {
  class: lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  r3: "" { class: blank }
  sales: "🛒 販売\nP-03〜P-04" { class: process }
  end: "⚡ 販売が売場商品を\n扱える" { class: event }
}

inventory_lane.start -> inventory_lane.inventory: "1. 起動条件"
stores.product_master -> inventory_lane.inventory: "2. 補充基準"
stores.inventory_record -> inventory_lane.inventory: "3. 在庫数量"
inventory_lane.inventory -> purchasing_lane.purchasing: "4. 補充依頼（商品・数量・承認）"
stores.product_master -> purchasing_lane.purchasing: "5. 仕入先・発注単位"
purchasing_lane.purchasing -> stores.purchase_record: "6. 発注・受入結果"
purchasing_lane.purchasing -> stores.inventory_record: "7. 入荷数量"
purchasing_lane.purchasing -> stores.display_shelf: "8. 受入品" { class: material_flow }
purchasing_lane.purchasing -> sales_lane.sales: "9. 入荷数量・受入結果"
stores.display_shelf -> sales_lane.sales: "10. 売場商品" { class: material_flow }
sales_lane.sales -> sales_lane.end: "11. 販売対象の引受結果"
```

レーンの並びは、在庫、データストア、仕入、販売である。商品台帳と在庫記録は、在庫と仕入の両方が同じノードを使う。凡例は [[specdojo:cdfd-overview-sample|全体概要]] の「凡例（本プロダクト共通）」を参照する。

### 2.2. 例外時の戻り

```d2
direction: down

classes: {
  lane: {
    grid-rows: 6
    vertical-gap: 100
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
      font-color: "#000000"
    }
  }
  blank: {
    width: 220
    height: 90
    style: {
      fill: "transparent"
      stroke: "transparent"
      font-color: "transparent"
    }
  }
  process: {
    width: 220
    height: 90
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e3f2fd"
      stroke: "#1e88e5"
      font-color: "#000000"
    }
  }
}

# 列が担当のレーン、行が上からの時点。r<行> は、その時点にすることが無い空のマス
grid-columns: 3
grid-gap: 0

inventory_lane: "在庫" {
  class: lane
  width: 440
  r1: "" { class: blank }
  inventory: "📦 在庫\nP-05〜P-06" { class: process }
  r3: "" { class: blank }
  r4: "" { class: blank }
  r5: "" { class: blank }
  r6: "" { class: blank }
}
purchasing_lane: "仕入" {
  class: lane
  width: 440
  purchasing: "🚚 仕入\nP-01〜P-02" { class: process }
  r2: "" { class: blank }
  purchasing_2: "🚚 仕入\nP-01〜P-02" { class: process }
  r4: "" { class: blank }
  purchasing_3: "🚚 仕入\nP-01〜P-02" { class: process }
  r6: "" { class: blank }
}
sales_lane: "販売" {
  class: lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  r3: "" { class: blank }
  sales: "🛒 販売\nP-03〜P-04" { class: process }
  r5: "" { class: blank }
  sales_2: "🛒 販売\nP-03〜P-04" { class: process }
}

purchasing_lane.purchasing -> inventory_lane.inventory: "1. 不足項目・商品候補・現在庫・補充基準"
inventory_lane.inventory -> purchasing_lane.purchasing_2: "2. 修正・再承認済みの補充依頼"
sales_lane.sales -> purchasing_lane.purchasing_3: "3. 数量の差異・未確定の受入結果・配置状況"
purchasing_lane.purchasing_3 -> sales_lane.sales_2: "4. 照合・配置確認済みの入荷数量・受入結果"
```

この図は例外時に戻る情報の線だけを描く。シーケンス図の縦線と同じく、仕入と販売は受け渡しの時点ごとに描き直した（仕入 3 回、販売 2 回）。
