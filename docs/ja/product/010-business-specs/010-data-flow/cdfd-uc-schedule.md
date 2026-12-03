---
specdojo:
  id: cdfd-uc-schedule
  type: flow
  status: draft
  rulebook: specdojo:cdfd-uc-rulebook
  based_on:
    - cdfd-overview
  supersedes:
    - cdfd-uc-deliverable
---

# 概念データフロー図（スケジュール計画から完了まで）

ケース `C-02`「schedule 系（成果物の作成から完了まで）」の領域間の流れと、受け渡す情報を示す。

## 1. 目的

管理する成果物とその完了条件をカタログとスケジュールに定め、計画に沿ったタスクの実行から評価、完了記録までを進捗と対応付けることで、成果物の作成を計画どおりに進め、遅れや抜けを早く見つけられるようにする。

## 2. 適用範囲

- **対象**: ケース `C-02`「schedule 系（成果物の作成から完了まで）」として、「何を成果物として管理するかの判断が確定した」ことを起点に、schedule 系の固有領域（`P-03`・`P-04`・`P-09`・`P-10`）と共用領域である実行サイクル（`P-07〜P-08・P-11`）を経て、人間の完了判断に基づく完了記録と進捗報告・派生情報の閲覧提供までを対象とする。
- **対象外**: register・routine 系、構成管理・文書廃棄の内部、個別プロセス、操作手順、実装詳細、状態定義・遷移は扱わず、共通の責任分担や Orchestrator による調整は [[cdfd-overview|概念データフロー図（全体概要）]]、成果物・タスク・ジョブの状態定義と遷移は `stsd-deliverable`・`stsd-task-execution`・`stsd-job-run` を正本とする。

## 3. プロセス領域

ケース `C-02` は、schedule 系と実行サイクル（実行・評価・完了）の二つの区分を横断する。主経路は P-03 → P-04 → 実行サイクルの順に進み、P-09・P-10 は要求に応じて起動する提供経路とする。全体の調整は [[cdfd-overview|概念データフロー図（全体概要）]] の Orchestrator（`P-14`）へ委ねる。実行サイクルの領域間の受け渡し・読み書きは [[cdfd-exec-cycle|実行サイクル]] 第 3.1〜3.4 節・第 5〜6 章、検証失敗・差し戻しは同書第 5.4 節・第 8.1 節を正本とし、本書では一つの参加単位として外部との受け渡しを示す。

### 3.1. schedule 系（P-03〜P-04・P-09〜P-10）

| 順序       | プロセスグループ・区分 | プロセス領域              | PDCA  | 横断上の役割                                                                                                              | 参照先                                            |
| ---------- | ---------------------- | ------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 1          | schedule 系            | P-03 成果物カタログ定義   | Plan  | BA が成果物 ID・依存・完了条件・根拠参照をカタログに定め、検証済みの定義を計画展開へ渡す。不足した定義を補う。            | [[cdfd-overview\|概念データフロー図（全体概要）]] |
| 2          | schedule 系            | P-04 スケジュール計画展開 | Plan  | PM がカタログ・Kata grade・作成要件から戦略を整え、担当・期間・依存・マイルストーンを持つ Schedule と実行計画へ展開する。 | [[cdfd-overview\|概念データフロー図（全体概要）]] |
| 報告要求時 | schedule 系            | P-09 進捗可視化報告       | Check | PM が計画・実績・評価を照合して進捗報告とゲート等の判断事項を提示し、不足する判断事項を補う。                             | [[cdfd-overview\|概念データフロー図（全体概要）]] |
| 生成要求時 | schedule 系            | P-10 派生生成閲覧提供     | Check | ARC が対象と正本を特定し、正本と整合する派生ビュー・索引を閲覧提供する。生成結果から正本や完了判断を書き換えない。        | [[cdfd-overview\|概念データフロー図（全体概要）]] |

### 3.2. 実行サイクル（実行・評価・完了）（P-07〜P-08・P-11）

| 順序 | 参加単位・含む領域               | 横断上の役割                                                                                     | 参照先                                                                                                 |
| ---- | -------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| 3    | 実行サイクル（P-07・P-08・P-11） | 計画から成果物・実行記録・評価結果を作り、人間の完了判断に基づく完成・完了・差し戻しを記録する。 | [[cdfd-exec-cycle\|実行サイクル]] 第 3.1〜3.4 節・第 5〜6 章。検証失敗・差し戻しは第 5.4 節・第 8.1 節 |

