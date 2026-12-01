---
specdojo:
  id: prj-0001:xrp-t-cdfd-process-groups-5zhn-20261201t184223z-0d62e179
  type: exec-plan
  rulebook: none
  task_id: T-CDFD-PROCESS-GROUPS-5ZHN
  name: "完成版レビュー（実装照合）"
  mode: review
  status: ready
  project_id: prj-0001
  owner: BA
  approach: retrofit
  targets:
    - cdfd-exec-cycle
---

# Review Plan: T-CDFD-PROCESS-GROUPS-5ZHN

## 1. このフェーズで行うこと

完成版を変更せず、evidence_refs が示す現在動作、意図された仕様、done_criteria を照合する。実装との一致・乖離・未確認範囲を判定し、根拠と修正対象候補を review result に記録する。

## 2. 対象成果物

- `name`: 概念データフロー図（実行サイクル）
- `depends_on`:
  - [[cdfd-overview]]
- `overview`: タスク実行、成果物評価、タスク完了からなり、register・schedule・routine の 3 系統が共用する実行サイクルグループ（P-07〜P-08・P-11）の領域内プロセス、起点イベント、例外・復旧、データストアの読み書きを定義する
- `path`: `docs/ja/product/010-business-specs/010-data-flow/cdfd-exec-cycle.md`
- `rulebook`: `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-CDFD-PROCESS-GROUPS-5ZHN/20261201T184223Z-0d62e179/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 実装エビデンス

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の確認入力である。実行記録にある対応記録の突き合わせに使い、実装は変更しない。

- `src/exec/commands.ts`（implementation）: exec コマンド入口から到達する plan の生成、claim・complete・block の状態遷移、状態の参照
- `src/exec/run/agent-pipeline.ts`（implementation）: executor・reporter の起動、親の検証、result の記録
- `src/exec/events.ts`（implementation）: 実行記録の状態遷移イベントの記録と現在状態の導出
- `src/grade/core.ts`（implementation）: 成果物と Kata の評価、done_criteria の判定、finding の記録
- `src/exec/review-completion.ts`（implementation）: review の verdict によるタスクの完了可否の判定

## 4. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `docs/ja/product/010-business-specs/010-data-flow/cdfd-exec-cycle.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cdfd-exec-cycle.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-CDFD-PROCESS-GROUPS-5ZHN-358da095d1-20261201T183830Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 85
- `graded_at`: 2026-12-01T18:42:22.894Z（`graded_by`: sol-review-executor）
- finding 件数: blocker 0 / major 6 / minor 1 / note 1

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 4 | 100 |
| `vp-arc-cross-document-consistency` | 2 | 50 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 2 | 50 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 2 | 50 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 2 | 50 |
| `vp-ops-release-readiness` | 4 | 100 |
| `vp-pm-control-reporting` | 4 | 100 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 4 | 100 |
| `vp-qe-done-criteria` | 2 | 50 |
| `vp-qe-omissions-consistency` | 3 | 75 |
| `vp-qe-verifiability` | 2 | 50 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [major/`vp-ba-requirements-completeness`; line=23]: 3系統を共通プロセスで扱うと宣言している一方、P-07-02 の完了は成果物または登録項目の更新、P-07-04 の完了は成果の統合、P-08-01 の入力は成果物とカタログの完了条件に限定されており、成果物を更新しない直接実行の Job や登録項目の対応結果を評価して終える経路を説明できないため、対象別の適用条件・入力・正常終了条件を同じプロセス内に補う必要がある。
- `F002` [major/`vp-arc-cross-document-consistency`; line=406]: 本書8.2は「job run の状態の管理」を cdfd-routine へ委譲しているが、docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md の2章は job run の生成・checkpoint 更新を実行サイクルへ委ね、7章は状態を実行サイクルが変えると明記し、8.2も生成・重複防止・checkpoint 更新を本書へ委譲しているため、双方が相手を管理主体とする責務の循環を解消する必要がある。
- `F003` [note/`vp-arc-conciseness`; line=1]: 大きさの指標: 本文が宣言された sample（specdojo:cdfd-sample）の 1.59 倍（14,061 字、sample は 8,858 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。
- `F004` [major/`vp-dev-implementation-readiness`; line=356]: P-07-01〜P-07-04 の主要入出力には、routine 側から渡される Job の入力・予定時刻・起動元・busy 時の扱いと、job run の識別・生成・checkpoint 更新・結果返却の対応がなく、担当も人または executor と reporter を前提としているため、runner が直接実行する Job を実装できるよう各情報を扱うプロセスと条件を補う必要がある。
- `F005` [major/`vp-qe-done-criteria`; line=11]: 対象に含めた Job について、直接実行・成果物更新なしの正常終了と、busy・前提条件不成立・同一実行の処理済みによる扱いが本文にないため、3系統の要求を共通プロセスで説明する DC-001 と、成果の採否・再開位置を変える主要例外を判定する DC-003 を満たすよう補完する必要がある。
- `F006` [major/`vp-qe-verifiability`; line=389]: E-07-01 は着手不可を一括して拒否するだけで、Job が busy の場合、処理対象がない場合、同じ実行機会が処理済みの場合を区別せず、成功・スキップ等の返却結果と同じ機会を再試行する条件も定めていないため、routine 側が次回判定を行える検出条件・返却結果・再開条件を追加する必要がある。
- `F007` [minor/`vp-qe-omissions-consistency`; line=379]: 状態遷移の参照は E-07-01 を実行の「中断」に含めているが、389行の例外表は着手を記録せず拒否すると定めているため、拒否された要求で既存タスクを中断させると誤読されないよう E-07-01 を中断の対応から外すか、状態を変えないことを明示する必要がある。
- `F008` [major/`vp-ops-operability`; line=406]: routine への引き渡しは「Job の実行記録、評価・完了の結果」とするだけで、今回の機会を再試行する busy と処理済みにできるスキップの区別、部分完了の返却、checkpoint を進める条件、既存 job run を再利用する条件がないため、重複実行や実行機会の取りこぼしを防げるよう運用上の受け渡しと再開方法を具体化する必要がある。

