---
specdojo:
  id: cdfd-exec-cycle
  type: flow
  status: draft
  rulebook: specdojo:cdfd-rulebook
  based_on:
    - cdfd-overview
  supersedes: []
---

# 概念データフロー図（プロセスグループ別）: 実行サイクル（実行・評価・完了）

本書は、[[cdfd-overview|概念データフロー図（全体概要）]] の実行サイクル（実行・評価・完了）グループ（`P-07`〜`P-08`・`P-11`）を詳細化した文書である。

## 1. 目的

register・schedule・routine の 3 系統が共用する実行サイクルについて、タスクの着手から作業完了、評価、人間による完了の確定までの内部フローと、成果の採否と再開位置を変える主要例外、他グループへの委譲境界を合意し、後続のシステム設計と検証の入力にするための文書である。

## 2. 適用範囲

- **対象**: 実行サイクルグループ（`P-07`・`P-08`・`P-11`）の「実行指示された」から人間が完了可否を確定して記録するまで。対象は Schedule task・登録項目・Job のいずれの要求でも同じプロセスで扱い、システム境界は実行計画・成果物・実行記録・評価結果・登録簿の読み書きまでとする。
- **対象外**: 要求を発行する各系統の内部（[[cdfd-register|register 系（プロセスグループ別）]]・[[cdfd-schedule|schedule 系（プロセスグループ別）]]・[[cdfd-routine|routine 系（プロセスグループ別）]]）、稼働構成の変更（[[cdfd-project-config|プロジェクト構成の構築・管理（プロセスグループ別）]]）、運転の調整（[[cdfd-orchestrator|Orchestrator（プロセスグループ別）]]）、系統ごとの横断順序（ユースケース別 CDFD）、状態の定義と遷移（STSD）、コマンド・ファイル形式などの実装詳細。人間と AI Agent の責任分担は全体概要の「適用範囲」に従う。

## 3. プロセス領域

実行サイクルグループは全体概要の 3 領域を引き継ぐ。領域 ID、名称、業務目的、主な担当、起点イベントは全体概要、受け渡しは概念データフローを正本とし、本章では領域ごとのプロセスを定める。

### 3.1. タスク実行（P-07）

| プロセス ID | プロセス           | 業務目的                                                                                             | 主な担当                                                      | 起動条件                 | 完了条件                                                                                                   | 必須性 |
| ----------- | ------------------ | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------- | ------ |
| `P-07-01`   | 着手               | 要求された対象を実行計画と担当に結び付け、二重の着手や依存の未充足のまま作業が始まらないようにする。 | PM（自動実行は runner）                                       | 実行指示された           | 対象の実行計画が存在し、先行依存の充足と担当の照合を経た着手が実行記録に記録されている。                   | 必須   |
| `P-07-02`   | 作業実施           | 実行計画に従って成果物または対応結果を作り、変更内容と自己検証の結果を残す。                         | 各タスクの owner ロール（人、または AI Agent の executor）    | 着手が記録された         | 成果物または登録項目の対応内容が更新され、変更範囲・自己検証の結果・完了報告が実行記録の evidence にある。 | 必須   |
| `P-07-03`   | 実行結果の検証     | 作業者から独立した検証で成果を確かめ、実施内容と判断根拠を result として後から追える形にする。       | PM（自動実行は runner、result の作成は AI Agent の reporter） | 作業者が完了を報告した   | 親の検証結果が evidence に追記され、result が必須項目をすべて満たして記録されている。                      | 必須   |
| `P-07-04`   | 統合・作業完了記録 | 検証済みの成果を統合先へ取り込み、作業の完了を後続タスクの着手条件として記録する。                   | PM（自動実行は runner）                                       | 実行結果の検証が成功した | 成果が統合先に取り込まれ、実行記録に作業完了が記録されている。作業完了は成果物の受入承認を意味しない。     | 必須   |

### 3.2. 成果物評価（P-08）

