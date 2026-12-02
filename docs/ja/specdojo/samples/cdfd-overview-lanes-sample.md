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

# 概念データフロー図（全体概要）: 駄菓子屋きぬや販売管理（レーンを縦に並べる比較版）

本書は正の sample ではなく、[[specdojo:cdfd-overview-sample|概念データフロー図（全体概要）]] の業務のまとまりを、囲みではなく BPMN の縦のレーンの形（参加者と業務のまとまりごとの列を左右に並べ、上から処理の順に並べる形）で描き直した比較用の版であり、どちらの形を採るかは indie が決める。

## 1. 比較の範囲

図の中身（プロセスグループの代表ノード、データストア、物理保管、外部主体、受け渡し）は元の sample の「概念データフロー（概要）」と同じとし、レーンの描き方だけを変える。目的、適用範囲、プロセス領域、データストア、詳細 CDFD 一覧、凡例、未決事項は元の sample を正本とし、本書では再掲しない。

全体概要は担当を図に出さないため、レーンは外部主体（仕入先・顧客）と二つの業務のまとまり（商品の流れ・つけと締め）とする。最上位の `grid-columns` でレーンを列にし、各レーンを同じ数の `grid-rows` に分けて、上から補充、仕入、販売、顧客、締めの順に 1 行へ代表ノードを 1 つだけ置く。することが無いマスには、枠と文字を透明にした同じ大きさの空のマスを置く。データストアは二つのまとまりの間の 1 列にまとめ、締めが 8 つのデータストアを使うため、列の中を 2 列に分けた。

## 2. 概念データフロー（概要）