## 4. データストア

引き渡す情報と判定の根拠となる正本を全体概要と同じ名称・区分で示し、読み書きの主体を領域 ID で識別する。

### 4.1. マスタ・構成データ

| データストア             | 関連する参加単位                     | 横断上の利用                                                                                                                                                                                 |
| ------------------------ | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 稼働構成                 | P-04、実行サイクル                   | P-04 がメンバー・ロールを参照して担当を割り当て、実行サイクルが実行主体の権限と実行既定値を参照する。                                                                                        |
| Kata / kata              | P-03、P-04、実行サイクル             | P-03 が定義の型、P-04 が Kata grade・作成要件、実行サイクルが作成・レビュー・検証の型および rubric・評価観点を参照する。                                                                     |
| 成果物カタログ / catalog | P-03、P-04、P-09、P-10、実行サイクル | P-03 が成果物 ID・依存・`done_criteria`・`evidence_refs` を更新し、P-04 が計画展開、P-09 が報告対象、P-10 が生成対象、実行サイクルが作成対象・完了条件・根拠参照を参照する。担当は持たない。 |
| スケジュール戦略         | P-04、P-09、実行サイクル             | P-04 が既定値・phase の作業要件・`owner_rules`・ゲート・マイルストーン定義を参照・更新し、P-09 と実行サイクルが判断基準として参照する。                                                      |

### 4.2. トランザクションデータ

| データストア         | 関連する参加単位                     | 横断上の利用                                                                                                                                             |
| -------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 登録簿 / register    | P-03、P-04、P-09、P-10、実行サイクル | P-03・P-04 が決定記録と epic・track の対応を参照する。実行サイクルが完了・再計画の決定を記録し、P-09・P-10 が対応状況・生成元として参照する。            |
| Schedule（track）    | P-04、P-09、P-10、実行サイクル       | P-04 がタスク・担当・期間・依存とマイルストーンを更新し、実行サイクルが対象タスク、P-09・P-10 が計画を参照する。タスク状態は保持しない。                 |
| 実行計画 / plan      | P-04、実行サイクル                   | P-04 が対象・手順・完了条件を生成し、実行サイクルが作業と根拠の対応・完了条件を参照する。                                                                |
| 実行記録             | P-09、P-10、実行サイクル             | P-07 が result・evidence・検証結果・作業完了、P-11 が照合結果と人間の判断に基づく完了・差し戻しを記録する。P-09・P-10 が記録済みの状態・結果を参照する。 |
| 成果物 / deliverable | P-10、実行サイクル                   | P-07 が作成・更新し、P-08 が評価、P-11 が完了照合に使う。完成（`ready`）は P-11 で人間が確定する。P-10 が生成元として参照する。                          |
| 評価結果             | P-09、実行サイクル                   | P-08 が grade・finding または評価不能理由を記録し、P-11 が最新の評価を完了照合に使い、P-09 が最新の評価を参照する。                                      |
| 進捗報告             | P-09、実行サイクル                   | P-09 が確認済みの進捗と判断事項を更新し、実行サイクルがマイルストーン・ゲート判断の入力として参照する。                                                  |
| 派生ビュー・索引     | P-10                                 | P-10 が正本との整合を確認して更新し、関係者へ閲覧提供する。進捗報告に属する生成ビューは含めない。                                                        |

## 5. 概念データフロー

凡例は [[cdfd-overview|全体概要]] 第 7 章を参照する。通常線は情報の流れを表し、物の流れは対象外とする。同名の参加単位・データストアは各図で共有する。実行サイクル内部は第 3.2 節の参照先に従う。

### 5.1. 管理対象の確定から計画展開まで

管理対象をカタログに定め、戦略に沿ってタスクと実行計画へ展開する。

