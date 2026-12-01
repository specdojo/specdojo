---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-5r15-20261201t181613z-340f9773
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-5R15
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-5R15/20261201T181613Z-340f9773/plan.md
  started_at: "2026-12-01T18:16:23.970Z"
  completed_at: "2026-12-01T18:22:11.987Z"
  agent: opus-executor
  execution: agent
  approach: condense
  targets:
    - cdfd-schedule
  condense_records:
    - location: 個別プロセス主要入出力 > 成果物カタログ定義（P-03）の導入文「管理対象の判断からカタログの確定までの、判定と定義の入出力を示す。」
      category: table-prose
      action: delete
      reason: 見出しと表の列名（主要入力・主要出力）を言い直しているだけで、判断に使う情報がない。表は変えていない。
      cause:
        type: kata
        kind: sample
        location: cdfd-sample.md 276行目「次の表は、各プロセスが受け取る入力と渡す出力、読み書きするデータストアを、概念データフローの線と同じ名称で示す。」
    - location: 個別プロセス主要入出力 > スケジュール計画展開（P-04）の導入文「カタログ整備から実行要求までの、戦略・計画・手順の入出力を示す。」
      category: table-prose
      action: delete
      reason: 見出しと表の内容を言い直しているだけで、判断に使う情報がない。表は変えていない。
      cause:
        type: kata
        kind: sample
        location: cdfd-sample.md 276行目「次の表は、各プロセスが受け取る入力と渡す出力、読み書きするデータストアを、概念データフローの線と同じ名称で示す。」
    - location: 個別プロセス主要入出力 > 進捗可視化報告と派生生成閲覧提供（P-09・P-10）の導入文「報告時期または生成要求から、報告と派生ビュー・索引の提供までの入出力を示す。」
      category: table-prose
      action: delete
      reason: 見出しと表の内容を言い直しているだけで、判断に使う情報がない。表は変えていない。
      cause:
        type: kata
        kind: sample
        location: cdfd-sample.md 276行目「次の表は、各プロセスが受け取る入力と渡す出力、読み書きするデータストアを、概念データフローの線と同じ名称で示す。」
    - location: 概念データフロー > 3つの図の後の注記（経路ごとの番号の範囲と、やり直し先）
      category: figure-prose
      action: retain
      reason: template が条件で分かれる経路の番号の範囲を書くよう求めている。やり直し先（8・10から）と、17〜20を生成要求の場合だけ通ることは図から読み取れない判断の情報である。
      cause:
        type: kata
        kind: template
        location: cdfd-template.md 163行目「条件で経路が分かれる図では、経路ごとの番号の範囲も書く。」
    - location: 概念データフロー > 3つの図の後の注記にある凡例の参照の文「凡例は全体概要の『凡例（本プロダクト共通）』を参照し、線は `->`・`<-` だけを使う。」
      category: repetition
      action: retain
      reason: rulebook が図ごとの注記に凡例の適用元と使う線の種類を書くよう定めているため、図ごとに残す。
      cause:
        type: kata
        kind: rulebook
        location: cdfd-rulebook.md「概念データフロー」の節「図直後の注記は…凡例の適用元・使用線種・省略した入出力と理由・共有ノードを 1〜2 文で示します。」
    - location: プロセス領域の冒頭文（全体概要と概念データフローを正本とする文）
      category: canonical-restatement
      action: retain
      reason: rulebook が冒頭で全体概要との正本関係を示すよう求めている。正本の内容は書き写さず、参照しているだけである。
      cause:
        type: kata
        kind: rulebook
        location: cdfd-rulebook.md「プロセス領域」の節「冒頭でグループ名・領域数・全体概要との正本関係を示します。」
    - location: 状態遷移の参照 > 表の下の補足文（`P-09-01` は状態を変えない、成果物の状態の正本）
      category: unneeded-background
      action: retain
      reason: 状態を変えるプロセスがほかにないことと、成果物の状態の正本がどこかを示しており、STSD をどこまで参照するかを決めるのに要る。
      cause:
        type: document
---

# Condense Result

