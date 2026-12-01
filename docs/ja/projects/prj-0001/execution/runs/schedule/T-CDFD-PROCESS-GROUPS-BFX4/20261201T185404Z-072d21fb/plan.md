---
specdojo:
  id: prj-0001:xrp-t-cdfd-process-groups-bfx4-20261201t185404z-072d21fb
  type: exec-plan
  rulebook: none
  task_id: T-CDFD-PROCESS-GROUPS-BFX4
  name: "完成版レビュー（実装照合）"
  mode: review
  status: ready
  project_id: prj-0001
  owner: BA
  approach: retrofit
  targets:
    - cdfd-deprecation
---

# Review Plan: T-CDFD-PROCESS-GROUPS-BFX4

## 1. このフェーズで行うこと

完成版を変更せず、evidence_refs が示す現在動作、意図された仕様、done_criteria を照合する。実装との一致・乖離・未確認範囲を判定し、根拠と修正対象候補を review result に記録する。

## 2. 対象成果物

- `name`: 概念データフロー図（文書の廃棄）
- `depends_on`:
  - [[cdfd-overview]]
- `overview`: 非推奨化保管からなる文書の廃棄グループ（P-13）の領域内プロセス、起点イベント、例外・復旧、データストアの読み書きを定義する
- `path`: `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md`
- `rulebook`: `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-CDFD-PROCESS-GROUPS-BFX4/20261201T185404Z-072d21fb/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 実装エビデンス

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の確認入力である。実行記録にある対応記録の突き合わせに使い、実装は変更しない。

- `src/deliverable/deliverable.ts`（implementation）: deliverable コマンド入口から到達する非推奨化した成果物の退避
- `src/deliverable/trash.ts`（implementation）: 文書の保管庫への移動と成果物カタログの path の更新（local_id は維持）

## 4. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cdfd-deprecation.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-CDFD-PROCESS-GROUPS-BFX4-8b91a1b905-20261201T185132Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 90
- `graded_at`: 2026-12-01T18:54:04.761Z（`graded_by`: sol-review-executor）
- finding 件数: blocker 0 / major 4 / minor 3 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 4 | 100 |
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
| `vp-pm-control-reporting` | 3 | 75 |
| `vp-pm-dependency-risk` | 4 | 100 |
| `vp-pm-plan-feasibility` | 4 | 100 |
| `vp-po-decision-readiness` | 4 | 100 |
| `vp-po-publication-accountability` | 4 | 100 |
| `vp-po-purpose-alignment` | 4 | 100 |
| `vp-qe-config-validity` | 4 | 100 |
| `vp-qe-done-criteria` | 4 | 100 |
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 3 | 75 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [minor/`vp-pm-control-reporting`; line=170]: 未決事項2件には決定者と決定時期があるが、PJR等の追跡先レコードへの参照がないため、担当 Role code と引き継ぎ先を示し、判断待ちから決定記録まで追跡できるようにする。
- `F002` [major/`vp-ba-requirements-completeness`; line=154]: 例外表は移動前の停止を定めているが、文書が保管庫へ移った後にカタログ更新が失敗した場合の扱いがなく、参照先が実在しない状態を利用者がどう解消するか判断できないため、部分完了時の停止範囲、通知内容、整合回復の受入条件を追加する。
- `F003` [minor/`vp-arc-conciseness`; line=139]: 状態遷移の参照表にある「未確定・利用可能→廃止」は stsd-deliverable の遷移定義の再掲であり、P-13-01 と参照先の対応だけを残しても判断情報を失わないため、遷移元・遷移先の記述を参照に置き換える。
- `F004` [major/`vp-dev-implementation-readiness`; line=23]: P-13-02 は文書移動とカタログ更新の両方を完了条件にする一方、先行する移動だけが成功した場合に戻すのか更新を補完するのかが未定義であるため、実装が保証する整合状態と復旧の責務・再開条件を定める。
- `F005` [minor/`vp-qe-verifiability`; line=149]: E-13-01 は新しい正本または移行先への案内の不足で停止するが、再開条件は新しい正本の用意だけなので、案内が欠けたままでも再開条件を満たしてしまうため、正本と移行案内の双方を確認してから再判断する条件にそろえる。
- `F006` [major/`vp-qe-omissions-consistency`; line=154]: E-13-06 は移動前のカタログ書き換え検証だけを扱い、移動後のカタログ保存失敗による文書配置と参照先の不整合を扱う例外がないため、部分更新を検出し、完了扱いを止め、整合を回復する条件を主要例外として補う。
- `F007` [major/`vp-ops-operability`; line=151]: 文書移動後にカタログ更新が失敗すると、同じ要求の再実行は旧位置に文書がない E-13-03 で停止するが、その状態からの復旧手順や委譲先がないため、移動済み文書とカタログを照合して整合を回復する担当・手順・再開条件を示す。

## 5. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | BA | vp-ba-requirements-completeness | 全体概要の P-13 の起点イベント・業務目的が「プロセス領域」章で矛盾なく詳細化され、非推奨化の判断から保管庫への移動までがプロセス単位で確認できること |
| DC-002 | ARC | vp-arc-technical-constraints | 成果物、成果物カタログ、保管庫（trash）への読み書きがプロセス単位で識別でき、local_id と Schedule task ID を維持する対応関係が示されていること |
| DC-003 | QE | vp-qe-verifiability | 移動先が既に存在する場合、対象文書またはカタログの項目が見つからない場合の停止条件が判定できること |
| DC-004 | PO | vp-po-decision-readiness | 非推奨化の判断が人間の判断として表され、恒久的な削除・復元を対象外とする承認境界が承認できること |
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
