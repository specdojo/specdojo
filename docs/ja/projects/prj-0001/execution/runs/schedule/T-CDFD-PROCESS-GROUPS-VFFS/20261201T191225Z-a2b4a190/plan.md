---
specdojo:
  id: prj-0001:xrp-t-cdfd-process-groups-vffs-20261201t191225z-a2b4a190
  type: exec-plan
  rulebook: none
  task_id: T-CDFD-PROCESS-GROUPS-VFFS
  name: "完成版レビュー（実装照合）"
  mode: review
  status: ready
  project_id: prj-0001
  owner: BA
  approach: retrofit
  targets:
    - cdfd-orchestrator
---

# Review Plan: T-CDFD-PROCESS-GROUPS-VFFS

## 1. このフェーズで行うこと

完成版を変更せず、evidence_refs が示す現在動作、意図された仕様、done_criteria を照合する。実装との一致・乖離・未確認範囲を判定し、根拠と修正対象候補を review result に記録する。

## 2. 対象成果物

- `name`: 概念データフロー図（Orchestrator）
- `depends_on`:
  - [[cdfd-project-config]]
  - [[cdfd-register]]
  - [[cdfd-schedule]]
  - [[cdfd-routine]]
  - [[cdfd-exec-cycle]]
  - [[cdfd-deprecation]]
- `overview`: 6 つのプロセスグループへ要求を発行してプロジェクト全体の PDCA を調整する Orchestrator グループ（P-14）の領域内プロセス、起点イベント、例外・復旧、データストアの読み書きを定義する。対話型の運転と runner による自動運転を含む
- `path`: `docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md`
- `rulebook`: `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-CDFD-PROCESS-GROUPS-VFFS/20261201T191225Z-a2b4a190/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 実装エビデンス

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の確認入力である。実行記録にある対応記録の突き合わせに使い、実装は変更しない。

- `src/commands/orchestrator.ts`（implementation）: orchestrator コマンドによる対話型オーケストレーターの起動
- `.claude/agents/specdojo-orchestrator.md`（implementation）: 対話型オーケストレーターの入口指示
- `src/routine/routine.ts`（implementation）: 自動運転での定期実行の due 判定と起動

## 4. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cdfd-orchestrator.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-CDFD-PROCESS-GROUPS-VFFS-0888f9bb68-20261201T190936Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 88
- `graded_at`: 2026-12-01T19:12:25.835Z（`graded_by`: sol-review-executor）
- finding 件数: blocker 0 / major 4 / minor 2 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 4 | 100 |
| `vp-arc-cross-document-consistency` | 1 | 25 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 4 | 100 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 2 | 50 |
| `vp-dev-testability` | 4 | 100 |
| `vp-ops-agent-boundary` | 4 | 100 |
| `vp-ops-operability` | 3 | 75 |
| `vp-ops-release-readiness` | 4 | 100 |
| `vp-pm-control-reporting` | 4 | 100 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 4 | 100 |
| `vp-qe-done-criteria` | 4 | 100 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 4 | 100 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [major/`vp-arc-cross-document-consistency`; line=209]: 本書12・200行は実行機会の判定を routine 系へ委譲していますが、docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-routine.md の適用範囲と3章は時期・取りこぼし・busy の判定を Orchestrator に委ねています。未決事項への記録だけでは責務の不一致は解消しないため、責務を決定して双方の対象範囲と委譲先を一致させてください。
- `F002` [major/`vp-arc-cross-document-consistency`; line=210]: 本書35行は稼働構成を参照専用としていますが、docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md の5.3節は Orchestrator から稼働構成へ「承認済構成」を書く線を定義しています。構成更新を P-12 の責務とする境界を決定し、本書と全体概要の読み書きの定義を一致させてください。
- `F003` [major/`vp-dev-implementation-readiness`; line=152]: P-14-03 の結果取得経路は図の20番と170行のデータストア欄では実行記録だけですが、198行では登録要求の拒否理由も受け取り、委譲先 cdfd-routine の E-05-02 では実行機会がない場合に何も記録しません。実行記録が生成されない要求でも結果と理由を受領して完了できるよう、要求先からの応答経路と実行記録参照の使い分けを図・入出力表に明記してください。
- `F004` [major/`vp-qe-omissions-consistency`; line=170]: P-14-03 の主要入力には要求先の結果があり、198〜202行には委譲先ごとの戻す条件がありますが、図には要求先から結果を返す線がなく、入出力表の取得先も実行記録に限定されています。実行記録を作らない拒否・非起動も含めて完了条件を満たす受領経路を定め、図と入出力表を一致させてください。
- `F005` [minor/`vp-qe-omissions-consistency`; line=189]: E-14-03 は記録競合時の共通方針を示していますが、対象プロセスが P-14-02・P-14-03 に限られ、登録簿へ直接記帳する P-14-01・P-14-04 が含まれていません。引き継ぎの受け取り・起票にも停止範囲と再開条件を適用できるよう、対象プロセスの対応を補ってください。
- `F006` [minor/`vp-ops-operability`; line=189]: ロックを奪わず解放後に記録を確定する運用方針はありますが、E-14-03 の対象欄には引き継ぎを記帳する P-14-01・P-14-04 がありません。運転開始時や終了時の記帳競合でも同じ待機・再開手順へ到達できるよう、両プロセスを対象に含めてください。

## 5. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | BA | vp-ba-requirements-completeness | 全体概要の P-14 の起点イベント・業務目的が「プロセス領域」章で矛盾なく詳細化され、対話型運転と自動運転が同じ要求発行のプロセスで説明できること |
| DC-002 | ARC | vp-arc-technical-constraints | 稼働構成、登録簿、実行記録への直接の読み書きと、6 つのプロセスグループへの要求がグループ外委譲として識別できること |
| DC-003 | QE | vp-qe-verifiability | 実行ロックの競合、要求先の失敗、承認待ちなど、サイクルの継続を変える主要例外の検出条件と再開条件が判定できること |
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