| プロセス ID | プロセス   | 業務目的                                                                                 | 主な担当                                      | 起動条件                                                             | 完了条件                                                                                                                   | 必須性                                                              |
| ----------- | ---------- | ---------------------------------------------------------------------------------------- | --------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `P-08-01`   | 成果物評価 | 成果物の品質と完了条件への適合を、作成者から独立して評価時点の内容に結び付けて判定する。 | QE（評価の実行は editor から独立した runner） | 成果物の内容または評価コンテキストの変化に対する評価要求が発行された | 評価時点の内容と結び付いた観点ごとの grade・finding と完了条件ごとの判定、または評価不能の理由が評価結果に記録されている。 | 必須                                                                |
| `P-08-02`   | Kata 評価  | 成果物の作成に使う Kata 自体の品質を評価し、Kata grade・作成要件の判断材料にする。       | QE（評価の実行は runner）                     | Kata の評価要求が発行された                                          | 対象の Kata について観点ごとの grade・finding が評価結果に記録されている。                                                 | 選択（Kata の評価要求がなければ起動せず、成果物評価だけで正常完了） |

### 3.3. タスク完了（P-11）

| プロセス ID | プロセス | 業務目的                                                                                   | 主な担当                                               | 起動条件                                   | 完了条件                                                                                                                                   | 必須性 |
| ----------- | -------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| `P-11-01`   | 完了照合 | 最新の grade・finding と完了条件・判断事項を照合し、完了を判断できる材料と所見をそろえる。 | PM（照合の実行は review の executor と runner が支援） | 最新の grade・finding と完了要求がそろった | 照合時点の内容に対する verdict と完了条件の照合結果が実行記録にあり、保留の verdict でないことを確認している。                             | 必須   |
| `P-11-02`   | 完了確定 | 照合結果に基づき完了可否を人間が判断し、完成・完了・差し戻しのいずれかとして記録する。     | PO（人間が判断。記録は PM）                            | 完了照合が保留以外の verdict で記録された  | 人間の判断として、成果物の完成（`ready`）、登録項目の完了・決定、または差し戻しのいずれかが記録されている。AI Agent はこの判断を行わない。 | 必須   |

## 4. データストア

全体概要の「データストア」から、実行サイクルグループが読み書きする行だけを同じ名称・区分で示す。各行は概念データフローの同名ノードと対応する。

### 4.1. マスタ・構成データ

| データストア             | 読み書き | 本グループでの利用                                                                                   |
| ------------------------ | -------- | ---------------------------------------------------------------------------------------------------- |
| 稼働構成                 | 参照     | 実行主体の名簿・権限、実行既定値、親の検証の範囲、プロジェクトのレビュー観点を着手・実行・評価に使う |
| Kata / kata              | 参照     | 作業の型、評価 rubric・既定レビュー観点、および Kata 評価の対象本体として使う                        |
| 成果物カタログ / catalog | 参照     | 作業・評価・完了照合の完了条件（`done_criteria`）と根拠参照（`evidence_refs`）を得る                 |
| スケジュール戦略         | 参照     | phase の作業要件と担当の判断基準を着手時の実行計画の確定に使う                                       |
| ジョブ定義 / job         | 参照     | Job の要求を実行するときの手順と成功条件を得る                                                       |

### 4.2. トランザクションデータ

| データストア         | 読み書き   | 本グループでの利用                                                                                       |
| -------------------- | ---------- | -------------------------------------------------------------------------------------------------------- |
| 登録簿 / register    | 参照・更新 | 対象の登録項目を読み、対応内容と人間が確定した完了・決定を記録する                                       |
| Schedule（track）    | 参照       | 対象タスクの依存・担当を着手の可否判断に使う。タスクの状態は持たない                                     |
| 実行計画 / plan      | 参照・更新 | 作業の手順・対象・完了条件を読み、Job の要求では Job 計画を記録する                                      |
| 実行記録             | 参照・更新 | 着手・中断・作業完了・差し戻しの状態遷移イベント、evidence、result、照合結果を記録し、現在状態を導出する |
| 成果物 / deliverable | 参照・更新 | 作業で作成・更新し、評価の対象として読み、finding の注記と完成（`ready`）を人間の判断で記録する          |
| 評価結果             | 参照・更新 | grade・finding・完了条件の判定を記録し、前回の評価と完了照合の入力として読む                             |
| 進捗報告             | 参照       | 完了照合で判断事項を読む                                                                                 |