```d2
shape: sequence_diagram

classes: {
  event: {
    shape: hexagon
    style: {
      fill: "#fffde7"
      stroke: "#f9a825"
      font-color: "#000000"
    }
  }
  process_schedule: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e3f2fd"
      stroke: "#1565c0"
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
  event_flow: {
    style: {
      font-color: "#000000"
      stroke: "#f9a825"
    }
  }
  read_flow: {
    style: {
      font-color: "#000000"
      stroke: "#78909c"
    }
  }
  flow_schedule: {
    style: {
      font-color: "#000000"
      stroke: "#1565c0"
    }
  }
}

start: "⚡ 何を成果物として管理するかの\n判断が確定した" { class: event }
catalog_def: "📅 P-03 成果物カタログ定義" { class: process_schedule }
planning: "📅 P-04 スケジュール計画展開" { class: process_schedule }
kata: "📐 Kata / kata" { class: store_master }
catalog: "📚 成果物カタログ / catalog" { class: store_master }
register: "📒 登録簿 / register" { class: store_transaction }
config: "🧩 稼働構成" { class: store_master }
strategy: "🧭 スケジュール戦略" { class: store_master }
schedule: "📅 Schedule（track）" { class: store_transaction }
plan: "📋 実行計画 / plan" { class: store_transaction }

start -> catalog_def: "管理対象の判断" { class: event_flow }
kata -> catalog_def: "定義の型" { class: read_flow }
register -> catalog_def: "決定記録" { class: read_flow }
catalog_def -> catalog: "成果物定義・完了条件・根拠参照" { class: flow_schedule }
catalog_def -> planning: "検証済み成果物カタログ" { class: flow_schedule }
catalog -> planning: "定義の正本" { class: read_flow }
kata -> planning: "Kata grade・作成要件" { class: read_flow }
config -> planning: "メンバー・ロール" { class: read_flow }
register -> planning: "epic・track の対応" { class: read_flow }
strategy -> planning: "生成戦略" { class: read_flow }
planning -> strategy: "整合済みの戦略" { class: flow_schedule }
planning -> schedule: "タスク・担当・依存・マイルストーン" { class: flow_schedule }
planning -> plan: "対象・手順・完了条件" { class: flow_schedule }
```

### 5.2. 計画に沿った実行と評価

タスクと実行計画から成果物・実行記録・評価結果を残す。

```d2
shape: sequence_diagram

classes: {
  event: {
    shape: hexagon
    style: {
      fill: "#fffde7"
      stroke: "#f9a825"
      font-color: "#000000"
    }
  }
  process_exec-cycle: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e0f7fa"
      stroke: "#00838f"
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
  event_flow: {
    style: {
      font-color: "#000000"
      stroke: "#f9a825"
    }
  }
  read_flow: {
    style: {
      font-color: "#000000"
      stroke: "#78909c"
    }
  }
  flow_exec-cycle: {
    style: {
      font-color: "#000000"
      stroke: "#00838f"
    }
  }
}

exec_start: "⚡ 実行指示された" { class: event }
exec_cycle: "⚙️ 実行サイクル（実行・評価・完了）\nP-07〜P-08・P-11" { class: process_exec-cycle }
schedule: "📅 Schedule（track）" { class: store_transaction }
plan: "📋 実行計画 / plan" { class: store_transaction }
deliverable: "📄 成果物 / deliverable" { class: store_transaction }
record: "🧾 実行記録" { class: store_transaction }
grade: "🧪 評価結果" { class: store_transaction }

exec_start -> exec_cycle: "実行開始条件" { class: event_flow }
schedule -> exec_cycle: "対象タスク・担当・依存" { class: read_flow }
plan -> exec_cycle: "対象・手順・完了条件" { class: read_flow }
deliverable -> exec_cycle: "更新対象の成果物" { class: read_flow }
exec_cycle -> deliverable: "作成・更新した成果物" { class: flow_exec-cycle }
exec_cycle -> record: "result・evidence・検証結果" { class: flow_exec-cycle }
exec_cycle -> grade: "grade・finding・評価不能理由" { class: flow_exec-cycle }
```

実行サイクル内部の P-07 → P-08 の受け渡しと設定の参照は [[cdfd-exec-cycle|実行サイクル]] 第 5.1〜5.2 節に委ねる。成果物・実行記録・評価結果を次図と共有する。

### 5.3. 完了判断と完了記録

評価結果と完了条件を照合し、人間の判断に基づく完成と完了記録を残す。

