---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-k9yg-20261201t182633z-c2a8c6ce
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-K9YG
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-K9YG/20261201T182633Z-c2a8c6ce/plan.md
  started_at: "2026-12-01T18:26:43.298Z"
  completed_at: "2026-12-01T18:32:09.866Z"
  agent: opus-executor
  execution: agent
  approach: condense
  targets:
    - cdfd-project-config
  condense_records:
    - location: プロセス領域 章の冒頭段落 1 文目「プロジェクト構成の構築・管理グループは、全体概要の 2 領域を引き継ぐ。」
      category: repetition
      action: delete
      reason: H1 直後の導入文が、全体概要の当グループ（P-01・P-12）を詳細化すると既に述べているため削除した。同じ段落にある正本の区分の説明は残したので、意味は変わらない。
      cause:
        type: document
    - location: 概念データフロー 章の 2 つの図の直後の注記「凡例は全体概要の「凡例（本プロダクト共通）」を参照し、線は ->・<- だけを使う。」
      category: repetition
      action: retain
      reason: rulebook が、図ごとの直後の注記に凡例の適用元と使う線種を 1〜2 文で書くよう定めている。各注記には、それぞれの図の経路番号と共有ノードの説明も含まれる。
      cause:
        type: document
    - location: 個別プロセス主要入出力 章の 6.1・6.2 の 1 文の要約
      category: table-prose
      action: retain
      reason: template が節ごとに表の範囲を一文で要約するよう求めており、表の列は言い換えていない。
      cause:
        type: document
    - location: データストア 章、マスタ・構成データ表の成果物カタログ行「（中身の整備は P-03）」
      category: repetition
      action: retain
      reason: 適用範囲の対象外と範囲は重なるが、責任を持つプロセス P-03 との対応を示しているのはこの箇所だけである。
      cause:
        type: document
    - location: 状態遷移の参照 章「稼働構成・Kata を対象とする STSD はなく」
      category: unneeded-background
      action: retain
      reason: rulebook が、該当がない場合も事実と確認の根拠を書くよう必須にしている。
      cause:
        type: document
---

# Condense Result

## 1. 実施内容

- 対象文書 `docs/ja/product/010-business-specs/010-data-flow/cdfd-project-config.md` の冗長さを整理しました。
- 「プロセス領域」章の冒頭において、H1 直後の導入文の内容と重複していた 1 文を削除しました。
- その他の箇所（図の注記、節の要約、データストア表の注釈、状態遷移の記述）については、`rulebook` または `template` の規定により必須であるか、代替不能な情報を含んでいるため、現状を保持しました。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-project-config.md`: 「プロセス領域」章冒頭の冗長な一文を削除し、簡潔に整理しました。

## 3. 申し送り

- なし

## 4. 進め方と実践の型の適用

condense

## 5. 修正・保持の記録

| 場所（修正前） | 種類 | 直し方 | 残した理由／意味の維持 | 原因 |
| --- | --- | --- | --- | --- |
| `プロセス領域 章の冒頭段落 1 文目「プロジェクト構成の構築・管理グループは、全体概要の 2 領域を引き継ぐ。」` | `repetition` | `delete` | `H1 直後の導入文が、全体概要の当グループ（P-01・P-12）を詳細化すると既に述べているため削除した。同じ段落にある正本の区分の説明は残したので、意味は変わらない。` | `document` |
| `概念データフロー 章の 2 つの図の直後の注記「凡例は全体概要の「凡例（本プロダクト共通）」を参照し、線は ->・<- だけを使う。」` | `repetition` | `retain` | `rulebook が、図ごとの直後の注記に凡例の適用元と使う線種を 1〜2 文で書くよう定めている。各注記には、それぞれの図の経路番号と共有ノードの説明も含まれる。` | `document` |
| `個別プロセス主要入出力 章の 6.1・6.2 の 1 文の要約` | `table-prose` | `retain` | `template が節ごとに表の範囲を一文で要約するよう求めており、表の列は言い換えていない。` | `document` |
| `データストア 章、マスタ・構成データ表の成果物カタログ行「（中身の整備は P-03）」` | `repetition` | `retain` | `適用範囲の対象外と範囲は重なるが、責任を持つプロセス P-03 との対応を示しているのはこの箇所だけである。` | `document` |
| `状態遷移の参照 章「稼働構成・Kata を対象とする STSD はなく」` | `unneeded-background` | `retain` | `rulebook が、該当がない場合も事実と確認の根拠を書くよう必須にしている。` | `document` |