## 5. 概念データフロー

領域ごとの起点と出力、および `P-07` の作業完了から `P-08` の評価、`P-11` の完了確定へ渡す情報を追跡しやすくするため、領域ごとの三図に分ける。

### 5.1. タスク実行（P-07）

```d2
direction: down

classes: {
  lane: {
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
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
}

requester_lane: "要求元の系統" {
  class: lane
  requester: "📨 register 系・schedule 系・\nroutine 系・Orchestrator" { class: process }
  exec_requested: "⚡ 実行指示された" { class: event }
}
pm_lane: "PM（runner）" {
  class: lane
  start_task: "🚩 P-07-01 着手" { class: process }
  claimed: "⚡ 着手が記録された" { class: event }
  verify_result: "🔎 P-07-03 実行結果の検証" { class: process }
  verified: "⚡ 実行結果の検証が成功した" { class: event }
  integrate: "🔀 P-07-04 統合・作業完了記録" { class: process }
}
owner_lane: "owner ロール（人・executor）" {
  class: lane
  do_work: "🛠️ P-07-02 作業実施" { class: process }
  work_reported: "⚡ 作業者が完了を報告した" { class: event }
}

config: "🧩 稼働構成" { class: store_master }
kata: "📐 Kata / kata" { class: store_master }
catalog: "📚 成果物カタログ / catalog" { class: store_master }
strategy: "🧭 スケジュール戦略" { class: store_master }
job: "🧰 ジョブ定義 / job" { class: store_master }
register: "📒 登録簿 / register" { class: store_transaction }
schedule: "📅 Schedule（track）" { class: store_transaction }
exec_plan: "📋 実行計画 / plan" { class: store_transaction }
exec_log: "🧾 実行記録" { class: store_transaction }
deliverables: "📄 成果物 / deliverable" { class: store_transaction }

requester_lane.requester -> requester_lane.exec_requested: "1. 実行要求"
requester_lane.exec_requested -> pm_lane.start_task: "2. 起動条件"
pm_lane.start_task <- schedule: "3. タスク・依存・担当"
pm_lane.start_task <- register: "4. 対象の登録項目"
pm_lane.start_task <- job: "5. 手順・成功条件"
pm_lane.start_task <- strategy: "6. 作業要件・判断基準"
pm_lane.start_task <- config: "7. 実行主体・権限"
pm_lane.start_task <- exec_plan: "8. 実行計画"
pm_lane.start_task -> exec_plan: "9. Job 計画"
pm_lane.start_task <- exec_log: "10. 現在状態"
pm_lane.start_task -> exec_log: "11. 着手記録"
pm_lane.start_task -> pm_lane.claimed: "12. 着手済みの対象"
pm_lane.claimed -> owner_lane.do_work: "13. 起動条件"
owner_lane.do_work <- exec_plan: "14. 手順・完了条件"
owner_lane.do_work <- catalog: "15. 完了条件・根拠参照"
owner_lane.do_work <- kata: "16. 作業の型"
owner_lane.do_work -> deliverables: "17. 成果物"
owner_lane.do_work -> register: "18. 対応内容"
owner_lane.do_work -> exec_log: "19. evidence"
owner_lane.do_work -> owner_lane.work_reported: "20. 完了報告"
pm_lane.verify_result <- owner_lane.work_reported: "21. 起動条件"
pm_lane.verify_result <- deliverables: "22. 変更内容"
pm_lane.verify_result <- exec_log: "23. evidence"
pm_lane.verify_result <- config: "24. 検証の範囲"
pm_lane.verify_result -> exec_log: "25. 検証結果・result"
pm_lane.verify_result -> pm_lane.verified: "26. 検証済みの成果"
pm_lane.verified -> pm_lane.integrate: "27. 起動条件"
pm_lane.integrate -> deliverables: "28. 統合済みの成果物"
pm_lane.integrate -> exec_log: "29. 作業完了記録"
requester_lane.requester <- pm_lane.integrate: "30. 対応・実行記録"
```