```d2
shape: sequence_diagram

classes: {
  process_exec-cycle: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e0f7fa"
      stroke: "#00838f"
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
  event: {
    shape: hexagon
    style: {
      fill: "#fffde7"
      stroke: "#f9a825"
      font-color: "#000000"
    }
  }
  read_flow: {
    style: {
      font-color: "#000000"
      stroke: "#78909c"
    }
  }
  flow_exec-cycle: {
    style: {
      font-color: "#000000"
      stroke: "#00838f"
    }
  }
}

exec_cycle: "⚙️ 実行サイクル（実行・評価・完了）\nP-07〜P-08・P-11" { class: process_exec-cycle }
catalog: "📚 成果物カタログ / catalog" { class: store_master }
strategy: "🧭 スケジュール戦略" { class: store_master }
report: "📊 進捗報告" { class: store_transaction }
grade: "🧪 評価結果" { class: store_transaction }
deliverable: "📄 成果物 / deliverable" { class: store_transaction }
record: "🧾 実行記録" { class: store_transaction }
register: "📒 登録簿 / register" { class: store_transaction }
finish: "⚡ 完了判断と完了記録を\n確認できた" { class: event }

catalog -> exec_cycle: "完了条件・根拠参照" { class: read_flow }
strategy -> exec_cycle: "ゲート・マイルストーン基準" { class: read_flow }
report -> exec_cycle: "判断事項" { class: read_flow }
grade -> exec_cycle: "最新の grade・finding" { class: read_flow }
exec_cycle -> record: "人間の確定に基づく完了記録" { class: flow_exec-cycle }
exec_cycle -> register: "完了・再計画の決定記録" { class: flow_exec-cycle }
exec_cycle -> deliverable: "人間が確定した完成（status の ready 更新）" { class: flow_exec-cycle }
exec_cycle -> finish: "完了成立" { class: flow_exec-cycle }
```

領域別の入出力は [[cdfd-exec-cycle|実行サイクル]] 第 6 章、P-11 の照合は同書第 5.3 節を参照する。判断事項は次図の進捗報告から受け取る。

### 5.4. 進捗の可視化報告

報告時期に計画・実績・評価を照合し、関係者へ進捗と判断事項を提示する。

```d2
shape: sequence_diagram

classes: {
  event: {
    shape: hexagon
    style: {
      fill: "#fffde7"
      stroke: "#f9a825"
      font-color: "#000000"
    }
  }
  process_schedule: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e3f2fd"
      stroke: "#1565c0"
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
  event_flow: {
    style: {
      font-color: "#000000"
      stroke: "#f9a825"
    }
  }
  read_flow: {
    style: {
      font-color: "#000000"
      stroke: "#78909c"
    }
  }
  flow_schedule: {
    style: {
      font-color: "#000000"
      stroke: "#1565c0"
    }
  }
}

report_time: "⚡ 定期的な報告時期が\n到来した" { class: event }
reporting: "📅 P-09 進捗可視化報告" { class: process_schedule }
catalog: "📚 成果物カタログ / catalog" { class: store_master }
strategy: "🧭 スケジュール戦略" { class: store_master }
schedule: "📅 Schedule（track）" { class: store_transaction }
register: "📒 登録簿 / register" { class: store_transaction }
record: "🧾 実行記録" { class: store_transaction }
grade: "🧪 評価結果" { class: store_transaction }
report: "📊 進捗報告" { class: store_transaction }
reported: "⚡ 要求された進捗報告を\n関係者が参照できた" { class: event }

report_time -> reporting: "報告契機" { class: event_flow }
catalog -> reporting: "報告対象の定義" { class: read_flow }
strategy -> reporting: "ゲート・マイルストーン基準" { class: read_flow }
schedule -> reporting: "計画" { class: read_flow }
record -> reporting: "実績・実行状態" { class: read_flow }
register -> reporting: "判断事項・対応状況" { class: read_flow }
grade -> reporting: "grade・finding" { class: read_flow }
reporting -> report: "確認済みの進捗・判断事項" { class: flow_schedule }
reporting -> reported: "報告提供完了" { class: flow_schedule }
```

進捗報告の判断事項は 5.3 の完了判断に引き渡す。

### 5.5. 派生情報の閲覧提供

生成要求を受け、正本と整合する派生ビュー・索引を閲覧提供する。

