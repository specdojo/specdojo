---
specdojo:
  id: prj-0001:xer-pjr-b3bv-20261205t004651z-2ade3364
  type: exec-result
  task_id: PJR-B3BV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B3BV/20261205T004651Z-2ade3364/plan.md
  started_at: "2026-12-05T00:47:06.056Z"
  completed_at: "2026-12-05T00:56:02.611Z"
  agent: neon-executor
---

# Edit Result

## 1. 実施内容

- `routine-run.schema.yaml` に `skip_reason`・`retry_pending` を追加し、型と schema の照合および書き出し JSONL 検証の単体テスト、`bdd-routine-definition` の `_UNDECIDED_` 解消、個票の対応結果と CHANGELOG 文案の記入を完了した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml`: 変更、+11 / -1 行
- `docs/specdojo/schemas/v1/routine-run.schema.yaml`: 変更、+4 / -0 行
- `src/routine/routine.ts`: 変更、+32 / -12 行
- `tests/src/routine/routine.test.ts`: 変更、+216 / -0 行

## 3. 申し送り

- CHANGELOG に書く事項（`CHANGELOG.md` は未編集）: 区分 `不具合修正` / 文案: `routine` の実行履歴スキーマ（`docs/specdojo/schemas/v1/routine-run.schema.yaml`）に、実装が書き出す任意項目 `skip_reason`（`busy`・`precondition`）と `retry_pending` を追加し、型とスキーマの整合を単体テストで検証するようにしました（PJR-B3BV）。
- executor サンドボックスのコマンド実行基盤が `connecting to sandbox server: read unix @-&gt;@: recvmsg: connection reset by peer` で失敗したため、サンドボックス内の補助検査（`prettier`・`validate:history-links`・`catalog validate`）は未実行。親 runner 検証と統合前フックでの通過を確認してください。
- 人の確認が必要: `npx prettier --write docs/specdojo/schemas/v1/routine-run.schema.yaml docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml docs/ja/projects/prj-0001/controls/project-register/pjr-b3bv-routine-run-schema-mismatch.md src/routine/routine.ts tests/src/routine/routine.test.ts`（executor サンドボックスのシェル実行基盤が接続リセット（recvmsg: connection reset by peer）で起動不可のため未実行。ホストまたは pre-commit hook で整形を確認する必要がある。）
- 人の確認が必要: `npm run validate:history-links`（executor サンドボックスのシェル実行基盤が接続リセット（recvmsg: connection reset by peer）で起動不可のため未実行。ホスト側で確認する必要がある。）
- 人の確認が必要: `node --import tsx src/specdojo.ts catalog validate`（executor サンドボックスのシェル実行基盤が接続リセット（recvmsg: connection reset by peer）で起動不可のため未実行。ホスト側で確認する必要がある。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