凡例は [[cdfd-overview|概念データフロー図（全体概要）]] の「凡例（本プロダクト共通）」を参照し、`->`・`<-` は情報・実行要求の流れで、物の流れは対象外とする。3〜5 と 9 は対象の系統（Schedule task・登録項目・Job）に応じて参照・記録し、18 は登録項目の場合だけ記録する。要求元ノードは 3 系統と Orchestrator の代表ノードをまとめたもので、5.2 と共有する。例外時の中断の流れは「主要例外とグループ外への委譲」に委ねて省略した。

### 5.2. 成果物評価（P-08）

```d2
direction: down

classes: {
  lane: {
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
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
}

requester_lane: "要求元の系統" {
  class: lane
  requester: "📨 register 系・schedule 系・\nroutine 系・Orchestrator" { class: process }
  grade_requested: "⚡ 成果物の内容または評価コンテキストの\n変化に対する評価要求が発行された" { class: event }
  kata_grade_requested: "⚡ Kata の評価要求が発行された" { class: event }
}
qe_lane: "QE（runner）" {
  class: lane
  grade_deliverable: "🧪 P-08-01 成果物評価" { class: process }
  grade_kata: "📐 P-08-02 Kata 評価" { class: process }
}

config: "🧩 稼働構成" { class: store_master }
kata: "📐 Kata / kata" { class: store_master }
catalog: "📚 成果物カタログ / catalog" { class: store_master }
deliverables: "📄 成果物 / deliverable" { class: store_transaction }
grade: "🧪 評価結果" { class: store_transaction }

requester_lane.requester -> requester_lane.grade_requested: "1. 評価要求"
requester_lane.grade_requested -> qe_lane.grade_deliverable: "2. 起動条件"
qe_lane.grade_deliverable <- deliverables: "3. 評価時点の内容"
qe_lane.grade_deliverable <- catalog: "4. 完了条件"
qe_lane.grade_deliverable <- kata: "5. rubric・既定観点"
qe_lane.grade_deliverable <- config: "6. プロジェクトの観点"
qe_lane.grade_deliverable <- grade: "7. 前回の grade・finding"
qe_lane.grade_deliverable -> grade: "8. grade・finding・完了条件の判定"
qe_lane.grade_deliverable -> deliverables: "9. finding の注記・grade"
requester_lane.requester -> requester_lane.kata_grade_requested: "10. Kata 評価要求"
requester_lane.kata_grade_requested -> qe_lane.grade_kata: "11. 起動条件"
qe_lane.grade_kata <- kata: "12. Kata 本体・rubric"
qe_lane.grade_kata -> grade: "13. Kata の grade・finding"
```

凡例は [[cdfd-overview|概念データフロー図（全体概要）]] の「凡例（本プロダクト共通）」を参照し、`->`・`<-` は情報・実行要求の流れで、物の流れは対象外とする。1〜9 は成果物評価、10〜13 は選択の Kata 評価の経路で、Kata の評価要求がない場合は 9 で正常完了する。要求元ノードは 5.1 と、成果物・評価結果は 5.3 と共有する。

### 5.3. タスク完了（P-11）

