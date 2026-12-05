---
specdojo:
  id: prj-0001:pjr-b3bv-routine-run-schema-mismatch
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T00:21:49Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T01:10:25Z"
  conclusion: routine-run.schema.yaml に任意項目 skip_reason（busy・precondition）と retry_pending（boolean）を足し、実装の記録の形は変えなかった。実行履歴の組み立てを buildRoutineRunHistoryEntry に切り出し、型と schema の項目・値の集合の照合と、実装が書く各結果の行の schema 検証を単体テストに足した。bdd-routine-definition の _UNDECIDED_ を外した
  derived_from:
    - PJR-1EZX
---

# PJR-B3BV routine の実行履歴の記録が routine-run.schema.yaml に合わない（skip_reason・retry_pending）

## 1. 課題内容

実装は routine の実行履歴（routine-runs.jsonl）に skip_reason と retry_pending を書くが、routine-run.schema.yaml はこの 2 項目を持たず additionalProperties が false のため、記録を schema で検証すると落ちる

## 2. 入力

- 利用者の判断（2026-12-05）: routine の実行履歴の食い違いを issue として起票して流す。担当は DEV、期限は 12/17
- PJR-1EZX で業務データ辞書 bdd-routine-definition を作ったときに、実装と schema の食い違いとして `_UNDECIDED_` に残した
- オーケストレーターの確認（2026-12-05）: src/routine/definition.ts の実行履歴の型は reason・`skip_reason`・`retry_pending`（任意）を持つ。docs/specdojo/schemas/v1/routine-run.schema.yaml は additionalProperties: false で、`skip_reason`・`retry_pending` を持たない。手元の routine-runs.jsonl には `skip_reason` か `retry_pending` を持つ行が 7 行あった。src・tools・tests から routine-run.schema.yaml で記録を検証している箇所は見つからなかった

## 3. 影響範囲

| 観点         | 影響                                                                                                                                                                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `docs/specdojo/schemas/v1/routine-run.schema.yaml`、業務データ辞書 `bdd-routine-definition`、単体テスト `tests/src/routine/routine.test.ts`、および履歴組み立てヘルパ `src/routine/routine.ts`。既存の `routine-runs.jsonl` の記録形式は変えない。 |
| スケジュール | 既存仕様（実装・運用ガイド）への schema 追従とテスト追加のため、他タスクへの遅延影響なし。                                                                                                                                                         |
| コスト       | 小規模（schema・辞書・単体テストの更新のみ）。                                                                                                                                                                                                     |
| 品質         | `routine-runs.jsonl` の実記録が schema 検証に通るようになり、型と schema の乖離を単体テストで自動検出できる。                                                                                                                                      |
| 関係者       | DEV（schema・テスト保守）、BA（`bdd-routine-definition` の未決解消）、OPS（`routine-runs.jsonl` の参照・検証）。                                                                                                                                   |

## 4. 対応方針

schema を実装に合わせて直し、型と schema を照らすテストで再発を防ぐ。

完了条件:

- 実装が routine の実行履歴に書く項目（`src/routine/definition.ts` の型と、書き込む処理）と、`routine-run.schema.yaml` の項目を突き合わせ、食い違いを個票の対応結果に表で書く。`reason` も含め、schema に無い項目・型・値の範囲（`skip_reason` の値など）を漏れなく挙げる。
- schema を実装に合わせて直す（`skip_reason`・`retry_pending` などを足し、値の範囲を実装の型に合わせる）。実装の側を変える必要があると判断した場合は、理由を書いて、記録の形の互換（PJR-T2X5）を壊さない形にする。
- 単体テストで、実装が書く実行履歴の行（skip・busy の流し直しを含む）が、直した schema の検証に通ることを確かめる。今後また食い違わないよう、型と schema を照らすテストにする。
- `bdd-routine-definition` の `_UNDECIDED_`（実行履歴の skip_reason・retry_pending）を、直した結果に合わせて解き、印を外す。辞書の `status` は変えない。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

### 実装と schema の突き合わせ

`src/routine/definition.ts` の `RoutineRunHistoryEntry` 型・`src/routine/routine.ts` の書き出し処理と、修正前の `docs/specdojo/schemas/v1/routine-run.schema.yaml`（`additionalProperties: false`）を全項目で突き合わせた結果は次のとおり。