```d2
direction: down

classes: {
  lane: {
    grid-rows: 22
    vertical-gap: 130
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
      font-color: "#000000"
    }
  }
  store_lane: {
    grid-rows: 22
    vertical-gap: 130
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
  actor: {
    width: 220
    height: 90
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

# 列が担当のレーン、行が上からの時点。r<行> は、その時点にすることが無い空のマス
grid-columns: 5
grid-gap: 0

supplier_side: "仕入先" {
  class: lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  r3: "" { class: blank }
  r4: "" { class: blank }
  supplier: "🏭 仕入先" { class: actor }
  r6: "" { class: blank }
  supplier_2: "🏭 仕入先" { class: actor }
  r8: "" { class: blank }
  r9: "" { class: blank }
  r10: "" { class: blank }
  r11: "" { class: blank }
  r12: "" { class: blank }
  r13: "" { class: blank }
  r14: "" { class: blank }
  r15: "" { class: blank }
  r16: "" { class: blank }
  r17: "" { class: blank }
  r18: "" { class: blank }
  r19: "" { class: blank }
  r20: "" { class: blank }
  r21: "" { class: blank }
  r22: "" { class: blank }
}
goods_flow: "商品の流れ" {
  class: lane
  grid-columns: 2
  horizontal-gap: 200
  r1_1: "" { class: blank }
  r1_2: "" { class: blank }
  r2_1: "" { class: blank }
  inventory: "📦 在庫\nP-05〜P-06" { class: process }
  r3_1: "" { class: blank }
  r3_2: "" { class: blank }
  r4_1: "" { class: blank }
  r4_2: "" { class: blank }
  r5_1: "" { class: blank }
  r5_2: "" { class: blank }
  purchasing: "🚚 仕入\nP-01〜P-02" { class: process }
  r6_2: "" { class: blank }
  r7_1: "" { class: blank }
  r7_2: "" { class: blank }
  r8_1: "" { class: blank }
  r8_2: "" { class: blank }
  r9_1: "" { class: blank }
  sales: "🛒 販売\nP-03〜P-04" { class: process }
  r10_1: "" { class: blank }
  r10_2: "" { class: blank }
  r11_1: "" { class: blank }
  r11_2: "" { class: blank }
  r12_1: "" { class: blank }
  r12_2: "" { class: blank }
  r13_1: "" { class: blank }
  r13_2: "" { class: blank }
  r14_1: "" { class: blank }
  r14_2: "" { class: blank }
  r15_1: "" { class: blank }
  r15_2: "" { class: blank }
  r16_1: "" { class: blank }
  r16_2: "" { class: blank }
  r17_1: "" { class: blank }
  r17_2: "" { class: blank }
  r18_1: "" { class: blank }
  r18_2: "" { class: blank }
  r19_1: "" { class: blank }
  r19_2: "" { class: blank }
  r20_1: "" { class: blank }
  r20_2: "" { class: blank }
  r21_1: "" { class: blank }
  r21_2: "" { class: blank }
  r22_1: "" { class: blank }
  r22_2: "" { class: blank }
}
stores: "データストア" {
  class: store_lane
  grid-columns: 2
  horizontal-gap: 200
  product_master: "📐 商品台帳" { class: store_master }
  r1_2: "" { class: blank }
  sales_record: "📒 販売記録" { class: store_transaction }
  r2_2: "" { class: blank }
  inventory_record: "📒 在庫記録" { class: store_transaction }
  r3_2: "" { class: blank }
  product_master_2: "📐 商品台帳" { class: store_master }
  r4_2: "" { class: blank }
  purchase_record: "📒 仕入記録" { class: store_transaction }
  r5_2: "" { class: blank }
  inventory_record_2: "📒 在庫記録" { class: store_transaction }
  r6_2: "" { class: blank }
  display_shelf: "🏬 売場棚" { class: physical_store }
  product_master_3: "📐 商品台帳" { class: store_master }
  r8_1: "" { class: blank }
  r8_2: "" { class: blank }
  r9_1: "" { class: blank }
  r9_2: "" { class: blank }
  customer_master: "📐 顧客台帳" { class: store_master }
  credit_ledger: "📒 つけ台帳" { class: store_transaction }
  credit_ledger_2: "📒 つけ台帳" { class: store_transaction }
  r11_2: "" { class: blank }
  sales_record_2: "📒 販売記録" { class: store_transaction }
  r12_2: "" { class: blank }
  r13_1: "" { class: blank }
  credit_ledger_3: "📒 つけ台帳" { class: store_transaction }
  r14_1: "" { class: blank }
  customer_master_2: "📐 顧客台帳" { class: store_master }
  r15_1: "" { class: blank }
  credit_ledger_4: "📒 つけ台帳" { class: store_transaction }
  r16_1: "" { class: blank }
  sales_record_3: "📒 販売記録" { class: store_transaction }
  r17_1: "" { class: blank }
  purchase_record_2: "📒 仕入記録" { class: store_transaction }
  r18_1: "" { class: blank }
  inventory_record_3: "📒 在庫記録" { class: store_transaction }
  credit_ledger_5: "📒 つけ台帳" { class: store_transaction }
  r19_2: "" { class: blank }
  customer_master_3: "📐 顧客台帳" { class: store_master }
  daily_closing_record: "📒 日次締め記録" { class: store_transaction }
  r21_1: "" { class: blank }
  monthly_report: "📊 月次報告" { class: store_transaction }
  r22_1: "" { class: blank }
  product_master_4: "📐 商品台帳" { class: store_master }
}
credit_and_closing: "つけと締め" {
  class: lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  r3: "" { class: blank }
  r4: "" { class: blank }
  r5: "" { class: blank }
  r6: "" { class: blank }
  r7: "" { class: blank }
  r8: "" { class: blank }
  r9: "" { class: blank }
  r10: "" { class: blank }
  r11: "" { class: blank }
  r12: "" { class: blank }
  customer_management: "👥 顧客\nP-07〜P-08" { class: process }
  r14: "" { class: blank }
  r15: "" { class: blank }
  r16: "" { class: blank }
  r17: "" { class: blank }
  r18: "" { class: blank }
  closing: "🧮 締め\nP-09〜P-10" { class: process }
  r20: "" { class: blank }
  r21: "" { class: blank }
  r22: "" { class: blank }
}
customer_side: "顧客" {
  class: lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  r3: "" { class: blank }
  r4: "" { class: blank }
  r5: "" { class: blank }
  r6: "" { class: blank }
  r7: "" { class: blank }
  customer: "🧑 顧客" { class: actor }
  r9: "" { class: blank }
  customer_2: "🧑 顧客" { class: actor }
  r11: "" { class: blank }
  customer_3: "🧑 顧客" { class: actor }
  r13: "" { class: blank }
  r14: "" { class: blank }
  r15: "" { class: blank }
  r16: "" { class: blank }
  r17: "" { class: blank }
  r18: "" { class: blank }
  r19: "" { class: blank }
  r20: "" { class: blank }
  r21: "" { class: blank }
  r22: "" { class: blank }
}

stores.product_master_2 -> goods_flow.purchasing: "仕入先・発注単位"
goods_flow.purchasing <- goods_flow.inventory: "補充依頼"
supplier_side.supplier_2 <- goods_flow.purchasing: "発注"
supplier_side.supplier -> goods_flow.purchasing: "商品" { class: material_flow }
goods_flow.purchasing -> stores.display_shelf: "商品" { class: material_flow }
goods_flow.purchasing -> stores.purchase_record: "仕入情報"
goods_flow.purchasing -> stores.inventory_record_2: "入荷数量"
goods_flow.purchasing -> goods_flow.sales: "入荷数量・受入結果"
customer_side.customer -> goods_flow.sales: "購入依頼・支払"
stores.display_shelf -> goods_flow.sales: "商品" { class: material_flow }
goods_flow.sales -> customer_side.customer_2: "商品" { class: material_flow }
stores.product_master_3 -> goods_flow.sales: "売価"
stores.customer_master -> goods_flow.sales: "つけ上限"
goods_flow.sales <- stores.credit_ledger: "つけ残高"
goods_flow.sales -> stores.sales_record_2: "販売情報"
goods_flow.sales -> stores.credit_ledger_2: "つけ販売情報"
stores.sales_record -> goods_flow.inventory: "販売数量"
stores.product_master -> goods_flow.inventory: "補充基準"
goods_flow.inventory -> stores.inventory_record: "販売による出庫数量"
customer_side.customer_3 -> credit_and_closing.customer_management: "登録依頼・つけの支払"
stores.credit_ledger_3 -> credit_and_closing.customer_management: "つけ残高"
credit_and_closing.customer_management -> stores.customer_master_2: "顧客情報・つけ上限"
credit_and_closing.customer_management -> stores.credit_ledger_4: "精算記録"
stores.sales_record_3 -> credit_and_closing.closing: "当日の販売"
stores.purchase_record_2 -> credit_and_closing.closing: "当日の仕入額"
stores.inventory_record_3 -> credit_and_closing.closing: "在庫差異"
stores.credit_ledger_5 -> credit_and_closing.closing: "つけ残高合計"
credit_and_closing.closing -> stores.daily_closing_record: "日次締め"
credit_and_closing.closing -> stores.monthly_report: "月次の売上・欠品・つけ残高"
credit_and_closing.closing -> stores.product_master_4: "売価・補充基準の見直し"
credit_and_closing.closing -> stores.customer_master_3: "つけ上限の見直し"
```

レーンの並びは、仕入先、商品の流れ、データストア、つけと締め、顧客である。データストアは使う時点ごとに描き直した（商品台帳 4 回、つけ台帳 5 回、販売記録・在庫記録・顧客台帳 3 回、仕入記録 2 回）。仕入先と顧客も、受け渡しの向きと時点ごとに描き直した。記号は元の sample の「凡例（本プロダクト共通）」に従い、通常の線は情報、太線は物の流れを表す。