```d2
direction: down

classes: {
  lane: {
    style: {
      fill: "#f3eef8"
      stroke: "#9575cd"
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
}

pm_lane: "PM（review の executor・runner）" {
  class: lane
  review_ready: "⚡ 最新の grade・finding と\n完了要求がそろった" { class: event }
  review_check: "🔍 P-11-01 完了照合" { class: process }
  verdict_recorded: "⚡ 完了照合が保留以外の\nverdict で記録された" { class: event }
}
po_lane: "PO（人間）" {
  class: lane
  confirm_completion: "✅ P-11-02 完了確定" { class: process }
}
requester_lane: "要求元の系統" {
  class: lane
  requester: "📨 register 系・schedule 系・\nroutine 系・Orchestrator" { class: process }
}

catalog: "📚 成果物カタログ / catalog" { class: store_master }
register: "📒 登録簿 / register" { class: store_transaction }
exec_log: "🧾 実行記録" { class: store_transaction }
deliverables: "📄 成果物 / deliverable" { class: store_transaction }
grade: "🧪 評価結果" { class: store_transaction }
report: "📊 進捗報告" { class: store_transaction }

pm_lane.review_ready -> pm_lane.review_check: "1. 起動条件"
pm_lane.review_check <- grade: "2. 最新の grade・finding・判定"
pm_lane.review_check <- deliverables: "3. 照合時点の内容"
pm_lane.review_check <- catalog: "4. 完了条件"
pm_lane.review_check <- report: "5. 判断事項"
pm_lane.review_check -> exec_log: "6. verdict・照合結果"
pm_lane.review_check -> pm_lane.verdict_recorded: "7. 照合済みの対象"
pm_lane.verdict_recorded -> po_lane.confirm_completion: "8. 起動条件"
po_lane.confirm_completion <- exec_log: "9. 照合結果・実行記録"
po_lane.confirm_completion -> deliverables: "10. 完成の確定"
po_lane.confirm_completion -> register: "11. 完了・決定記録"
po_lane.confirm_completion -> exec_log: "12. 完了・差し戻し記録"
po_lane.confirm_completion -> requester_lane.requester: "13. 完了記録"
```

凡例は [[cdfd-overview|概念データフロー図（全体概要）]] の「凡例（本プロダクト共通）」を参照し、`->`・`<-` は情報・実行要求の流れで、物の流れは対象外とする。10 は成果物、11 は登録項目を完了とする場合だけ記録し、差し戻しの場合は 12〜13 だけを記録する。成果物・評価結果は 5.2 と、要求元ノードは 5.1 と共有する。

## 6. 個別プロセス主要入出力

### 6.1. タスク実行（P-07）

要求の受付から作業、検証、統合までを扱う。

| プロセス ID | プロセス           | 主要入力                                                                                               | 主要出力                                                   | データストア                                                                                                  |
| ----------- | ------------------ | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `P-07-01`   | 着手               | 実行要求、タスク・依存・担当、対象の登録項目、Job の手順・成功条件、作業要件、実行主体・権限、現在状態 | 実行計画との対応、Job 計画、着手記録                       | Schedule（track）、登録簿 / register、ジョブ定義 / job、スケジュール戦略、稼働構成、実行計画 / plan、実行記録 |
| `P-07-02`   | 作業実施           | 手順・完了条件、根拠参照、作業の型、着手済みの対象                                                     | 成果物、対応内容、evidence（変更範囲・自己検証・完了報告） | 実行計画 / plan、成果物カタログ / catalog、Kata / kata、成果物 / deliverable、登録簿 / register、実行記録     |
| `P-07-03`   | 実行結果の検証     | 変更内容、evidence、検証の範囲                                                                         | 親の検証結果、result                                       | 成果物 / deliverable、稼働構成、実行記録                                                                      |
| `P-07-04`   | 統合・作業完了記録 | 検証済みの成果                                                                                         | 統合済みの成果物、作業完了記録、要求元への対応・実行記録   | 成果物 / deliverable、実行記録                                                                                |

### 6.2. 成果物評価（P-08）

成果物と Kata の評価を扱う。

| プロセス ID | プロセス   | 主要入力                                                                              | 主要出力                                                       | データストア                                                                    |
| ----------- | ---------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `P-08-01`   | 成果物評価 | 評価時点の内容、完了条件、rubric・既定観点、プロジェクトの観点、前回の grade・finding | grade・finding・完了条件の判定、評価不能の理由、finding の注記 | 成果物 / deliverable、成果物カタログ / catalog、Kata / kata、稼働構成、評価結果 |
| `P-08-02`   | Kata 評価  | Kata 本体・rubric                                                                     | Kata の grade・finding                                         | Kata / kata、評価結果                                                           |