```d2
shape: sequence_diagram

classes: {
  event: {
    shape: hexagon
    style: {
      fill: "#fffde7"
      stroke: "#f9a825"
      font-color: "#000000"
    }
  }
  process_schedule: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e3f2fd"
      stroke: "#1565c0"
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
  event_flow: {
    style: {
      font-color: "#000000"
      stroke: "#f9a825"
    }
  }
  read_flow: {
    style: {
      font-color: "#000000"
      stroke: "#78909c"
    }
  }
  flow_schedule: {
    style: {
      font-color: "#000000"
      stroke: "#1565c0"
    }
  }
}

generate_request: "⚡ 派生成果物の生成が\n要求された" { class: event }
publishing: "📅 P-10 派生生成閲覧提供" { class: process_schedule }
catalog: "📚 成果物カタログ / catalog" { class: store_master }
schedule: "📅 Schedule（track）" { class: store_transaction }
register: "📒 登録簿 / register" { class: store_transaction }
record: "🧾 実行記録" { class: store_transaction }
deliverable: "📄 成果物 / deliverable" { class: store_transaction }
derived: "🗂️ 派生ビュー・索引" { class: store_transaction }
published: "⚡ 正本と整合する派生情報を\n関係者が閲覧できた" { class: event }

generate_request -> publishing: "生成契機" { class: event_flow }
catalog -> publishing: "生成対象の定義" { class: read_flow }
schedule -> publishing: "計画の正本" { class: read_flow }
register -> publishing: "登録項目の正本" { class: read_flow }
record -> publishing: "実行結果の正本" { class: read_flow }
deliverable -> publishing: "成果物の正本" { class: read_flow }
publishing -> derived: "整合確認済みの派生情報" { class: flow_schedule }
publishing -> published: "閲覧提供完了" { class: flow_schedule }
```

派生情報から正本や完了判断を書き換えない。

### 5.6. 例外時の戻り：定義・計画・判断事項の補完

不足を補完元へ返し、カタログ・計画・判断事項を再提示する。

```d2
shape: sequence_diagram

classes: {
  process_schedule: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e3f2fd"
      stroke: "#1565c0"
      font-color: "#000000"
    }
  }
  process_exec-cycle: {
    shape: rectangle
    style: {
      border-radius: 8
      fill: "#e0f7fa"
      stroke: "#00838f"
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
  flow_schedule: {
    style: {
      font-color: "#000000"
      stroke: "#1565c0"
    }
  }
  flow_exec-cycle: {
    style: {
      font-color: "#000000"
      stroke: "#00838f"
    }
  }
  read_flow: {
    style: {
      font-color: "#000000"
      stroke: "#78909c"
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

catalog_def: "📅 P-03 成果物カタログ定義" { class: process_schedule }
planning: "📅 P-04 スケジュール計画展開" { class: process_schedule }
exec_cycle: "⚙️ 実行サイクル（実行・評価・完了）\nP-07〜P-08・P-11" { class: process_exec-cycle }
catalog: "📚 成果物カタログ / catalog" { class: store_master }
reporting: "📅 P-09 進捗可視化報告" { class: process_schedule }
report: "📊 進捗報告" { class: store_transaction }

planning -> catalog_def: "定義の不足・不整合" { class: flow_schedule }
catalog_def -> planning: "補完・修正済みの成果物カタログ" { class: flow_schedule }
exec_cycle -> catalog_def: "不足する評価条件・根拠参照・特定できない完了条件" { class: flow_exec-cycle }
catalog_def -> catalog: "補完した完了条件・根拠参照" { class: flow_schedule }
catalog -> exec_cycle: "補完した完了条件・根拠参照" { class: read_flow }
exec_cycle -> planning: "再計画要求（依存・期間・担当の不整合・完了条件未充足）" { class: flow_exec-cycle }
planning -> exec_cycle: "再展開されたタスク・実行計画" { class: flow_schedule }
exec_cycle -> reporting: "判断事項の不足・報告対象と時点" { class: flow_exec-cycle }
reporting -> report: "補完した判断事項" { class: flow_schedule }
report -> exec_cycle: "補完した判断事項" { class: read_flow }
```

依存の定義が正しく先行作業だけが未完了なら、着手せず充足を待つ（[[cdfd-exec-cycle|実行サイクル]] の `E-07-01`）。依存・期間・担当の定義自体が不整合なら P-04 へ返し、再展開した計画を再提示する。検証失敗・レビュー差し戻しでは、同書第 5.4 節・第 8.1 節に従い、成果物または result を補完して検証・必要な再評価・完了照合へ戻す。判断事項の不足だけなら P-09 が補完する。
