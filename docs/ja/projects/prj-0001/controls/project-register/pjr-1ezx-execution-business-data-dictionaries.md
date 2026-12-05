---
specdojo:
  id: prj-0001:pjr-1ezx-execution-business-data-dictionaries
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-04T23:52:01Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T00:07:04Z"
  conclusion: 業務データ辞書 7 件（bdd-exec-event・bdd-exec-state・bdd-exec-plan-result・bdd-exec-evidence・bdd-worktree-branch・bdd-routine-definition・bdd-job-run）を draft で作り、cdsd-execution の参照と stsd-routine-run の M-04 を辞書を参照する形に直した（M-04 は照合で食い違いがなく解消）。実装と schema の食い違い 3 点（plan・result の配置の説明、plan の paths、routine の実行履歴の skip_reason・retry_pending）は _UNDECIDED_ として残した
  derived_from:
    - PJR-NYHF
---

# PJR-1EZX 実行と定期実行の業務データ辞書 7 件を作る（cdsd-execution・stsd-routine-run の先行依存）

## 1. 概要

cdsd-execution が参照する業務データ辞書 7 件（bdd-exec-event・bdd-exec-state・bdd-exec-plan-result・bdd-exec-evidence・bdd-worktree-branch・bdd-routine-definition・bdd-job-run）を作り、stsd-routine-run の M-04 の先行依存を解く

## 2. 入力

- 利用者の判断（2026-12-05）: NYHF は案 B とし、辞書の作成が要るものを 1 件、判断の案が要るものを 1 件の todo にまとめる。担当は BA、期限は 12/17
- cdsd-execution（draft）は業務データ辞書 7 件の作成が残る。stsd-routine-run（draft）の M-04 は、未作成の bdd-routine-definition が先行依存であることが残る（M-01〜M-03 は PJR-5G05 で決定済み）
- 2026-12-05 時点で 7 件はどれも未作成。成果物カタログ dct-data-model-bdd.yaml に `local_id`・path（yaml）・rulebook（specdojo:bdd-rulebook）・`evidence_refs` が宣言済み

## 3. 完了条件

- 成果物カタログ `dct-data-model-bdd.yaml` の `bdd-exec-event`・`bdd-exec-state`・`bdd-exec-plan-result`・`bdd-exec-evidence`・`bdd-worktree-branch`・`bdd-routine-definition`・`bdd-job-run` の 7 件を、カタログの `path` と `rulebook`（`specdojo:bdd-rulebook`）に従って作る。frontmatter の `status` は `draft` とする。
- 各辞書のエンティティ・属性は、カタログの `evidence_refs` の実装（`src/`）と、正本の schema（`docs/specdojo/schemas/v1/`）の今の形から書き、根拠のファイルを辞書に書く。実装と schema が食い違う場合は合わせず、`_UNDECIDED_` として判断に要る点を書く。
- `cdsd-execution` と `stsd-routine-run` の、これらの辞書が未作成であることを述べた記述と M-04 を、作った辞書を参照する形に直す。M-04 は、辞書と本書を照合した結果で解けるものは解き、残るものは理由を書く。両文書の `status` は変えない。
- 作業を終える前に `npm run -s lint:md`・`npm run validate:schema` を通し、親の検証を通す。`target_format` が yaml の辞書は、schema があれば `npm run validate:schema:file` で確かめる。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業                                    | 担当   | 状態 | メモ                                                                                                                        |
| --- | --------------------------------------- | ------ | ---- | --------------------------------------------------------------------------------------------------------------------------- |
| 1   | 業務データ辞書 7 件を作成               | BA     | done | カタログの `path`・`rulebook` に従い `status: draft` で作成。実装と schema の食い違い 3 点は `_UNDECIDED_` として辞書に記載 |
| 2   | cdsd-execution の参照を辞書へ置き換え   | BA     | done | 参照対応の表を辞書へのリンクにし、未作成の課題を照合結果の申し送りに改めた。`based_on` に 7 件を反映。`status` は維持       |
| 3   | stsd-routine-run の M-04 を照合して解消 | BA     | done | 辞書と照合して食い違いがないことを確認し、`M-04` を解消にした。`based_on` に辞書を反映。`status` は維持                     |
| 4   | 整形と executor の検査                  | BA     | done | Prettier、辞書 7 件の `validate:schema:file`、catalog validate、履歴リンク検査に成功。詳細は検証結果を参照                  |
| 5   | 親 runner の検証                        | runner | open | `npm run lint:md`・`npm run validate:schema` を含む親の検証は executor の終了後に runner が実行する                         |

## 5. 対応結果

### 実施内容・成果物