## 5. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | BA | vp-ba-requirements-completeness | 全体概要の P-07〜P-08・P-11 の起点イベント・業務目的が「プロセス領域」章で領域ごとに矛盾なく詳細化され、3 系統のどの要求でも同じプロセスで説明できること |
| DC-002 | ARC | vp-arc-technical-constraints | 実行計画、Kata、稼働構成、成果物、登録簿、実行記録、評価結果への読み書きがプロセス単位で識別でき、名称が全体概要の「データストア」と一致していること |
| DC-003 | QE | vp-qe-verifiability | 利用制限、保護対象の変更、検証失敗、統合失敗、評価の陳腐化など、成果の採否と再開位置を変える主要例外の検出条件と再開条件が判定できること |
| DC-004 | PO | vp-po-decision-readiness | 承認と完了の確定を AI Agent の自動処理として表していないこと |
<!-- prettier-ignore-end -->

<!-- markdownlint-enable MD055 MD056 -->

## 6. 進め方

retrofit のタスクは、既存の実装を根拠に成果物を意図された仕様へ合わせることを求めた。成果物の内容の品質は grade が評価済みである。review は成果物を読み直して判定せず、実装との対応が記録されているかを確認する。

1. フェーズ説明と完了条件が求めた作成・更新が、対象成果物に行われたかを確認する。
2. 実行記録に、「実装エビデンス」に列挙された各パスについて、成果物の記述との対応と判定（一致・乖離・確認不能・未確認）が残っているかを確認する。記録のないパスは未充足事項とする。
3. 乖離ごとに修正対象候補（実装・文書・意思決定）と根拠が記録されているか、調査できなかった範囲が明示されているかを確認する。
4. 実装から目的・業務判断・将来方針を推測して成果物へ書いた形跡が finding にある場合は、このタスクの完了を妨げるかを判断する。

本タスクの実行に必要な retrofit の確認方針は、このセクションで完結する。approach 全体の定義を確認したい場合のみ、参考として [[specdojo:ryu-guide]] を参照する。

## 7. 完了手順

1. 共通規約の `review の判断手順` に従い、評価結果の鮮度を確認してから完了可否を判断する。
2. result の各セクションを埋める。`評価結果の確認` には鮮度確認のコマンドと出力、grade の `verdict` / `score` / finding 件数を書く。`判断根拠` には照合した内容を、`未充足事項・改善指示` には未充足事項と改善指示を書く。`approach に応じた確認` には実装エビデンスの対応記録の確認結果と未確認範囲を、`decision` には `verdict` を書く。review result の記入はタスク完了に必須であり、未記入のまま終了しない（詳細は共通規約を参照）。
3. 文書の参照は `[[id]]` 形式、実装参照はリポジトリルート相対パスで記載し、絶対パスを使わない。
4. verdict が `complete` 以外でも、review result を記録できた場合は正常終了する（終了コード 0）。

## 8. 異常終了の条件

- `evidence_refs` 欠落、実装エビデンス不存在、対象ファイル不明、result 更新不能など、review 自体を完了できない場合は異常終了する（終了コード 1）。評価結果が最新でない・評価不能であることは異常終了の理由にせず、verdict として記録する。
- 標準エラー出力に理由を出力する（例: `review-blocked: <reason>; ref=<path>`）。
- agent 自身は claim / complete / reopen / block を記録せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:0a9a60c0cf290acdf66e250274fb2db883829723ca3d3b292356b3276021b7f2` `docs/ja/projects/prj-0001/execution/conventions/0a9a60c0cf290acdf66e250274fb2db883829723ca3d3b292356b3276021b7f2.txt`
