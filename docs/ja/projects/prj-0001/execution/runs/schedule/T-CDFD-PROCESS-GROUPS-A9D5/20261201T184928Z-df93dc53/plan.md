---
specdojo:
  id: prj-0001:xrp-t-cdfd-process-groups-a9d5-20261201t184928z-df93dc53
  type: exec-plan
  rulebook: none
  task_id: T-CDFD-PROCESS-GROUPS-A9D5
  name: "完成版レビュー（実装照合）"
  mode: review
  status: ready
  project_id: prj-0001
  owner: BA
  approach: retrofit
  targets:
    - cdfd-register
---

# Review Plan: T-CDFD-PROCESS-GROUPS-A9D5

## 1. このフェーズで行うこと

完成版を変更せず、evidence_refs が示す現在動作、意図された仕様、done_criteria を照合する。実装との一致・乖離・未確認範囲を判定し、根拠と修正対象候補を review result に記録する。

## 2. 対象成果物

- `name`: 概念データフロー図（register 系）
- `depends_on`:
  - [[cdfd-overview]]
- `overview`: 未整理事項や決定事項を登録項目として起票し、epic と track をつなぐ登録簿定義グループ（P-02）の領域内プロセス、起点イベント、例外・復旧、データストアの読み書きを定義する
- `path`: `docs/ja/product/010-business-specs/010-data-flow/cdfd-register.md`
- `rulebook`: `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-CDFD-PROCESS-GROUPS-A9D5/20261201T184928Z-df93dc53/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 実装エビデンス

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の確認入力である。実行記録にある対応記録の突き合わせに使い、実装は変更しない。

- `src/register/register.ts`（implementation）: register コマンド入口から到達する登録項目の起票・更新・派生ビュー生成
- `src/register/transition-commands.ts`（implementation）: 登録項目の状態遷移（start・wait・review・close・reject・defer・reopen）
- `src/register/epic.ts`（implementation）: epic の検証と track・domain との対応

## 4. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `docs/ja/product/010-business-specs/010-data-flow/cdfd-register.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cdfd-register.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-CDFD-PROCESS-GROUPS-A9D5-1f5553d4a6-20261201T184614Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 85
- `graded_at`: 2026-12-01T18:49:27.932Z（`graded_by`: sol-review-executor）
- finding 件数: blocker 0 / major 5 / minor 4 / note 0

grade が判定した観点（全観点）:

| 観点 | level | score |
| --- | --- | --- |
| `vp-arc-conciseness` | 3 | 75 |
| `vp-arc-cross-document-consistency` | 2 | 50 |
| `vp-arc-document-structure` | 4 | 100 |
| `vp-arc-single-responsibility` | 4 | 100 |
| `vp-arc-technical-constraints` | 4 | 100 |
| `vp-ba-business-value` | 4 | 100 |
| `vp-ba-requirements-completeness` | 2 | 50 |
| `vp-ba-stakeholder-clarity` | 4 | 100 |
| `vp-dev-change-impact` | 4 | 100 |
| `vp-dev-implementation-readiness` | 3 | 75 |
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

- `F001` [major/`vp-ba-requirements-completeness`; line=24]: P-02-03 は「note 以外の項目が起票された」を起動条件とし、完了経路を実行サイクルへの対応要求または待機としているため、epic 自身も実行要求の対象になる。epic は track の全体計画として扱い、具体作業は子項目へ渡す正常経路と、実行サイクルへ渡す対象条件を明記する必要がある。
- `F002` [major/`vp-arc-cross-document-consistency`; line=24]: 本書の P-02-03 は note 以外を起動対象として epic 自身への対応要求を除外していないが、docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md の「2. 適用範囲」は epic 自身を exec run —register・夜間 queue の対象にせず、具体作業を子 todo で実施すると定めている。epic の非実行経路を明示して両文書の対象境界を一致させる必要がある。
- `F003` [minor/`vp-arc-conciseness`; line=173]: E-02-04 は、終えた項目への状態変更、活動中の項目の再開、note の却下・延期・結論なしの終了など、stsd-register-entry の「5.1. 共通条件と審査・承認」「5.5. 現行制約との対応」にある条件を再掲している。条件の列挙を該当節への参照に置き換え、ここには停止範囲・拒否時の扱い・再開位置を残せば判断情報を失わず重複を減らせる。
- `F004` [minor/`vp-dev-implementation-readiness`; line=170]: P-02-01 は既存個票の更新も扱うが、E-02-01 は「指定した ID が登録簿に既にある」だけで書き込みを拒否する条件になっている。新規起票の重複 ID と、更新対象自身を特定する既存 ID を区別し、通常の更新を拒否しない適用条件を明記する必要がある。
- `F005` [minor/`vp-qe-done-criteria`; line=173]: DC-003 は状態の定義と遷移を STSD への参照に留めることを求めるが、E-02-04 は終端からの変更禁止、活動中からの再開禁止、note の終了条件などを本文で再規定している。遷移の許否条件は STSD の該当節へ参照を集約する必要がある。
- `F006` [major/`vp-qe-done-criteria`; line=176]: DC-004 が求める同期失敗について、E-02-07 の検出条件は hook・メッセージ検査・確定中断に限られ、通信・権限・同期時の競合・push 失敗を判定できない。未共有の記録やローカル commit を保持する扱いと、共有完了を確認して後続を再開する条件を追加する必要がある。
- `F007` [major/`vp-qe-verifiability`; line=176]: E-02-07 は同期失敗を扱うとしているが、列挙する検出条件は確定処理の失敗だけであり、「残った記録を確定・同期してから」という再開条件にも共有成功を確認する基準がない。確定済みで未共有の場合を含め、同期失敗の検出事実と共有先への反映を確認する pass / fail 条件を明記する必要がある。
- `F008` [minor/`vp-qe-omissions-consistency`; line=140]: 図の19番と143行の注記は活動中へ再開した項目を一律に P-02-03 へ渡すが、24行の必須性は note では P-02-03 を起動しないと定めている。19番を対応方針決定が必要な項目に限定し、note は記録更新へ戻る経路を示す必要がある。
- `F009` [major/`vp-ops-operability`; line=176]: 共有時の例外が commit 前後の失敗に偏り、通信・権限・競合・push 失敗でローカル commit が残った場合の復旧を扱っていない。docs/ja/specdojo/guides/register-operation-guide.md の「専用ブランチへの同期」に対応する形で、記録を保持して再起票を避け、未共有分を同期した後に後続へ戻る経路を示す必要がある。

## 5. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | BA | vp-ba-requirements-completeness | 全体概要の P-02 の起点イベント・業務目的が「プロセス領域」章で矛盾なく詳細化され、登録項目の起票から epic と track の引き渡しまでがプロセス単位で確認できること |
| DC-002 | ARC | vp-arc-cross-document-consistency | 登録簿と Schedule（track）への読み書きがプロセス単位で識別でき、名称が全体概要の「データストア」と一致し、実行サイクルへの対応要求がグループ外委譲として示されていること |
| DC-003 | ARC | vp-arc-document-structure | 登録項目の状態の定義と遷移を本書で再定義せず、STSD への参照に留めていること |
| DC-004 | QE | vp-qe-verifiability | ID の競合、必須項目の不足、同期の失敗など、後続の対応を変える主要例外の検出条件と再開条件が判定できること |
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
