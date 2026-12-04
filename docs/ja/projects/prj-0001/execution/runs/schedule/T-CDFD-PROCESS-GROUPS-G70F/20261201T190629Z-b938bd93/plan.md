---
specdojo:
  id: prj-0001:xrp-t-cdfd-process-groups-g70f-20261201t190629z-b938bd93
  type: exec-plan
  rulebook: none
  task_id: T-CDFD-PROCESS-GROUPS-G70F
  name: "完成版レビュー（実装照合）"
  mode: review
  status: ready
  project_id: prj-0001
  owner: BA
  approach: retrofit
  targets:
    - cdfd-routine
---

# Review Plan: T-CDFD-PROCESS-GROUPS-G70F

## 1. このフェーズで行うこと

完成版を変更せず、evidence_refs が示す現在動作、意図された仕様、done_criteria を照合する。実装との一致・乖離・未確認範囲を判定し、根拠と修正対象候補を review result に記録する。

## 2. 対象成果物

- `name`: 概念データフロー図（routine 系）
- `depends_on`:
  - [[cdfd-overview]]
- `overview`: 定期実行定義とジョブ定義からなる routine 系グループ（P-05〜P-06）の領域内プロセス、起点イベント、例外・復旧、データストアの読み書きを定義する
- `path`: `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`
- `rulebook`: `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-CDFD-PROCESS-GROUPS-G70F/20261201T190629Z-b938bd93/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 実装エビデンス

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の確認入力である。実行記録にある対応記録の突き合わせに使い、実装は変更しない。

- `src/routine/routine.ts`（implementation）: 定期実行定義の検証と due 判定、委譲と実行結果の記録
- `src/job/job.ts`（implementation）: ジョブ定義の検証と job run の生成・checkpoint の更新
- `src/job/definition.ts`（implementation）: ジョブ定義の runner 直接実行と agent 委譲の区分・成功条件の読込

## 4. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cdfd-routine.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-CDFD-PROCESS-GROUPS-G70F-513f35f4d7-20261201T190256Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 79
- `graded_at`: 2026-12-01T19:06:28.758Z（`graded_by`: sol-review-executor）
- finding 件数: blocker 0 / major 8 / minor 2 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 1 | 25 |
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
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 2 | 50 |
| `vp-ux-language-consistency` | 3 | 75 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [major/`vp-ba-requirements-completeness`; line=240]: P-05-02 は人間が指定した無効な定義も即時実行の対象とする一方、E-05-02 は「全定義が無効」を実行機会なしの条件として無条件に列挙している。全定義が無効な場合の即時実行を誤って抑止しないよう、この非起動条件を定時の起動に限定するか、即時実行を優先する条件を明記する。
- `F002` [major/`vp-arc-cross-document-consistency`; line=262]: 本書の P-05-02 と第5.2節は実行機会の判定を routine 系の責務とするが、docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-routine.md の第2章・第3章は時期・取りこぼし・busy の判定を Orchestrator に委ねている。未決事項として認識されていても後続設計の責務が二通りになるため、採用する境界を決定して双方の本文・図・委譲を整合させる。
- `F003` [major/`vp-arc-cross-document-consistency`; line=243]: E-05-05 は busy の回を済みにせず、周期の経過を待たず同じ予定時刻から流し直すと定めるが、docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md の第3.1節は skip 後も interval を待つとし、T-05 はスキップした機会を消化済みとする。次回起動の期待結果が相反するため、busy と対象なしの扱いを区別した同一の規則へ整合させる。
- `F004` [minor/`vp-arc-conciseness`; line=229]: 状態遷移の参照表にある「実行中」「成功・部分完了・スキップ・失敗」の列挙は、プロセスの完了条件と参照先 STSD にある状態情報の再掲である。この表は状態を変えるプロセス ID と STSD の対応だけにしても判断情報を失わないため、括弧内の状態名を省く。
- `F005` [major/`vp-dev-implementation-readiness`; line=254]: 第5.2節は Orchestrator を含む要求先から「操作の結果」を受け取って P-05-03 を完了する流れを示すが、委譲表の Orchestrator 行は引き渡す情報が実行結果・理由・待ち回数だけで、戻す条件も次の定時の起動になっている。起動元としての調整と監視操作の委譲を分け、監視操作の要求内容と当該操作の結果を返す条件を定める。
- `F006` [major/`vp-qe-done-criteria`; line=243]: DC-003 が要求する次回判定を変える主要例外の判定可能性について、E-05-05 は流し直しの上限値またはその正本参照を示していないため、再試行を続ける回と済みにする回を判定できない。上限と境界条件を確定し、未確定の間は未充足条件として明示する。
- `F007` [major/`vp-qe-verifiability`; line=243]: E-05-05 の「回数が上限を超えた回」と「上限到達」は終了境界の表現が揃わず、上限値の定義先もない。採用する値または正本への参照、何を一回と数えるか、上限ちょうどと上限超過時の期待動作を明示し、境界値で pass / fail を判定できるようにする。
- `F008` [major/`vp-qe-omissions-consistency`; line=240]: 第3章の P-05-02 は無効な定義の即時実行を認めるが、E-05-02 は全定義が無効なら要求せず終了するとしており、同じ入力に起動と非起動の両方が成立する。定時起動と人間の即時実行を区別し、表・図の非起動条件を一つの判断に揃える。
- `F009` [minor/`vp-ux-language-consistency`; line=229]: P-05-02 に併記した「実行中」は、参照先 stsd-routine-run が running の状態名として定める「試行中」と一致しない。別状態と誤解させないよう正本の名称に揃えるか、状態名の併記を省いてプロセスと STSD の対応だけを示す。
- `F010` [major/`vp-ops-operability`; line=245]: E-05-07 は段の要求が結果を返した場合を扱う一方、試行開始の記録後に中断して結果が確定しない場合や、結果更新後に履歴記録だけが失敗した場合の停止範囲・確認担当・再開条件がない。参照先 stsd-routine-run の第3.2節・M-01 にある復旧未決を本書の例外または未決事項へ接続し、次回判定を続けてよい条件を明示する。

## 5. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | BA | vp-ba-requirements-completeness | 全体概要の P-05〜P-06 の起点イベント・業務目的が「プロセス領域」章で領域ごとに矛盾なく詳細化され、定期実行の定義から register 系・schedule 系への要求までがプロセス単位で確認できること |
| DC-002 | ARC | vp-arc-technical-constraints | 定期実行定義、ジョブ定義、実行記録への読み書きがプロセス単位で識別でき、名称が全体概要の「データストア」と一致し、実行サイクルへの実行要求がグループ外委譲として示されていること |
| DC-003 | QE | vp-qe-verifiability | 対象なし、取りこぼし、重複起動、利用制限など、次回の判定を変える主要例外の検出条件と再開条件が判定できること |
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
