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

# 概念データフロー図（プロセスグループ別）: 仕入（レーンを縦に並べる比較版）

本書は正の sample ではなく、[[specdojo:cdfd-sample|概念データフロー図（プロセスグループ別）: 仕入]] の担当のレーンを、囲みではなく BPMN の縦のレーンの形（担当ごとの列を左右に並べ、手順を上から時系列に並べる形）で描き直した比較用の版であり、どちらの形を採るかは indie が決める。

## 1. 比較の範囲

図の中身（プロセス・起点イベント・データストア・受け渡し・参加者・手順の番号）は [[specdojo:cdfd-sample|cdfd-sample]] の「概念データフロー」と同じとし、レーンの描き方だけを変える。目的、適用範囲、プロセス領域、データストア、個別プロセス主要入出力、状態遷移の参照、主要例外は元の sample を正本とし、本書では再掲しない。

最上位の `grid-columns` で担当ごとのレーンを列にし、各レーンを同じ数の `grid-rows` に分けて 1 行を 1 つの時点とする。1 つの時点の行には手順を 1 つだけ置き、その時点にすることが無いマスには、枠と文字を透明にした同じ大きさの空のマスを置いて行の高さを揃える。データストアは、よく受け渡すレーンの隣の 1 列にまとめる。

## 2. 概念データフロー

### 2.1. 仕入計画（P-01）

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
  store_lane: {
    grid-rows: 6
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
}

# 列が担当のレーン、行が上からの時点。r<行> は、その時点にすることが無い空のマス
grid-columns: 4
grid-gap: 0

inventory_lane: "在庫グループ" {
  class: lane
  width: 440
  inventory_group: "📦 在庫グループ" { class: actor }
  request_received: "⚡ 在庫グループから\n補充依頼を受けた" { class: event }
  r3: "" { class: blank }
  r4: "" { class: blank }
  r5: "" { class: blank }
  r6: "" { class: blank }
}
owner_lane: "店主代表" {
  class: lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  order_determination: "🧮 発注内容確定\nP-01-01" { class: process }
  order_approved: "⚡ 店主代表が\n発注内容を承認した" { class: event }
  order_record_send: "📝 発注記録・送付\nP-01-02" { class: process }
  r6: "" { class: blank }
}
stores: "データストア" {
  class: store_lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  product_master: "📐 商品台帳" { class: store_master }
  purchase_record: "📒 仕入記録" { class: store_transaction }
  r5: "" { class: blank }
  r6: "" { class: blank }
}
supplier_lane: "仕入先" {
  class: lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  r3: "" { class: blank }
  r4: "" { class: blank }
  r5: "" { class: blank }
  supplier: "🏭 仕入先" { class: actor }
}

inventory_lane.inventory_group -> inventory_lane.request_received: "1. 補充依頼"
inventory_lane.request_received -> owner_lane.order_determination: "2. 起動条件"
owner_lane.order_determination <- stores.product_master: "3. 仕入先・発注単位"
owner_lane.order_determination -> owner_lane.order_approved: "4. 承認対象の発注内容"
owner_lane.order_approved -> owner_lane.order_record_send: "5. 起動条件"
owner_lane.order_record_send -> stores.purchase_record: "6. 発注内容"
owner_lane.order_record_send -> supplier_lane.supplier: "7. 発注"
```

レーンの並びは、在庫グループ、店主代表、データストア、仕入先である。凡例は [[specdojo:cdfd-overview-sample|全体概要]] の「凡例（本プロダクト共通）」を参照する。

### 2.2. 入荷検品（P-02）

```d2
direction: down

