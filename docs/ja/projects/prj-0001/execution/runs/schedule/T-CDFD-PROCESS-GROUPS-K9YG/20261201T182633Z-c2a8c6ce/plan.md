---
specdojo:
  id: prj-0001:xep-t-cdfd-process-groups-k9yg-20261201t182633z-c2a8c6ce
  type: exec-plan
  rulebook: none
  task_id: T-CDFD-PROCESS-GROUPS-K9YG
  name: "冗長さの整理"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: BA
  approach: condense
  targets:
    - cdfd-project-config
---

# Condense Plan: T-CDFD-PROCESS-GROUPS-K9YG

## 1. このフェーズで行うこと

1 文書の冗長さを削る・まとめる・参照に置き換える。判断に要る背景・制約・例外・完了条件と意味を保ち、新しい内容を足さず、修正・保持した箇所と原因を result に記録する。

既存の 1 文書の中の冗長さを直す。内容を書き足す最後の edit（標準では磨き込み）の後、review の前に実行する。文書をまたぐ重複の整理は `cross-deliverable-dedup` に委ねる。

## 2. 対象と参照

- `name`: 概念データフロー図（プロジェクト構成の構築・管理）
- `path`: `docs/ja/product/010-business-specs/010-data-flow/cdfd-project-config.md`
- `rulebook`: `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `recipe`: `docs/ja/specdojo/recipes/cdfd-recipe.md`
- `sample`: `docs/ja/specdojo/samples/cdfd-sample.md`
- `template`: `docs/ja/specdojo/templates/cdfd-template.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-CDFD-PROCESS-GROUPS-K9YG/20261201T182633Z-c2a8c6ce/result.md`

判定の正本は [[specdojo:pm-review-viewpoints|共通レビュー観点一覧]] の `vp-arc-conciseness`。対象の rulebook と完了条件、原因の根拠に必要な宣言済み Kata だけを読む。ほかの文書は変更しない。

owner として達成する狙い:

- 全体概要の P-01・P-12 の起点イベント・業務目的が「プロセス領域」章で領域ごとに矛盾なく詳細化され、Kata の配置と稼働構成の初期化・変更がプロセス単位で確認できること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [ARC] 稼働構成と Kata への読み書きと生成先がプロセス単位で識別でき、名称が全体概要の「データストア」と一致し、他グループへの引き渡しがグループ外委譲として示されていること
- [QE] 既存設定の検出、雛形の不足、構成の検証失敗など、成果の採否を変える主要例外の検出条件と再開条件が判定できること
- [PO] 稼働構成の変更の承認が人間の判断として表され、承認境界が承認できること

## 3. 進め方

1. 対象文書を読み、繰り返し（`repetition`）、表と本文の二重の説明（`table-prose`）、図をなぞる文（`figure-prose`）、目的に要らない背景（`unneeded-background`）、正本の再掲（`canonical-restatement`）の候補を場所ごとに洗い出す。判定は上記の観点の正本で確かめる。
2. 判断に要る背景・制約・例外・完了条件は残す。長さだけで削らず、内容・決定・完了条件の意味を変えない。新しい内容を足さない。
3. 候補ごとに削る（`delete`）・まとめる（`merge`）・既存の正本への参照に置き換える（`reference`）のどれかで直す。残す必要がある候補は `retain` として理由を記録する。
4. 原因は `FindingCause` の `document` または `kata` とする。`kata` は宣言済み Kata の種類（`kind`）と根拠の箇所（`location`）を示せる場合だけ使い、示せない場合は `document` とする。Kata 自身は編集しない。
5. 修正前の場所・種類・直し方・意味を保った根拠または残した理由・原因を 1 件ずつ記録し、必須情報が維持されたことを確認する。候補がなければ変更不要の理由を報告する。

## 4. result への記録

[[specdojo:plan-result-lifecycle-guide]] の condense の記録形式に従い、result の frontmatter の `condense_records` と本文の表を対応させる。リストが空の場合も `[]` を明示する。

pipeline executor は result を編集せず、最終報告の `<specdojo_executor_evidence>` 内に `condense_records` を追加する。各要素は `location`、`category`、`action`、`reason`、`cause` の 5 項目とし、原因は `{"type":"document"}` または `{"type":"kata","kind":"recipe","location":"見出し・行・引用"}` の形で書く。runner が検証し、frontmatter と表へ同じ記録を転記する。

## 5. 完了手順

1. 対象文書だけを修正し、意味と必須情報が維持されたことを確認する。
2. 共通規約に従って整形・静的検査を行う。
3. 修正・保持の記録と検証結果を報告する。単独実行では result の必須セクションを埋める。

## 6. 異常終了の条件

- 対象が未作成・対象が複数・意味の維持を判断できない・静的検査未解消の場合は終了コード 1 とし、理由・根拠・次の行動を報告する。
- 標準エラー出力には `blocked: <reason>; need=<next action>; ref=<path>` を記録する。状態遷移は runner が行う。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