### 6.3. タスク完了（P-11）

完了照合と人間による完了の確定を扱う。

| プロセス ID | プロセス | 主要入力                                                        | 主要出力                                 | データストア                                                                 |
| ----------- | -------- | --------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------- |
| `P-11-01`   | 完了照合 | 最新の grade・finding・判定、照合時点の内容、完了条件、判断事項 | verdict、完了条件の照合結果              | 評価結果、成果物 / deliverable、成果物カタログ / catalog、進捗報告、実行記録 |
| `P-11-02`   | 完了確定 | 照合結果、実行記録                                              | 完成の確定、完了・決定記録、差し戻し記録 | 実行記録、成果物 / deliverable、登録簿 / register                            |

## 7. 状態遷移の参照

| 対象                                         | 状態を変えるプロセス                                                                                       | ステータス定義（STSD）                                  |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| タスクの実行（Schedule task・登録項目・Job） | `P-07-01`、`P-07-04`、`P-11-02`（差し戻し）、`E-07-01`〜`E-07-06`・`E-08-01`・`E-11-01`〜`E-11-02`（中断） | [[stsd-task-execution\|ステータス定義（タスク実行）]]   |
| 登録項目                                     | `P-07-01`、`P-07-04`、`P-11-02`、`E-07-02`〜`E-07-06`（待機）                                              | [[stsd-register-entry\|ステータス定義（登録項目個票）]] |
| 成果物                                       | `P-11-02`（完成の確定）                                                                                    | [[stsd-deliverable\|ステータス定義（成果物）]]          |

## 8. 主要例外とグループ外への委譲

### 8.1. 主要例外

| 例外 ID   | 対象プロセス         | 検出条件                                                                                                                                   | 停止範囲                                         | 本グループでの扱い                                               | 継続・再開条件                                                                                             |
| --------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `E-07-01` | `P-07-01`            | 対象が計画にない、先行依存が未充足、ほかのアクターが着手中・中断中、完了・中止済み、またはタスクと実行者のロールが明示の許可なく一致しない | 着手記録と `P-07-02` 以降                        | 着手を記録せず、拒否の理由を要求元へ返す                         | 依存の充足、担当の解放（人間の強制操作を含む）、またはロール不一致の明示の許可の後に実行指示をやり直す     |
| `E-07-02` | `P-07-02`、`P-07-03` | executor または reporter の AI Agent が利用制限に達した                                                                                    | 到達した段の後続、親の検証、統合、作業完了記録   | 到達した段と利用制限を実行記録に残して中断する                   | 利用制限の解除後、記録済みの段（executor または reporter）から再開する                                     |
| `E-07-03` | `P-07-02`            | 作業が稼働構成など AI Agent に許されない保護対象を変更した、またはリポジトリの状態・設定を変えた                                           | 実行結果の検証、result、統合、作業完了記録       | 変更を採用せずに中断し、必要な保護対象の変更は提案として引き継ぐ | 人間が稼働構成管理（`P-12`）で変更を承認・適用するか、許されない変更を除いた後に executor の段から再開する |
| `E-07-04` | `P-07-02`            | 作業者が未完了を報告した、approach の必須項目が欠けた、変更が必要な対象を変更していない、または権限の拒否が出力にある                      | `P-07-03` 以降                                   | 作業場所を保ったまま中断し、残作業を引き継ぎとして残す           | 残作業を受けて executor の段から再開する                                                                   |
| `E-07-05` | `P-07-03`            | 親の検証が失敗した、または再試行と代わりの reporter でも result の形式検査を満たせない                                                     | result の確定、統合、作業完了記録                | 失敗した検証の出力を実行記録に残して中断する                     | 成果物の不備は直して executor の段から、result だけの失敗は reporter の段から再開し、親の検証を通す        |
| `E-07-06` | `P-07-04`            | 検証済みの成果を統合先へ取り込めない（競合など）                                                                                           | 作業完了記録と、成果物評価・完了照合への引き渡し | 作業完了を記録せずに中断する                                     | 人間が競合を解いて統合先の最新を取り込み、親の検証をすべてやり直して成功した後に統合する                   |
| `E-08-01` | `P-08-01`、`P-11-01` | 再試行後も評価が失敗した、または評価結果を読めない                                                                                         | `P-11-01` の照合の確定と `P-11-02`               | 非適合と区別して評価不能の理由を残し、review を中断する          | 評価をやり直して成功した後に review をやり直す                                                             |
| `E-11-01` | `P-11-01`            | 評価結果が結び付く内容が、照合時点の成果物と一致しない（評価の陳腐化）                                                                     | `P-11-02`                                        | 保留の verdict として review を中断する                          | 成果物評価をやり直して成功した後に review をやり直す                                                       |
| `E-11-02` | `P-11-01`            | 照合の途中で対象の成果物が変更された                                                                                                       | `P-11-02`                                        | 保留の verdict として review を中断する                          | 現在の内容に対して review をやり直す                                                                       |
| `E-11-03` | `P-11-02`            | 差し戻しの実行者が人間でない、または後続タスクが着手中・中断中・完了である                                                                 | 差し戻し記録                                     | 差し戻しを記録しない                                             | 人間が後続タスクを先に差し戻すか着手を解放した後に、人間が差し戻す                                         |