- 業務データ辞書 7 件を `docs/ja/product/010-business-specs/020-data-model/` に作成した。schema がある記録は `schema_ref`、schema がなく TypeScript 型が正本の記録は `type_ref` で参照し、各エンティティの説明に根拠の実装と schema のファイルを書いた。状態の値の意味は各 STSD と同じ業務ラベルにそろえた。
  - [[bdd-exec-event|業務データ辞書（実行イベント）]]: 実行イベント（`src/exec/types.ts` の `ExecEventV1`）。
  - [[bdd-exec-state|業務データ辞書（実行状態・計画情報）]]: 実行状態（`CurrentState`）と日程計算結果（`CpmNode`）。生成済みの state・Ready・CPM・timeline の一式は `cdsd-sharing` で扱うと明記した。
  - [[bdd-exec-plan-result|業務データ辞書（実行計画・実行結果）]]: plan・result の Frontmatter（`exec-plan-frontmatter.schema.yaml`・`exec-result-frontmatter.schema.yaml`）。
  - [[bdd-exec-evidence|業務データ辞書（実施根拠記録）]]: evidence（`exec-evidence.schema.yaml`）と run の進行状態（`pipeline-state.schema.yaml`）。
  - [[bdd-worktree-branch|業務データ辞書（worktree・branch）]]: タスク作業ツリー（`ExecWorktree`）と運用ブランチ（Git のブランチを正本とするスタンドアロン定義）。
  - [[bdd-routine-definition|業務データ辞書（定期処理定義・実行状態）]]: 定期処理定義（`routine.schema.yaml`）、実行状態（`RoutineStateEntry`）、実行履歴（`routine-run.schema.yaml`）。
  - [[bdd-job-run|業務データ辞書（job run）]]: Job Definition（`job.schema.yaml`）、job run（`job-run.schema.yaml`）、Job の引き継ぎ状態（`JobStateFile`）。
- [[cdsd-execution|概念データストア定義（プロジェクト実行）]]: 「管理単位ごとの参照対応」の表を予定辞書のコード表記から辞書へのリンクに置き換え、「確認事項と変更影響」の未作成の課題を照合結果の申し送りに改めた。`based_on` に 7 件を加えた。`status` は draft のまま。
- [[stsd-routine-run|ステータス定義（定期処理の実行結果）]]: 第 3 章の未作成の記述を辞書への参照に直した。`M-04` は、対象の項目・用語・実行機会の選び方・結果の値と意味を辞書と照合し、食い違いがないため解消にした。`based_on` に辞書を加えた。`status` は draft のまま。
- 実装と schema が食い違う次の 3 点は合わせず、辞書に `_UNDECIDED_` として書いた。
  - plan・result の schema の説明は配置を `exec/plans/<task-id>-plan.md`・`exec/results/<task-id>-result.md` と書くが、実装（`src/shared/run-records.ts`）は `runs/<origin>/<item>/<run>/` に置く。
  - plan の schema と Job の plan 生成は Frontmatter の `paths` を持つが、型 `ExecPlanMeta` に `paths` がない。
  - routine の実行履歴は、実装が `skip_reason`・`retry_pending` を書くが、`routine-run.schema.yaml` はこの 2 項目を持たず追加の項目を許さない。

### 検証結果

- 変更・作成した YAML 7 ファイルと Markdown 2 ファイルを `npx prettier --write <対象ファイル>` で整形した。
- `npm run validate:schema:file -- --schema docs/specdojo/schemas/v1/bdd.schema.yaml --data <辞書>`: 7 件とも `valid`。
- `npm run validate:catalog`: エラー 0 件。`based_on` の依存閉包の照合を含む。既存の再エクスポートだけの `evidence_refs` と未作成文書の警告は残る。
- 辞書の `glossary_term_id`・`related_terms` は用語集（`gl-*.yaml`）の ID に存在することを確かめた。wikilink の参照先 ID も存在する。
- `npm run lint:md`・`npm run validate:schema` を含む親の検証は、重複実行せず runner に委ねる。

### 申し送り

- 上記の `_UNDECIDED_` 3 点は、schema の説明・schema・型のどれを直すかの判断が要る。辞書の確定前に、必要なら別の登録項目で扱う。
- 辞書は routine の実行履歴と運用ブランチも定義するが、`cdsd-execution` の 10 単位には含めていない。routine の実行履歴を独立した単位にするかは `cdsd-execution` の改訂時に決める。
- 辞書 7 件と改訂した 2 文書は draft のまま。オーケストレーターは grade で辞書の完了条件を評価する。

### CHANGELOG に書く事項

なし

## 6. 関連ドキュメント

- [[cdsd-execution|概念データストア定義（プロジェクト実行）]]
- [[stsd-routine-run|ステータス定義（定期処理の実行結果）]]
- [[stsd-task-execution|ステータス定義（タスク実行）]]
- [[stsd-job-run|ステータス定義（job run）]]
- [[bdd-exec-event|業務データ辞書（実行イベント）]]
- [[bdd-exec-state|業務データ辞書（実行状態・計画情報）]]
- [[bdd-exec-plan-result|業務データ辞書（実行計画・実行結果）]]
- [[bdd-exec-evidence|業務データ辞書（実施根拠記録）]]
- [[bdd-worktree-branch|業務データ辞書（worktree・branch）]]
- [[bdd-routine-definition|業務データ辞書（定期処理定義・実行状態）]]
- [[bdd-job-run|業務データ辞書（job run）]]
- [[prj-0001:dct-data-model-bdd|成果物カタログ（データモデル／業務データ辞書）]]
