---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-y365-20261201t183034z-2804d6a3
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-Y365
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-Y365/20261201T183034Z-2804d6a3/plan.md
  started_at: "2026-12-01T18:30:45.686Z"
  completed_at: "2026-12-01T18:37:37.332Z"
  agent: opus-executor
  execution: agent
  approach: condense
  targets:
    - cdfd-register
  condense_records:
    - location: 個別プロセス主要入出力 > 登録簿定義（P-02） の表の前の導入文
      category: table-prose
      action: delete
      reason: 見出しと表の列が示す入出力の範囲を言い直すだけの文で、削っても情報が失われない
      cause:
        type: document
    - location: 目的 と 適用範囲 > 対象 の範囲の列挙
      category: repetition
      action: retain
      reason: 目的は合意する境界と使い道を、適用範囲は扱う範囲と扱わない範囲を定めており、役割が違うため両方要る
      cause:
        type: document
    - location: 概念データフロー > 登録簿定義（P-02） の図の後の経路の説明
      category: figure-prose
      action: retain
      reason: どの番号の経路をどんな条件で通るか（epic のとき、不足事項が返されたとき、再開したとき）は図から読み取れず、凡例も全体概要への参照で済ませている
      cause:
        type: document
    - location: プロセス領域 の冒頭の段落
      category: canonical-restatement
      action: retain
      reason: 全体概要の内容を書き写さず、全体概要と概念データフローを正本として参照する宣言にとどまっている
      cause:
        type: document
    - location: 状態遷移の参照 の表の後の段落
      category: table-prose
      action: retain
      reason: 表にない P-02-02 の状態を変えないことと、cdfd-exec-cycle へ委ねる境界を示しており、STSD を再定義せずに本書の範囲を判断するのに要る
      cause:
        type: document
---

# Condense Result

## 1. 実施内容

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-register.md` において、冗長さの整理を実施した。
- 「個別プロセス主要入出力」セクションにおける、表の内容を言い直していた導入文（`table-prose`）を削除し、簡潔化した。
- その他の候補 4 件については、判断基準や境界の説明に必要な情報を保持しているため、維持（`retain`）した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-register.md`: 「個別プロセス主要入出力」セクションの表の前にある、内容を重複して説明していた導入文を削除し、冗長さを整理した。

## 3. 申し送り

- なし

## 4. 進め方と実践の型の適用

condense

## 5. 修正・保持の記録

| 場所（修正前） | 種類 | 直し方 | 残した理由／意味の維持 | 原因 |
| --- | --- | --- | --- | --- |
| `個別プロセス主要入出力 > 登録簿定義（P-02） の表の前の導入文` | `table-prose` | `delete` | `見出しと表の列が示す入出力の範囲を言い直すだけの文で、削っても情報が失われない` | `document` |
| `目的 と 適用範囲 > 対象 の範囲の列挙` | `repetition` | `retain` | `目的は合意する境界と使い道を、適用範囲は扱う範囲と扱わない範囲を定めており、役割が違うため両方要る` | `document` |
| `概念データフロー > 登録簿定義（P-02） の図の後の経路の説明` | `figure-prose` | `retain` | `どの番号の経路をどんな条件で通るか（epic のとき、不足事項が返されたとき、再開したとき）は図から読み取れず、凡例も全体概要への参照で済ませている` | `document` |
| `プロセス領域 の冒頭の段落` | `canonical-restatement` | `retain` | `全体概要の内容を書き写さず、全体概要と概念データフローを正本として参照する宣言にとどまっている` | `document` |
| `状態遷移の参照 の表の後の段落` | `table-prose` | `retain` | `表にない P-02-02 の状態を変えないことと、cdfd-exec-cycle へ委ねる境界を示しており、STSD を再定義せずに本書の範囲を判断するのに要る` | `document` |