## 1. 実施内容

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md` の6章「個別プロセス主要入出力」において、見出しと表の内容を言い直しているだけの導入文3箇所を削除し、冗長さを整理した。
- 一方で、`cdfd-template.md` や `cdfd-rulebook.md` で記述が求められている経路ごとの番号範囲、凡例の適用元、正本関係の記述、および判断に必要である状態遷移に関する補足文は保持した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md`: 「個別プロセス主要入出力」章における、表の内容を重複して説明していた導入文3箇所を削除した。

## 3. 申し送り

- なし

## 4. 進め方と実践の型の適用

condense

## 5. 修正・保持の記録

| 場所（修正前） | 種類 | 直し方 | 残した理由／意味の維持 | 原因 |
| --- | --- | --- | --- | --- |
| `個別プロセス主要入出力 > 成果物カタログ定義（P-03）の導入文「管理対象の判断からカタログの確定までの、判定と定義の入出力を示す。」` | `table-prose` | `delete` | `見出しと表の列名（主要入力・主要出力）を言い直しているだけで、判断に使う情報がない。表は変えていない。` | `kata:sample; location=cdfd-sample.md 276行目「次の表は、各プロセスが受け取る入力と渡す出力、読み書きするデータストアを、概念データフローの線と同じ名称で示す。」` |
| `個別プロセス主要入出力 > スケジュール計画展開（P-04）の導入文「カタログ整備から実行要求までの、戦略・計画・手順の入出力を示す。」` | `table-prose` | `delete` | `見出しと表の内容を言い直しているだけで、判断に使う情報がない。表は変えていない。` | `kata:sample; location=cdfd-sample.md 276行目「次の表は、各プロセスが受け取る入力と渡す出力、読み書きするデータストアを、概念データフローの線と同じ名称で示す。」` |
| `個別プロセス主要入出力 > 進捗可視化報告と派生生成閲覧提供（P-09・P-10）の導入文「報告時期または生成要求から、報告と派生ビュー・索引の提供までの入出力を示す。」` | `table-prose` | `delete` | `見出しと表の内容を言い直しているだけで、判断に使う情報がない。表は変えていない。` | `kata:sample; location=cdfd-sample.md 276行目「次の表は、各プロセスが受け取る入力と渡す出力、読み書きするデータストアを、概念データフローの線と同じ名称で示す。」` |
| `概念データフロー > 3つの図の後の注記（経路ごとの番号の範囲と、やり直し先）` | `figure-prose` | `retain` | `template が条件で分かれる経路の番号の範囲を書くよう求めている。やり直し先（8・10から）と、17〜20を生成要求の場合だけ通ることは図から読み取れない判断の情報である。` | `kata:template; location=cdfd-template.md 163行目「条件で経路が分かれる図では、経路ごとの番号の範囲も書く。」` |
| ``概念データフロー > 3つの図の後の注記にある凡例の参照の文「凡例は全体概要の『凡例（本プロダクト共通）』を参照し、線は `->`・`<-` だけを使う。」`` | `repetition` | `retain` | `rulebook が図ごとの注記に凡例の適用元と使う線の種類を書くよう定めているため、図ごとに残す。` | `kata:rulebook; location=cdfd-rulebook.md「概念データフロー」の節「図直後の注記は…凡例の適用元・使用線種・省略した入出力と理由・共有ノードを 1〜2 文で示します。」` |
| `プロセス領域の冒頭文（全体概要と概念データフローを正本とする文）` | `canonical-restatement` | `retain` | `rulebook が冒頭で全体概要との正本関係を示すよう求めている。正本の内容は書き写さず、参照しているだけである。` | `kata:rulebook; location=cdfd-rulebook.md「プロセス領域」の節「冒頭でグループ名・領域数・全体概要との正本関係を示します。」` |
| ``状態遷移の参照 > 表の下の補足文（`P-09-01` は状態を変えない、成果物の状態の正本）`` | `unneeded-background` | `retain` | `状態を変えるプロセスがほかにないことと、成果物の状態の正本がどこかを示しており、STSD をどこまで参照するかを決めるのに要る。` | `document` |
