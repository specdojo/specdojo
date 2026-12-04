---
specdojo:
  id: prj-0001:xrp-t-cdfd-process-groups-chax-20261201t190049z-ee48e46c
  type: exec-plan
  rulebook: none
  task_id: T-CDFD-PROCESS-GROUPS-CHAX
  name: "完成版レビュー（実装照合）"
  mode: review
  status: ready
  project_id: prj-0001
  owner: BA
  approach: retrofit
  targets:
    - cdfd-project-config
---

# Review Plan: T-CDFD-PROCESS-GROUPS-CHAX

## 1. このフェーズで行うこと

完成版を変更せず、evidence_refs が示す現在動作、意図された仕様、done_criteria を照合する。実装との一致・乖離・未確認範囲を判定し、根拠と修正対象候補を review result に記録する。

## 2. 対象成果物

- `name`: 概念データフロー図（プロジェクト構成の構築・管理）
- `depends_on`:
  - [[cdfd-overview]]
- `overview`: プロジェクト初期セットアップと稼働構成管理からなるプロジェクト構成の構築・管理グループ（P-01・P-12）の領域内プロセス、起点イベント、例外・復旧、データストアの読み書きを定義する
- `path`: `docs/ja/product/010-business-specs/010-data-flow/cdfd-project-config.md`
- `rulebook`: `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-CDFD-PROCESS-GROUPS-CHAX/20261201T190049Z-ee48e46c/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 実装エビデンス

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の確認入力である。実行記録にある対応記録の突き合わせに使い、実装は変更しない。

- `src/commands/init.ts`（implementation）: init コマンドによるプロジェクトの初期化と Kata・稼働構成の配置
- `src/shared/specdojo-config.ts`（implementation）: specdojo.config.json の読込・検証とプロジェクト登録・パス設定の解決
- `src/exec/agent-config.ts`（implementation）: agent・provider・実行既定値の稼働構成の読込と検証
- `src/update/run.ts`（implementation）: update コマンドによる SpecDojo の版と配置済み雛形の更新

## 4. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `docs/ja/product/010-business-specs/010-data-flow/cdfd-project-config.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cdfd-project-config.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-CDFD-PROCESS-GROUPS-CHAX-76d794c00c-20261201T185735Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 86
- `graded_at`: 2026-12-01T19:00:49.790Z（`graded_by`: sol-review-executor）
- finding 件数: blocker 0 / major 6 / minor 1 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 4 | 100 |
| `vp-arc-cross-document-consistency` | 4 | 100 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 3 | 75 |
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
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 2 | 50 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [major/`vp-ba-requirements-completeness`; line=22]: P-01-01 は「稼働構成がまだない」ことを起動条件とする一方、E-01-04 は書き込めた構成を残して同じプロセスから再実施するとしているため、稼働構成の作成後に配置が失敗した場合の再実施可否が矛盾する。新規開始と途中再開の条件を分け、既存構成がある再実施を許す条件を明示する必要がある。
- `F002` [minor/`vp-arc-technical-constraints`; line=315]: E-12-04 は申し送りの提案差分・待機状態に関する条件と版更新の条件を一つに並べ、前者が申し送り適用時だけの条件かを明示していない。図の13番・14番は別の条件付き経路なので、申し送り適用・版更新・手作業反映ごとに適用する検出条件を区別し、通常の版更新にも待機中の実行が必要だと誤読させないようにする必要がある。
- `F003` [major/`vp-dev-implementation-readiness`; line=311]: E-01-04 の再実施先である P-01-01 は稼働構成が存在しないことを要求するため、部分配置済みの構成を保持して不足分を補う処理の開始条件を実装できない。再実施時の起動条件と、残存構成を同じ導入条件で利用可能と判定する条件を定める必要がある。
- `F004` [major/`vp-qe-done-criteria`; line=311]: DC-003 が求める主要例外の再開条件について、E-01-04 は稼働構成を残して P-01-01 へ戻す一方、その起動条件は稼働構成が未作成の場合に限定されている。部分配置済みの場合にも成立する再開条件を本文に定めなければ、DC-003 の充足を確認できない。
- `F005` [major/`vp-qe-verifiability`; line=311]: 共通稼働構成の作成後に agent 配置が失敗したケースでは、E-01-04 の再実施指示と P-01-01 の未作成条件が相反し、再開を許すか拒否するかの期待結果が一意に定まらない。このケースで再開を許す条件と開始位置を整合させ、pass / fail を判定できるようにする必要がある。
- `F006` [major/`vp-qe-omissions-consistency`; line=22]: P-01-01 の「稼働構成がまだない」という条件に、E-01-04 が要求する部分配置後の再実施に対する例外がない。通常の起動条件と例外表の再開条件を整合させ、既存構成を保持した再実施が成立することを明示する必要がある。
- `F007` [major/`vp-ops-operability`; line=311]: E-01-04 は配置済みファイルを残して P-01-01 から再実施するとしているが、稼働構成が既にある場合は同プロセスの起動条件を満たさない。運用者が部分配置から復旧できるよう、残存構成を確認して再実施する条件と、変更管理へ切り替える条件を明示する必要がある。

## 5. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | BA | vp-ba-requirements-completeness | 全体概要の P-01・P-12 の起点イベント・業務目的が「プロセス領域」章で領域ごとに矛盾なく詳細化され、Kata の配置と稼働構成の初期化・変更がプロセス単位で確認できること |
| DC-002 | ARC | vp-arc-technical-constraints | 稼働構成と Kata への読み書きと生成先がプロセス単位で識別でき、名称が全体概要の「データストア」と一致し、他グループへの引き渡しがグループ外委譲として示されていること |
| DC-003 | QE | vp-qe-verifiability | 既存設定の検出、雛形の不足、構成の検証失敗など、成果の採否を変える主要例外の検出条件と再開条件が判定できること |
| DC-004 | PO | vp-po-decision-readiness | 稼働構成の変更の承認が人間の判断として表され、承認境界が承認できること |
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