classes: {
  lane: {
    grid-rows: 17
    vertical-gap: 100
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
      font-color: "#000000"
    }
  }
  store_lane: {
    grid-rows: 17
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

supplier_lane: "仕入先" {
  class: lane
  width: 440
  supplier: "🏭 仕入先" { class: actor }
  goods_delivered: "⚡ 仕入先から\n商品が納品された" { class: event }
  r3: "" { class: blank }
  r4: "" { class: blank }
  r5: "" { class: blank }
  r6: "" { class: blank }
  r7: "" { class: blank }
  r8: "" { class: blank }
  r9: "" { class: blank }
  r10: "" { class: blank }
  r11: "" { class: blank }
  supplier_return: "🏭 仕入先" { class: actor }
  supplier_return_goods: "🏭 仕入先" { class: actor }
  r14: "" { class: blank }
  r15: "" { class: blank }
  r16: "" { class: blank }
  r17: "" { class: blank }
}
owner_lane: "店主代表" {
  class: lane
  grid-columns: 2
  horizontal-gap: 200
  r1_1: "" { class: blank }
  r1_2: "" { class: blank }
  r2_1: "" { class: blank }
  r2_2: "" { class: blank }
  r3_1: "" { class: blank }
  r3_2: "" { class: blank }
  r4_1: "" { class: blank }
  r4_2: "" { class: blank }
  r5_1: "" { class: blank }
  r5_2: "" { class: blank }
  r6_1: "" { class: blank }
  r6_2: "" { class: blank }
  r7_1: "" { class: blank }
  r7_2: "" { class: blank }
  r8_1: "" { class: blank }
  r8_2: "" { class: blank }
  r9_1: "" { class: blank }
  r9_2: "" { class: blank }
  rejected_goods_found: "⚡ 仕入記録確定後に\n返品対象がある" { class: event }
  r10_2: "" { class: blank }
  r11_1: "" { class: blank }
  return_handover: "↩️ 返品引渡し\nP-02-05" { class: process }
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
}
stores: "データストア" {
  class: store_lane
  width: 440
  r1: "" { class: blank }
  r2: "" { class: blank }
  r3: "" { class: blank }
  purchase_record_1: "📒 仕入記録" { class: store_transaction }
  purchase_record_2: "📒 仕入記録" { class: store_transaction }
  r6: "" { class: blank }
  purchase_record_3: "📒 仕入記録" { class: store_transaction }
  r8: "" { class: blank }
  r9: "" { class: blank }
  inventory_record: "📒 在庫記録" { class: store_transaction }
  purchase_record_4: "📒 仕入記録" { class: store_transaction }
  purchase_record_5: "📒 仕入記録" { class: store_transaction }
  r13: "" { class: blank }
  purchase_record_6: "📒 仕入記録" { class: store_transaction }
  r15: "" { class: blank }
  r16: "" { class: blank }
  display_shelf: "🏬 売場棚" { class: physical_store }
}
family_lane: "家族利用者代表" {
  class: lane
  grid-columns: 2
  horizontal-gap: 200
  r1_1: "" { class: blank }
  r1_2: "" { class: blank }
  r2_1: "" { class: blank }
  r2_2: "" { class: blank }
  receiving: "📥 入荷受入\nP-02-01" { class: process }
  r3_2: "" { class: blank }
  r4_1: "" { class: blank }
  order_matched: "⚡ 納品と発注内容の\n対応付けが完了した" { class: event }
  r5_1: "" { class: blank }
  r5_2: "" { class: blank }
  inspection: "🔍 入荷検品\nP-02-02" { class: process }
  r6_2: "" { class: blank }
  r7_1: "" { class: blank }
  inspection_done: "⚡ 検品が完了した" { class: event }
  r8_1: "" { class: blank }
  record_confirmation: "📝 仕入記録確定\nP-02-03" { class: process }
  r9_1: "" { class: blank }
  record_confirmed: "⚡ 仕入記録が\n確定された" { class: event }
  r10_1: "" { class: blank }
  r10_2: "" { class: blank }
  r11_1: "" { class: blank }
  r11_2: "" { class: blank }
  r12_1: "" { class: blank }
  r12_2: "" { class: blank }
  r13_1: "" { class: blank }
  r13_2: "" { class: blank }
  r14_1: "" { class: blank }
  accepted_goods_exist: "⚡ 仕入記録確定後に\n受入品がある" { class: event }
  shelf_replenishment: "📦 売場補充\nP-02-04" { class: process }
  r15_2: "" { class: blank }
  r16_1: "" { class: blank }
  r16_2: "" { class: blank }
  r17_1: "" { class: blank }
  r17_2: "" { class: blank }
}
sales_lane: "販売グループ" {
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
  r13: "" { class: blank }
  r14: "" { class: blank }
  r15: "" { class: blank }
  sales_group: "🛒 販売グループ" { class: actor }
  r17: "" { class: blank }
}

supplier_lane.supplier -> supplier_lane.goods_delivered: "1. 納品情報"
supplier_lane.supplier -> family_lane.receiving: "2. 納品商品" { class: material_flow }
supplier_lane.goods_delivered -> family_lane.receiving: "3. 起動条件"
family_lane.receiving <- stores.purchase_record_1: "4. 発注内容"
family_lane.receiving -> family_lane.order_matched: "5. 照合済みの納品"
family_lane.receiving -> stores.purchase_record_2: "6. 受入日時・数量"
family_lane.receiving -> family_lane.inspection: "7. 検品対象商品" { class: material_flow }
family_lane.order_matched -> family_lane.inspection: "8. 起動条件"
family_lane.inspection -> family_lane.inspection_done: "9. 検品結果"
family_lane.inspection_done -> family_lane.record_confirmation: "10. 起動条件"
family_lane.record_confirmation -> stores.purchase_record_3: "11. 仕入内容・検品結果"
family_lane.record_confirmation -> stores.inventory_record: "12. 入荷数量"
family_lane.record_confirmation -> family_lane.record_confirmed: "13. 確定結果"
family_lane.record_confirmed -> family_lane.accepted_goods_exist: "14. 受入品あり"
family_lane.accepted_goods_exist -> family_lane.shelf_replenishment: "15. 起動条件"
family_lane.inspection -> family_lane.shelf_replenishment: "16. 受入品" { class: material_flow }
family_lane.shelf_replenishment <- stores.purchase_record_6: "17. 確定済みの入荷数量・受入結果"
family_lane.shelf_replenishment -> stores.display_shelf: "18. 売場商品" { class: material_flow }
family_lane.shelf_replenishment -> sales_lane.sales_group: "19. 入荷数量・受入結果"
family_lane.record_confirmed -> owner_lane.rejected_goods_found: "20. 返品対象あり"
owner_lane.rejected_goods_found -> owner_lane.return_handover: "21. 起動条件"
family_lane.inspection -> owner_lane.return_handover: "22. 返品対象商品" { class: material_flow }
owner_lane.return_handover <- stores.purchase_record_4: "23. 返品対象の検品結果"
owner_lane.return_handover -> stores.purchase_record_5: "24. 返品情報"
supplier_lane.supplier_return <- owner_lane.return_handover: "25. 返品連絡"
supplier_lane.supplier_return_goods <- owner_lane.return_handover: "26. 返品商品" { class: material_flow }
```

レーンの並びは、仕入先、店主代表、データストア、家族利用者代表、販売グループである。仕入記録は使う時点ごとに 6 回、仕入先は返品連絡と返品商品を受ける時点に 1 回ずつ描き直した（BPMN のデータ参照の考え方）。店主代表と家族利用者代表のレーンは、時点の離れた受け渡しが手順を横切らないよう、中を 2 列に分けた。凡例は [[specdojo:cdfd-overview-sample|全体概要]] の「凡例（本プロダクト共通）」を参照する。
