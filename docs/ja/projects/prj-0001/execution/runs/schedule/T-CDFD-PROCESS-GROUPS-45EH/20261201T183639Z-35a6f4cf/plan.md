---
specdojo:
  id: prj-0001:xrp-t-cdfd-process-groups-45eh-20261201t183639z-35a6f4cf
  type: exec-plan
  rulebook: none
  task_id: T-CDFD-PROCESS-GROUPS-45EH
  name: "完成版レビュー（実装照合）"
  mode: review
  status: ready
  project_id: prj-0001
  owner: BA
  approach: retrofit
  targets:
    - cdfd-schedule
---

# Review Plan: T-CDFD-PROCESS-GROUPS-45EH

## 1. このフェーズで行うこと

完成版を変更せず、evidence_refs が示す現在動作、意図された仕様、done_criteria を照合する。実装との一致・乖離・未確認範囲を判定し、根拠と修正対象候補を review result に記録する。

## 2. 対象成果物

- `name`: 概念データフロー図（schedule 系）
- `depends_on`:
  - [[cdfd-overview]]
- `overview`: 成果物カタログ定義、スケジュール計画展開、進捗可視化報告、派生生成閲覧提供からなる schedule 系グループ（P-03〜P-04・P-09〜P-10）の領域内プロセス、起点イベント、例外・復旧、データストアの読み書きを定義する
- `path`: `docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md`
- `rulebook`: `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-CDFD-PROCESS-GROUPS-45EH/20261201T183639Z-35a6f4cf/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. 実装エビデンス

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の確認入力である。実行記録にある対応記録の突き合わせに使い、実装は変更しない。

- `src/catalog/catalog.ts`（implementation）: catalog コマンド入口から到達する成果物カタログの判定計画・生成・検証
- `src/schedule/build.ts`（implementation）: 成果物カタログとスケジュール戦略からの track のタスク・依存・マイルストーンの生成
- `src/dashboard/dashboard.ts`（implementation）: 進捗ダッシュボード・クリティカルパス・ガントチャートの生成
- `src/commands/build.ts`（implementation）: 派生ビュー・索引の一括生成

## 4. 評価結果

review は成果物を再評価しない。次の評価結果を事実として受け取り、共通規約の `review の判断手順` に従ってタスクの完了可否を判断する。

- 評価対象: `docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md`
- grade の対象種別（`--target`）: `deliverable`
- 評価結果サイドカー: `docs/ja/projects/prj-0001/execution/grade/results/cdfd-schedule.yaml`（`_MISSING_` は評価対象が未作成、または評価対象の `id` を解決できないことを示す。この場合は評価結果が最新でないものとして扱う）

runner が review の前に確認した評価結果を次に示す。これは grade が確定済みの事実であり、review で観点を評価し直したり、同じ finding を改めて指摘したりしない。

- runner の grade 実行: 実行した（run id: `review-prj-0001-T-CDFD-PROCESS-GROUPS-45EH-6f9e7a5fb8-20261201T183312Z`）
- 鮮度: 最新（評価対象の `content_hash` が評価結果の `content_hash` と一致する）
- `verdict`: `needs-work`
- `score`: 83
- `graded_at`: 2026-12-01T18:36:39.840Z（`graded_by`: sol-review-executor）
- finding 件数: blocker 0 / major 7 / minor 0 / note 1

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
| `vp-qe-omissions-consistency` | 2 | 50 |
| `vp-qe-verifiability` | 2 | 50 |
| `vp-ux-language-consistency` | 4 | 100 |
| `vp-ux-readability` | 4 | 100 |
| `vp-ux-user-flow` | 4 | 100 |

finding:

- `F001` [major/`vp-ba-requirements-completeness`; line=364]: 生成要求は必ず P-09 の集約・報告を経て P-10-02 へ進む説明になっており、P-10-01 が選んだ段だけを生成する場合や全段が更新不要の場合の正常完了を確認できない。選択対象に応じた起動・非起動と、選択された出力だけで完了を判定する条件を示す必要がある。
- `F002` [major/`vp-arc-cross-document-consistency`; line=410]: E-04-01 は Kata grade が不合格なら進め方を未決として展開を止めるが、src/schedule/approach.ts の resolveRecommendedApproach は author-deliverable で必要な grade が揃っていれば不合格の組合せでも recipe-guided または freeform を導出する。未評価と評価済みの利用不可を区別し、intent ごとの停止・継続条件について本文と実装の不一致を解消する必要がある。
- `F003` [note/`vp-arc-conciseness`; line=1]: 大きさの指標: 本文が宣言された sample（specdojo:cdfd-sample）の 1.67 倍（14,795 字、sample は 8,858 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。
- `F004` [major/`vp-dev-implementation-readiness`; line=345]: P-10-01 の選択結果は P-09-01 にしか渡らず、P-10-02 は P-09-02 の生成済み報告を入力としているため、閲覧ページや索引だけを生成する要求を実装する経路が決まらない。選択結果を各対象プロセスへ渡す関係と、選択されない前段を実行せず進める条件を定義する必要がある。
- `F005` [major/`vp-qe-done-criteria`; line=417]: DC-003 が求める後続の起動を変える主要例外について、E-10-02 は入力変更と前回記録の欠落・読取不能しか扱わず、入力が同じでも生成済み出力が欠落した場合を判定できない。出力欠落時の再生成対象と継続条件を追加する必要がある。
- `F006` [major/`vp-qe-verifiability`; line=417]: 「入力が変わっていない段だけを省く」では、入力と成功記録が変わらず出力ファイルだけが失われた場合も省略可能になる。src/commands/build-freshness.ts の planFreshSteps が再生成する「記録済み出力なし」「出力欠落」「依存する前段の再生成」を含め、省略可否を pass / fail で判定できる条件にする必要がある。
- `F007` [major/`vp-qe-omissions-consistency`; line=364]: 本文37行は生成要求で集約の段が選ばれた場合に P-09-01 を起動するとする一方、5.3節の図と注記はすべての生成要求を P-09-01・P-09-02 に通している。選択条件と図の経路を一致させ、集約・報告を選ばない生成要求の扱いを明示する必要がある。
- `F008` [major/`vp-ops-operability`; line=417]: 入力が変わらず生成物だけが削除された場合の扱いがなく、E-10-02 の省略条件に従うと閲覧ページや索引が欠けたままになる。出力の存在確認、欠落した段の再生成、依存する後続段の再判定と復旧完了条件を示す必要がある。

## 5. 完了条件

成果物カタログの `done_criteria` を、このタスクの完了条件として照合する。観点ごとに成果物を評価し直すための表ではない。

<!-- markdownlint-disable MD055 MD056 -->

<!-- prettier-ignore-start -->
| ID | ロール | `viewpoint_id` | 完了条件 |
| --- | --- | --- | --- |
| DC-001 | BA | vp-ba-requirements-completeness | 全体概要の P-03〜P-04・P-09〜P-10 の起点イベント・業務目的が「プロセス領域」章で領域ごとに矛盾なく詳細化されていること |
| DC-002 | ARC | vp-arc-cross-document-consistency | 成果物カタログ、スケジュール戦略、Schedule（track）、実行計画、進捗報告、派生ビュー・索引への読み書きがプロセス単位で識別でき、名称が全体概要の「データストア」と一致していること |
| DC-003 | QE | vp-qe-verifiability | カタログ検証の失敗、依存の循環、strategy と Kata grade の不整合、古い生成物など、後続の起動を変える主要例外の検出条件と再開条件が判定できること |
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
