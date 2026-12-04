---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-2p3v-20261201t180948z-23d2474a
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-2P3V
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-2P3V/20261201T180948Z-23d2474a/plan.md
  started_at: "2026-12-01T18:09:59.461Z"
  completed_at: "2026-12-01T18:15:13.075Z"
  agent: opus-executor
  execution: agent
  approach: condense
  targets:
    - cdfd-routine
  condense_records:
    - location: 個別プロセス主要入出力 > Job と定期実行の定義（節冒頭の一文）
      category: repetition
      action: delete
      reason: 「Job と定期実行の定義の記録を扱う。」は見出しを言い直しているだけで、表の範囲は見出しと表から読み取れるため、削っても意味は変わらない
      cause:
        type: document
    - location: 個別プロセス主要入出力 > 実行機会の判定から結果の記録まで（節冒頭の一文）
      category: repetition
      action: delete
      reason: 「定時の起動から要求、結果の記録までを扱う。」は見出しを言い直しているだけで、表の範囲は見出しと表から読み取れるため、削っても意味は変わらない
      cause:
        type: document
    - location: 概念データフロー > 2 つの図の直後の注記（凡例の参照先と線の種類）
      category: repetition
      action: retain
      reason: cdfd-rulebook は、凡例の参照先・使う線の種類・省略した流れ・共有ノードを図の直後に図ごとに書くよう求めているため、2 つの注記をまとめない
      cause:
        type: document
    - location: 個別プロセス主要入出力の表（6.1・6.2）
      category: figure-prose
      action: retain
      reason: cdfd-rulebook は、プロセス単位の入出力の正本を図ではなく「個別プロセス主要入出力」の表と定めているため、図と内容が重なっても残す
      cause:
        type: document
    - location: 冒頭の導入文（H1 の直後）
      category: canonical-restatement
      action: retain
      reason: どの全体概要のどのグループ（P-05〜P-06）を詳しくした文書かを示す唯一の記述で、全体概要との対応を確かめるのに要るため残す
      cause:
        type: document
    - location: 概念データフロー（章冒頭の、図を 2 つに分けた理由）
      category: unneeded-background
      action: retain
      reason: 定義と実行は起点も担当も異なるという、図の分け方を判断する根拠となる背景のため残す
      cause:
        type: document
---

# Condense Result

## 1. 実施内容

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md` において、見出しの言い直しに過ぎない冗長な記述を 2 箇所削除し、整理しました。
- 一方、凡例の注記、個別プロセスの主要入出力表、導入文、および図を分割した背景については、`cdfd-rulebook` の要求や判断根拠として必要であるため、維持しています。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`: 「個別プロセス主要入出力」の 2 つの小節において、見出しの内容を単に繰り返していた冒頭の一文を削除し、冗長さを整理しました。

## 3. 申し送り

- なし

## 4. 進め方と実践の型の適用

condense

## 5. 修正・保持の記録

| 場所（修正前） | 種類 | 直し方 | 残した理由／意味の維持 | 原因 |
| --- | --- | --- | --- | --- |
| `個別プロセス主要入出力 > Job と定期実行の定義（節冒頭の一文）` | `repetition` | `delete` | `「Job と定期実行の定義の記録を扱う。」は見出しを言い直しているだけで、表の範囲は見出しと表から読み取れるため、削っても意味は変わらない` | `document` |
| `個別プロセス主要入出力 > 実行機会の判定から結果の記録まで（節冒頭の一文）` | `repetition` | `delete` | `「定時の起動から要求、結果の記録までを扱う。」は見出しを言い直しているだけで、表の範囲は見出しと表から読み取れるため、削っても意味は変わらない` | `document` |
| `概念データフロー > 2 つの図の直後の注記（凡例の参照先と線の種類）` | `repetition` | `retain` | `cdfd-rulebook は、凡例の参照先・使う線の種類・省略した流れ・共有ノードを図の直後に図ごとに書くよう求めているため、2 つの注記をまとめない` | `document` |
| `個別プロセス主要入出力の表（6.1・6.2）` | `figure-prose` | `retain` | `cdfd-rulebook は、プロセス単位の入出力の正本を図ではなく「個別プロセス主要入出力」の表と定めているため、図と内容が重なっても残す` | `document` |
| `冒頭の導入文（H1 の直後）` | `canonical-restatement` | `retain` | `どの全体概要のどのグループ（P-05〜P-06）を詳しくした文書かを示す唯一の記述で、全体概要との対応を確かめるのに要るため残す` | `document` |
| `概念データフロー（章冒頭の、図を 2 つに分けた理由）` | `unneeded-background` | `retain` | `定義と実行は起点も担当も異なるという、図の分け方を判断する根拠となる背景のため残す` | `document` |