### 8.2. グループ外への委譲

| 委譲先                                                                                                                     | 委譲する事項                                             | 引き渡す情報                                   | 本グループへ戻す条件                                     |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------- | -------------------------------------------------------- |
| [[cdfd-register\|register 系（プロセスグループ別）]]                                                                       | 登録項目の起票・補完と、対応・完了記録を受けた後の追跡   | 対応内容、完了・決定記録、補完が必要な不足事項 | 補完済みの登録項目で対応要求が再発行された               |
| [[cdfd-schedule\|schedule 系（プロセスグループ別）]]                                                                       | 対象タスク・実行計画・完了条件の作成と補完、進捗の可視化 | 実行記録、grade・finding、補完が必要な不足事項 | 補完済みの実行計画で実行指示または評価要求が再発行された |
| [[cdfd-routine\|routine 系（プロセスグループ別）]]                                                                         | 定期実行の判定、Job の定義と job run の状態の管理        | Job の実行記録、評価・完了の結果               | 次の機会の実行要求が発行された                           |
| [[cdfd-project-config\|プロジェクト構成の構築・管理（プロセスグループ別）]]                                                | 保護対象（稼働構成）の変更の承認と適用                   | 保護対象の変更の提案、中断の理由               | 承認済みの変更が適用され、人間が再開を指示した           |
| [[cdfd-orchestrator\|Orchestrator（プロセスグループ別）]]                                                                  | 実行・再開・停止の指示と運転の調整                       | 実行状態、中断の理由、再開位置                 | 人間または runner が実行・再開を指示した                 |
| [[cdfd-uc-register\|register 系の CDFD]]、[[cdfd-uc-schedule\|schedule 系の CDFD]]、[[cdfd-uc-routine\|routine 系の CDFD]] | 系統ごとの横断順序と引き渡し条件（`C-01`〜`C-03`）       | 本書のプロセス ID・例外 ID と完了記録          | 各ユースケースが実行サイクルへの要求を発行した           |

## 9. 未決事項

| 論点                                                                                                                                                                                                  | 影響する領域・プロセス・例外・委譲 | 決定者  | 決定時期                       |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ------- | ------------------------------ |
| _UNDECIDED_: `P-11-02` の人間の完了判断を実行記録の状態遷移としても記録するか。現在は保留以外の verdict で runner が review の作業完了を記録し、人間の判断は成果物の `ready` と登録項目の完了で表れる | `P-11-01`、`P-11-02`、`E-11-03`    | PO・ARC | `stsd-task-execution` の確定時 |