| 項目            | 必須/任意 | 実装の型（`src/routine/definition.ts`）            | 書き出し処理（`src/routine/routine.ts`）                                     | 修正前の schema                                                            | 食い違い・対応                                              |
| --------------- | --------- | -------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `version`       | 必須      | `1`                                                | 固定値 `1`                                                                   | `const: 1`                                                                 | 一致                                                        |
| `routine_id`    | 必須      | `string`                                           | `entry.doc.id`（`^rtn-[a-z0-9][a-z0-9-]*$`）                                 | `type: string`, `pattern: "^rtn-[a-z0-9][a-z0-9-]*$"`                      | 一致                                                        |
| `scheduled_for` | 必須      | `string`                                           | `scheduledAt.toISOString()`                                                  | `type: string`, `format: date-time`                                        | 一致                                                        |
| `started_at`    | 必須      | `string`                                           | `nowUtcIsoSeconds()`                                                         | `type: string`, `format: date-time`                                        | 一致                                                        |
| `completed_at`  | 必須      | `string`                                           | `nowUtcIsoSeconds()`                                                         | `type: string`, `format: date-time`                                        | 一致                                                        |
| `result`        | 必須      | `"success" \| "partial" \| "failure" \| "skipped"` | `RoutineExecutionResult`                                                     | `enum: [success, partial, failure, skipped]`                               | 一致                                                        |
| `job_run_ids`   | 必須      | `string[]`                                         | `[...new Set(jobRunIds)]`（`JBR-*`）                                         | `type: array`, `uniqueItems: true`, `items.pattern: "^JBR-[A-Za-z0-9-]+$"` | 一致                                                        |
| `reason`        | 任意      | `string`                                           | `settlement.entry.last_reason` が非空のときのみ出力                          | `type: string`, `minLength: 1`                                             | 一致（空文字は出力されないため `minLength: 1` と整合）      |
| `skip_reason`   | 任意      | `RoutineSkipReason`（`"busy" \| "precondition"`）  | `result === "skipped"` のとき `settleRoutineSkip` が返す `skipReason` を出力 | 未定義（`additionalProperties: false` で失敗）                             | 食い違いあり。schema に `enum: [busy, precondition]` を追加 |
| `retry_pending` | 任意      | `boolean`                                          | busy skip の流し直し待ちのときのみ `true` を出力（上限超過・それ以外は省略） | 未定義（`additionalProperties: false` で失敗）                             | 食い違いあり。schema に `type: boolean` を追加              |

### 解決内容

- `docs/specdojo/schemas/v1/routine-run.schema.yaml` に任意項目 `skip_reason`（`enum: [busy, precondition]`）と `retry_pending`（`type: boolean`）を追加した。実装側の記録形式は変更せず、既存の `routine-runs.jsonl` との互換を維持した。
- `src/routine/routine.ts` の実行履歴オブジェクト組み立て処理を純粋関数 `buildRoutineRunHistoryEntry` として切り出し（出力形式・挙動の変更なし）、単体テストから直接呼び出せるようにした。
- `tests/src/routine/routine.test.ts` に以下を追加した。
  - `RoutineRunHistoryEntry` の全キー・必須キー、`RoutineExecutionResult`・`RoutineSkipReason` の値集合と `routine-run.schema.yaml` の定義が一致することを照合するテスト（型に項目や値が増えた場合は型チェックまたは単体テストで検知）。
  - `recordRoutineStart` → `recordRoutineCompletion` → `settleRoutineSkip` → `buildRoutineRunHistoryEntry` → `appendRoutineRunHistory` を通して書き出した JSONL 行（`success`・`partial`・`failure`・`skipped`（`precondition`）・`skipped`（`busy` 流し直し待ち）・`skipped`（`busy` 上限到達））が、Ajv 2020-12 + `ajv-formats` で `routine-run.schema.yaml` の検証に通ることを確認するテスト。
  - 不正な `skip_reason`・非 boolean の `retry_pending`・空の `reason`・未知の項目が schema 検証で落ちることを確認するテスト。
- [[bdd-routine-definition|業務データ辞書（定期処理定義・実行状態）]] の `routine_run_history` から `_UNDECIDED_` を取り除き、`fields` に `skip_reason`（`busy` / `precondition`）と `retry_pending` を追加した（`status: draft` は変更していない）。

### 確認結果と再発防止策

- 型と schema の照合テストと、実装が書く JSONL 行の schema 検証テストにより、今後 `RoutineRunHistoryEntry` や `RoutineSkipReason` と `routine-run.schema.yaml` が食い違った際に CI / 親の検証（`typecheck`・`test:unit`）で即座に検知できる。
- なお、本 executor サンドボックス環境ではシェル実行基盤が接続リセット（`connecting to sandbox server: recvmsg: connection reset by peer`）で起動しなかったため、サンドボックス内でのコマンド実行（`prettier`・`validate:schema:file`・`validate:catalog`・`validate:history-links`）は実施できていない。親 runner の検証（`typecheck`・`lint:ts`・`test:unit`・`validate:schema`・`lint:md`・`lint:fm` 等）での通過確認を前提とし、未実行の補助検証は申し送り（`handoff`）へ記載した。

### CHANGELOG に書く事項

- 区分: `不具合修正`
- 文案: `routine` の実行履歴スキーマ（`docs/specdojo/schemas/v1/routine-run.schema.yaml`）に、実装が書き出す任意項目 `skip_reason`（`busy`・`precondition`）と `retry_pending` を追加し、型とスキーマの整合を単体テストで検証するようにしました（PJR-B3BV）。

## 6. 関連ドキュメント

- [[bdd-routine-definition|業務データ辞書（定期処理定義・実行状態）]]
- [[stsd-routine-run|ステータス定義（定期処理の実行結果）]]
- [[specdojo:routine-operation-guide|routine運用ガイド]]
- `docs/specdojo/schemas/v1/routine-run.schema.yaml`
- `src/routine/definition.ts`
- `src/routine/routine.ts`
- `tests/src/routine/routine.test.ts`
