---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-5qq1-20261201t181059z-98d2ee1d
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-5QQ1
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-5QQ1/20261201T181059Z-98d2ee1d/plan.md
  started_at: "2026-12-01T18:11:11.611Z"
  completed_at: "2026-12-01T18:18:08.356Z"
  agent: opus-executor
  execution: agent
  approach: condense
  targets:
    - cdfd-orchestrator
  condense_records:
    - location: 5. 概念データフロー の冒頭の 2 文目（運転の開始から要求の発行・結果の受け取りまでを対話型と自動運転で共有し、対話型だけが要求の決定と引き継ぎの記録を通る。）
      category: figure-prose
      action: delete
      reason: 図の後の注記に、対話型と自動運転がたどる番号つきで同じことが書かれている。図の流れと P-14-02・P-14-04 の必須性の列とも重なるため、削っても意味は変わらない
      cause:
        type: document
    - location: 6.1 運転の開始から引き継ぎまで の冒頭（運転の開始から要求の発行、結果の受け取り、引き継ぎの記録までを扱う。）
      category: repetition
      action: delete
      reason: 節の見出しの言い換えで、範囲は表と 3. プロセス領域 に書かれている。rulebook の 6.5 も入出力の表だけを求めている
      cause:
        type: document
    - location: 冒頭の正本関係の文（本書は全体概要の Orchestrator グループを詳細化した文書である）
      category: canonical-restatement
      action: retain
      reason: rulebook が求める、全体概要との位置づけを示す冒頭の文。frontmatter の based_on だけでは本文から読み取れない
      cause:
        type: document
    - location: 1. 目的 の末尾の文（対話型の運転と自動運転を同じ要求発行のプロセスで説明する）
      category: repetition
      action: retain
      reason: owner の狙いそのもので、文書の目的を判断するのに必要
      cause:
        type: document
    - location: 3. プロセス領域 の冒頭の正本関係の文
      category: canonical-restatement
      action: retain
      reason: rulebook 6.2 の要求（冒頭でグループ名・領域数・全体概要との正本関係を示す）に当たり、全体概要の内容を書き写した文ではない
      cause:
        type: document
    - location: 4. データストア の冒頭の文（各グループが読み書きするデータストアは含めない）
      category: unneeded-background
      action: retain
      reason: 直接の読み書きと 6 グループへの委譲を分ける境界で、ARC が見分けるのに必要
      cause:
        type: document
    - location: 5. 概念データフロー の図の後の注記
      category: figure-prose
      action: retain
      reason: rulebook 6.4 が定める図の後の注記（凡例の参照元・線種・省いた流れ）で、1〜2 文に収まっている。両方の運転のたどり方は図だけでは読み取れない
      cause:
        type: document
    - location: 7. 状態遷移の参照 の表の後の文（タスク実行などの状態は各グループが変え、本グループは読むだけである）
      category: table-prose
      action: retain
      reason: 表に載っていない状態をなぜ扱わないかを示す、委譲の境界の文。データストアの表の「参照」だけでは状態を変える主体が読み取れない
      cause:
        type: document
---

# Condense Result

## 1. 実施内容

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md` において、図をなぞる説明文と見出しの言い換えという 2 件の冗長な記述を削除しました。一方で、設計上の判断根拠や `rulebook` の要求事項に基づき、必須情報として維持すべき 6 件の箇所については保持しています。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md`: 図をなぞる説明文（`figure-prose`）および見出しの言い換え（`repetition`）の 2 箇所を削除し、冗長さを整理しました。

## 3. 申し送り

- 8.2 グループ外への委譲の表で、`[[cdfd-uc-register]]` へのリンクの表示名が「register 系の CDFD」となっており、`cdfd-register` の行と重なる。表示名の誤りと思われる。冗長さの整理の範囲外なので、別タスクで直すかどうかの判断が必要。
- 8.2 グループ外への委譲の表で、[[cdfd-uc-register]] へのリンクの表示名が「register 系の CDFD」になっており、cdfd-register の行と重なる。表示名の誤りと思われる。冗長さの整理の範囲外なので、別タスクで直すかどうかの判断が必要。
- 適用外の検証: `npm run validate:history-links`（変更したのはプロダクト文書 cdfd-orchestrator.md だけで、plan・result・個票は変更していない）

## 4. 進め方と実践の型の適用

condense

## 5. 修正・保持の記録

| 場所（修正前） | 種類 | 直し方 | 残した理由／意味の維持 | 原因 |
| --- | --- | --- | --- | --- |
| `5. 概念データフロー の冒頭の 2 文目（運転の開始から要求の発行・結果の受け取りまでを対話型と自動運転で共有し、対話型だけが要求の決定と引き継ぎの記録を通る。）` | `figure-prose` | `delete` | `図の後の注記に、対話型と自動運転がたどる番号つきで同じことが書かれている。図の流れと P-14-02・P-14-04 の必須性の列とも重なるため、削っても意味は変わらない` | `document` |
| `6.1 運転の開始から引き継ぎまで の冒頭（運転の開始から要求の発行、結果の受け取り、引き継ぎの記録までを扱う。）` | `repetition` | `delete` | `節の見出しの言い換えで、範囲は表と 3. プロセス領域 に書かれている。rulebook の 6.5 も入出力の表だけを求めている` | `document` |
| `冒頭の正本関係の文（本書は全体概要の Orchestrator グループを詳細化した文書である）` | `canonical-restatement` | `retain` | `rulebook が求める、全体概要との位置づけを示す冒頭の文。frontmatter の based_on だけでは本文から読み取れない` | `document` |
| `1. 目的 の末尾の文（対話型の運転と自動運転を同じ要求発行のプロセスで説明する）` | `repetition` | `retain` | `owner の狙いそのもので、文書の目的を判断するのに必要` | `document` |
| `3. プロセス領域 の冒頭の正本関係の文` | `canonical-restatement` | `retain` | `rulebook 6.2 の要求（冒頭でグループ名・領域数・全体概要との正本関係を示す）に当たり、全体概要の内容を書き写した文ではない` | `document` |
| `4. データストア の冒頭の文（各グループが読み書きするデータストアは含めない）` | `unneeded-background` | `retain` | `直接の読み書きと 6 グループへの委譲を分ける境界で、ARC が見分けるのに必要` | `document` |
| `5. 概念データフロー の図の後の注記` | `figure-prose` | `retain` | `rulebook 6.4 が定める図の後の注記（凡例の参照元・線種・省いた流れ）で、1〜2 文に収まっている。両方の運転のたどり方は図だけでは読み取れない` | `document` |
| `7. 状態遷移の参照 の表の後の文（タスク実行などの状態は各グループが変え、本グループは読むだけである）` | `table-prose` | `retain` | `表に載っていない状態をなぜ扱わないかを示す、委譲の境界の文。データストアの表の「参照」だけでは状態を変える主体が読み取れない` | `document` |
