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

# 概念データフロー図（ユースケース別）: 欠品から補充まで（レーンを帯で描く比較版）

本書は正の sample ではなく、[[specdojo:cdfd-uc-sample|概念データフロー図（ユースケース別）: 欠品から補充まで]] のシーケンス図を、参加単位ごとの帯（`grid-rows`）の図に描き直した比較用の版であり、どちらの形を採るかは indie が決める。

## 1. 比較の範囲

図の中身（参加単位、データストア、受け渡し）は元の sample の「概念データフロー」と同じとし、レーンの描き方だけを変える。目的、適用範囲、プロセス領域、データストアは元の sample を正本とし、本書では再掲しない。

シーケンス図の参加単位の縦線は、すでに縦のレーンである。`sequence_diagram` は `grid-rows` と併用できないため、帯の形では図の種類を通常の図に替え、在庫・仕入・販売を横の帯にする。上から下への並びで表していた順序は、受け渡しのラベル先頭の番号で表す。データストアは、どの帯にも入れず、最下段の枠なしの帯へ並べる。

## 2. 概念データフロー

### 2.1. 欠品から売場補充まで

```d2
direction: down

classes: {
  lane: {
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
      font-color: "#000000"
    }
  }
  stores: {
    style: {
      fill: "transparent"
      stroke: "transparent"
      font-color: "#000000"
    }
  }
  process: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e3f2fd"
      stroke: "#1e88e5"
      font-color: "#000000"
    }
  }
  event: {
    shape: hexagon
    style: {
      fill: "#fff3e0"
      stroke: "#fb8c00"
      font-color: "#000000"
    }
  }
  store_master: {
    shape: cylinder
    style: {
      fill: "#e8f5e9"
      stroke: "#43a047"
      font-color: "#000000"
    }
  }
  store_transaction: {
    shape: cylinder
    style: {
      fill: "#c8e6c9"
      stroke: "#2e7d32"
      font-color: "#000000"
    }
  }
  physical_store: {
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

grid-rows: 4
grid-gap: 0

inventory_lane: "在庫" {
  class: lane
  grid-columns: 2
  start: "⚡ 在庫が補充基準を\n下回った" { class: event }
  inventory: "📦 在庫\nP-05〜P-06" { class: process }
}
purchasing_lane: "仕入" {
  class: lane
  purchasing: "🚚 仕入\nP-01〜P-02" { class: process }
}
sales_lane: "販売" {
  class: lane
  grid-columns: 2
  sales: "🛒 販売\nP-03〜P-04" { class: process }
  end: "⚡ 販売が売場商品を\n扱える" { class: event }
}
stores: "" {
  class: stores
  grid-columns: 4
  product_master: "📐 商品台帳" { class: store_master }
  inventory_record: "📒 在庫記録" { class: store_transaction }
  purchase_record: "📒 仕入記録" { class: store_transaction }
  display_shelf: "🏬 売場棚" { class: physical_store }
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

凡例は [[specdojo:cdfd-overview-sample|全体概要]] の「凡例（本プロダクト共通）」を参照する。

### 2.2. 例外時の戻り

```d2
direction: down

classes: {
  lane: {
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
      font-color: "#000000"
    }
  }
  process: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e3f2fd"
      stroke: "#1e88e5"
      font-color: "#000000"
    }
  }
}

grid-rows: 3
grid-gap: 0

inventory_lane: "在庫" {
  class: lane
  inventory: "📦 在庫\nP-05〜P-06" { class: process }
}
purchasing_lane: "仕入" {
  class: lane
  purchasing: "🚚 仕入\nP-01〜P-02" { class: process }
}
sales_lane: "販売" {
  class: lane
  sales: "🛒 販売\nP-03〜P-04" { class: process }
}

purchasing_lane.purchasing -> inventory_lane.inventory: "1. 不足項目・商品候補・現在庫・補充基準"
inventory_lane.inventory -> purchasing_lane.purchasing: "2. 修正・再承認済みの補充依頼"
sales_lane.sales -> purchasing_lane.purchasing: "3. 数量の差異・未確定の受入結果・配置状況"
purchasing_lane.purchasing -> sales_lane.sales: "4. 照合・配置確認済みの入荷数量・受入結果"
```

この図は例外時に戻る情報の線だけを描く。
