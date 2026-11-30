---
specdojo:
  id: specdojo:cdfd-lanes-sample
  type: flow
  status: draft
  rulebook: specdojo:cdfd-rulebook
  based_on:
    - specdojo:cdfd-sample
  supersedes: []
---

# 概念データフロー図（プロセスグループ別）: 仕入（レーンを帯で描く比較版）

本書は正の sample ではなく、[[specdojo:cdfd-sample|概念データフロー図（プロセスグループ別）: 仕入]] の担当のレーンを囲みではなく帯（`grid-rows`）で描き直した比較用の版であり、どちらの形を採るかは indie が決める。

## 1. 比較の範囲

図の中身（プロセス・起点イベント・データストア・受け渡し・参加者・手順の番号）は [[specdojo:cdfd-sample|cdfd-sample]] の「概念データフロー」と同じとし、レーンの描き方だけを変える。目的、適用範囲、プロセス領域、データストア、個別プロセス主要入出力、状態遷移の参照、主要例外は元の sample を正本とし、本書では再掲しない。

担当のレーンは、最上位の `grid-rows` で横に通した帯にする。データストアは、元の sample どおりどのレーンにも入れず、最下段の枠なしの帯へ並べる。

## 2. 概念データフロー

### 2.1. 仕入計画（P-01）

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
  actor: {
    shape: rectangle
    style: {
      fill: "#f5f7fa"
      stroke: "#607d8b"
      font-color: "#000000"
    }
  }
}

grid-rows: 4
grid-gap: 0

inventory_lane: "在庫グループ" {
  class: lane
  grid-columns: 2
  inventory_group: "📦 在庫グループ" { class: actor }
  request_received: "⚡ 在庫グループから補充依頼を受けた" { class: event }
}
owner_lane: "店主代表" {
  class: lane
  grid-columns: 3
  order_determination: "🧮 発注内容確定\nP-01-01" { class: process }
  order_approved: "⚡ 店主代表が発注内容を承認した" { class: event }
  order_record_send: "📝 発注記録・送付\nP-01-02" { class: process }
}
supplier_lane: "仕入先" {
  class: lane
  supplier: "🏭 仕入先" { class: actor }
}
stores: "" {
  class: stores
  grid-columns: 2
  product_master: "📐 商品台帳" { class: store_master }
  purchase_record: "📒 仕入記録" { class: store_transaction }
}

inventory_lane.inventory_group -> inventory_lane.request_received: "1. 補充依頼"
inventory_lane.request_received -> owner_lane.order_determination: "2. 起動条件"
owner_lane.order_determination <- stores.product_master: "3. 仕入先・発注単位"
owner_lane.order_determination -> owner_lane.order_approved: "4. 承認対象の発注内容"
owner_lane.order_approved -> owner_lane.order_record_send: "5. 起動条件"
owner_lane.order_record_send -> stores.purchase_record: "6. 発注内容"
owner_lane.order_record_send -> supplier_lane.supplier: "7. 発注"
```

### 2.2. 入荷検品（P-02）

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

grid-rows: 5
grid-gap: 0

supplier_lane: "仕入先" {
  class: lane
  grid-columns: 2
  supplier: "🏭 仕入先" { class: actor }
  goods_delivered: "⚡ 仕入先から商品が納品された" { class: event }
}
family_lane: "家族利用者代表" {
  class: lane
  grid-columns: 4
  receiving: "📥 入荷受入\nP-02-01" { class: process }
  order_matched: "⚡ 納品と発注内容の対応付けが完了した" { class: event }
  inspection: "🔍 入荷検品\nP-02-02" { class: process }
  inspection_done: "⚡ 検品が完了した" { class: event }
  record_confirmation: "📝 仕入記録確定\nP-02-03" { class: process }
  record_confirmed: "⚡ 仕入記録が確定された" { class: event }
  accepted_goods_exist: "⚡ 仕入記録確定後に受入品がある" { class: event }
  shelf_replenishment: "📦 売場補充\nP-02-04" { class: process }
}
sales_lane: "販売グループ" {
  class: lane
  sales_group: "🛒 販売グループ" { class: actor }
}
owner_lane: "店主代表" {
  class: lane
  grid-columns: 2
  rejected_goods_found: "⚡ 仕入記録確定後に返品対象がある" { class: event }
  return_handover: "↩️ 返品引渡し\nP-02-05" { class: process }
}
stores: "" {
  class: stores
  grid-columns: 3
  purchase_record: "📒 仕入記録" { class: store_transaction }
  inventory_record: "📒 在庫記録" { class: store_transaction }
  display_shelf: "🏬 売場棚" { class: physical_store }
}

supplier_lane.supplier -> supplier_lane.goods_delivered: "1. 納品情報"
supplier_lane.supplier -> family_lane.receiving: "2. 納品商品" { class: material_flow }
supplier_lane.goods_delivered -> family_lane.receiving: "3. 起動条件"
family_lane.receiving <- stores.purchase_record: "4. 発注内容"
family_lane.receiving -> family_lane.order_matched: "5. 照合済みの納品"
family_lane.receiving -> stores.purchase_record: "6. 受入日時・数量"
family_lane.receiving -> family_lane.inspection: "7. 検品対象商品" { class: material_flow }
family_lane.order_matched -> family_lane.inspection: "8. 起動条件"
family_lane.inspection -> family_lane.inspection_done: "9. 検品結果"
family_lane.inspection_done -> family_lane.record_confirmation: "10. 起動条件"
family_lane.record_confirmation -> stores.purchase_record: "11. 仕入内容・検品結果"
family_lane.record_confirmation -> stores.inventory_record: "12. 入荷数量"
family_lane.record_confirmation -> family_lane.record_confirmed: "13. 確定結果"
family_lane.record_confirmed -> family_lane.accepted_goods_exist: "14. 受入品あり"
family_lane.accepted_goods_exist -> family_lane.shelf_replenishment: "15. 起動条件"
family_lane.inspection -> family_lane.shelf_replenishment: "16. 受入品" { class: material_flow }
family_lane.shelf_replenishment <- stores.purchase_record: "17. 確定済みの入荷数量・受入結果"
family_lane.shelf_replenishment -> stores.display_shelf: "18. 売場商品" { class: material_flow }
family_lane.shelf_replenishment -> sales_lane.sales_group: "19. 入荷数量・受入結果"
family_lane.record_confirmed -> owner_lane.rejected_goods_found: "20. 返品対象あり"
owner_lane.rejected_goods_found -> owner_lane.return_handover: "21. 起動条件"
family_lane.inspection -> owner_lane.return_handover: "22. 返品対象商品" { class: material_flow }
owner_lane.return_handover <- stores.purchase_record: "23. 返品対象の検品結果"
owner_lane.return_handover -> stores.purchase_record: "24. 返品情報"
supplier_lane.supplier <- owner_lane.return_handover: "25. 返品連絡"
supplier_lane.supplier <- owner_lane.return_handover: "26. 返品商品" { class: material_flow }
```

凡例は [[specdojo:cdfd-overview-sample|全体概要]] の「凡例（本プロダクト共通）」を参照する。帯の順序は、仕入先、家族利用者代表、販売グループ、店主代表、データストアである。
