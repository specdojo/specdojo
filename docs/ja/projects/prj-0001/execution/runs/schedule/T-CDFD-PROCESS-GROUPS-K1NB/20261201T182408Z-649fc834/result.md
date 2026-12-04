---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-k1nb-20261201t182408z-649fc834
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-K1NB
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-K1NB/20261201T182408Z-649fc834/plan.md
  started_at: "2026-12-01T18:24:27.127Z"
  completed_at: "2026-12-01T18:29:30.781Z"
  agent: opus-executor
  execution: agent
  approach: condense
  targets:
    - cdfd-deprecation
  condense_records:
    - location: 4.1. マスタ・構成データ / 成果物カタログ / catalog の行「本グループでの利用」
      category: repetition
      action: delete
      reason: local_id を変えないことで Schedule のタスク ID と実行記録の対応が保たれるという主張は、3.1 の P-13-02 の業務目的と完了条件で既に示されており、ARC 向けの対応関係はプロセス表で引き続き確認できる
      cause:
        type: document
    - location: 8.1. 主要例外 / E-13-07 の行「停止範囲」と「本グループでの扱い」
      category: repetition
      action: merge
      reason: 状態を変えないことが 2 つのセルに重複していたため、停止範囲を「なし」にし、扱いを「警告を出し、状態を書き換えずに移動を続ける」の 1 文にまとめた。続行と状態不変の意味は保っている
      cause:
        type: document
    - location: 6. 個別プロセス主要入出力 の冒頭の一文「非推奨化の判断から保管庫への移動までを扱う。」
      category: repetition
      action: retain
      reason: 5. 概念データフローの導入文と似ているが、テンプレートがこの章の表の範囲を一文で要約するよう求めているため残す
      cause:
        type: kata
        kind: template
        location: cdfd-template「6. 個別プロセス主要入出力」の _TODO_「この表が扱う領域または業務上のまとまりを一文で要約する」
    - location: 7. 状態遷移の参照 の表の後の一文「P-13-02 は保管場所だけを変え、成果物の状態を変えない」
      category: table-prose
      action: retain
      reason: P-13-02 が状態遷移の表にない理由を示し、E-13-07 の状態不変とも整合を取る判断に要る制約のため残す
      cause:
        type: document
    - location: 1. 目的「恒久的な削除と復元を含めない承認境界を確かめ」
      category: repetition
      action: retain
      reason: 2. 適用範囲の対象外と内容は重なるが、PO が承認するときに判断する観点（承認境界）を示す文書の目的であり、判断に要るため残す
      cause:
        type: document
    - location: 5. 概念データフロー の図の後の注記「1〜3 で正常に終える場合は 4 以降を起動せず」
      category: figure-prose
      action: retain
      reason: 図だけでは読み取れない条件付きの経路と番号の範囲を示す記述で、テンプレートが経路ごとの番号の範囲の記載を求めているため残す
      cause:
        type: kata
        kind: template
        location: cdfd-template「5. 概念データフロー」図の後の _TODO_「条件で経路が分かれる図では、経路ごとの番号の範囲も書く」
---

# Condense Result

## 1. 実施内容

- 対象文書 `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md` の冗長さを整理しました。
- 具体的に、成果物カタログの行における重複した主張の削除と、主要例外 `E-13-07` のセル内での二重記述をまとめました。
- 一方で、テンプレート `cdfd-template` が要求する記述や、判断に必要な制約・条件となる 4 箇所については、理由を付して保持しています。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md`: 冗長な記述の削除および統合を行い、文書を簡潔化しました。

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（変更は docs/ja/product 配下の成果物だけで、plan / result / 個票を変更していない）

## 4. 進め方と実践の型の適用

condense

## 5. 修正・保持の記録

| 場所（修正前） | 種類 | 直し方 | 残した理由／意味の維持 | 原因 |
| --- | --- | --- | --- | --- |
| `4.1. マスタ・構成データ / 成果物カタログ / catalog の行「本グループでの利用」` | `repetition` | `delete` | `local_id を変えないことで Schedule のタスク ID と実行記録の対応が保たれるという主張は、3.1 の P-13-02 の業務目的と完了条件で既に示されており、ARC 向けの対応関係はプロセス表で引き続き確認できる` | `document` |
| `8.1. 主要例外 / E-13-07 の行「停止範囲」と「本グループでの扱い」` | `repetition` | `merge` | `状態を変えないことが 2 つのセルに重複していたため、停止範囲を「なし」にし、扱いを「警告を出し、状態を書き換えずに移動を続ける」の 1 文にまとめた。続行と状態不変の意味は保っている` | `document` |
| `6. 個別プロセス主要入出力 の冒頭の一文「非推奨化の判断から保管庫への移動までを扱う。」` | `repetition` | `retain` | `5. 概念データフローの導入文と似ているが、テンプレートがこの章の表の範囲を一文で要約するよう求めているため残す` | `kata:template; location=cdfd-template「6. 個別プロセス主要入出力」の _TODO_「この表が扱う領域または業務上のまとまりを一文で要約する」` |
| `7. 状態遷移の参照 の表の後の一文「P-13-02 は保管場所だけを変え、成果物の状態を変えない」` | `table-prose` | `retain` | `P-13-02 が状態遷移の表にない理由を示し、E-13-07 の状態不変とも整合を取る判断に要る制約のため残す` | `document` |
| `1. 目的「恒久的な削除と復元を含めない承認境界を確かめ」` | `repetition` | `retain` | `2. 適用範囲の対象外と内容は重なるが、PO が承認するときに判断する観点（承認境界）を示す文書の目的であり、判断に要るため残す` | `document` |
| `5. 概念データフロー の図の後の注記「1〜3 で正常に終える場合は 4 以降を起動せず」` | `figure-prose` | `retain` | `図だけでは読み取れない条件付きの経路と番号の範囲を示す記述で、テンプレートが経路ごとの番号の範囲の記載を求めているため残す` | `kata:template; location=cdfd-template「5. 概念データフロー」図の後の _TODO_「条件で経路が分かれる図では、経路ごとの番号の範囲も書く」` |
