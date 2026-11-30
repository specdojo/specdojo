---
specdojo:
  id: specdojo:cdfd-overview-lanes-sample
  type: flow
  status: draft
  rulebook: specdojo:cdfd-overview-rulebook
  based_on:
    - specdojo:cdfd-overview-sample
  supersedes: []
---

# 概念データフロー図（全体概要）: 駄菓子屋きぬや販売管理（レーンを帯で描く比較版）

本書は正の sample ではなく、[[specdojo:cdfd-overview-sample|概念データフロー図（全体概要）]] の業務のまとまりを囲みではなく帯（`grid-rows`）で描き直した比較用の版であり、どちらの形を採るかは indie が決める。

## 1. 比較の範囲

図の中身（プロセスグループの代表ノード、データストア、物理保管、外部主体、受け渡し）は元の sample の「概念データフロー（概要）」と同じとし、レーンの描き方だけを変える。目的、適用範囲、プロセス領域、データストア、詳細 CDFD 一覧、凡例、未決事項は元の sample を正本とし、本書では再掲しない。

全体概要は担当を図に出さないため、帯にするのは「商品の流れ」と「つけと締め」の二つの業務のまとまりとする。外部主体（顧客・仕入先）と、まとまりに属さない商品台帳は、最上段の枠なしの帯へ並べる。

## 2. 概念データフロー（概要）

```d2
direction: down

classes: {
  area: {
    style: {
      fill: "#fafafa"
      stroke: "#9e9e9e"
      font-color: "#000000"
    }
  }
  outside: {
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
  actor: {
    shape: rectangle
    style: {
      fill: "#f5f7fa"
      stroke: "#607d8b"
      font-color: "#000000"
    }
  }
  material_flow: {
    style: {
      stroke-width: 3
    }
  }
}

grid-rows: 3
grid-gap: 0

outside_band: "" {
  class: outside
  grid-columns: 3
  supplier: "🏭 仕入先" { class: actor }
  product_master: "📐 商品台帳" { class: store_master }
  customer: "🧑 顧客" { class: actor }
}
goods_flow: "商品の流れ" {
  class: area
  grid-columns: 4
  purchasing: "🚚 仕入\nP-01〜P-02" { class: process }
  sales: "🛒 販売\nP-03〜P-04" { class: process }
  inventory: "📦 在庫\nP-05〜P-06" { class: process }
  display_shelf: "🏬 売場棚" { class: physical_store }
  purchase_record: "📒 仕入記録" { class: store_transaction }
  inventory_record: "📒 在庫記録" { class: store_transaction }
  sales_record: "📒 販売記録" { class: store_transaction }
}
credit_and_closing: "つけと締め" {
  class: area
  grid-columns: 3
  customer_management: "👥 顧客\nP-07〜P-08" { class: process }
  closing: "🧮 締め\nP-09〜P-10" { class: process }
  customer_master: "📐 顧客台帳" { class: store_master }
  credit_ledger: "📒 つけ台帳" { class: store_transaction }
  daily_closing_record: "📒 日次締め記録" { class: store_transaction }
  monthly_report: "📊 月次報告" { class: store_transaction }
}

outside_band.product_master -> goods_flow.purchasing: "仕入先・発注単位"
goods_flow.purchasing <- goods_flow.inventory: "補充依頼"
outside_band.supplier <- goods_flow.purchasing: "発注"
outside_band.supplier -> goods_flow.purchasing: "商品" {
  class: material_flow
}
goods_flow.purchasing -> goods_flow.display_shelf: "商品" {
  class: material_flow
}
goods_flow.purchasing -> goods_flow.purchase_record: "仕入情報"
goods_flow.purchasing -> goods_flow.inventory_record: "入荷数量"
goods_flow.purchasing -> goods_flow.sales: "入荷数量・受入結果"
outside_band.customer -> goods_flow.sales: "購入依頼・支払"
goods_flow.display_shelf -> goods_flow.sales: "商品" {
  class: material_flow
}
goods_flow.sales -> outside_band.customer: "商品" {
  class: material_flow
}
outside_band.product_master -> goods_flow.sales: "売価"
credit_and_closing.customer_master -> goods_flow.sales: "つけ上限"
goods_flow.sales <- credit_and_closing.credit_ledger: "つけ残高"
goods_flow.sales -> goods_flow.sales_record: "販売情報"
goods_flow.sales -> credit_and_closing.credit_ledger: "つけ販売情報"
goods_flow.sales_record -> goods_flow.inventory: "販売数量"
outside_band.product_master -> goods_flow.inventory: "補充基準"
goods_flow.inventory -> goods_flow.inventory_record: "販売による出庫数量"
outside_band.customer -> credit_and_closing.customer_management: "登録依頼・つけの支払"
credit_and_closing.credit_ledger -> credit_and_closing.customer_management: "つけ残高"
credit_and_closing.customer_management -> credit_and_closing.customer_master: "顧客情報・つけ上限"
credit_and_closing.customer_management -> credit_and_closing.credit_ledger: "精算記録"
goods_flow.sales_record -> credit_and_closing.closing: "当日の販売"
goods_flow.purchase_record -> credit_and_closing.closing: "当日の仕入額"
goods_flow.inventory_record -> credit_and_closing.closing: "在庫差異"
credit_and_closing.credit_ledger -> credit_and_closing.closing: "つけ残高合計"
credit_and_closing.closing -> credit_and_closing.daily_closing_record: "日次締め"
credit_and_closing.closing -> credit_and_closing.monthly_report: "月次の売上・欠品・つけ残高"
credit_and_closing.closing -> outside_band.product_master: "売価・補充基準の見直し"
credit_and_closing.closing -> credit_and_closing.customer_master: "つけ上限の見直し"
```

記号は元の sample の「凡例（本プロダクト共通）」に従い、通常の線は情報、太線は物の流れを表す。
