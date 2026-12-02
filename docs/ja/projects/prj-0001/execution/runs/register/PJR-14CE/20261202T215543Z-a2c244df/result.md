---
specdojo:
  id: prj-0001:xer-pjr-14ce-20261202t215543z-a2c244df
  type: exec-result
  task_id: PJR-14CE
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-14CE/20261202T215543Z-a2c244df/plan.md
  started_at: "2026-12-02T21:55:49.088Z"
  completed_at: "2026-12-02T22:16:47.650Z"
  agent: sol-executor
  block_reason: "integrate failed: git merge failed: fatal: You have not concluded your merge (MERGE_HEAD exists)."
---

# Edit Result

## 1. 実施内容

- waiting 時の記録保存と再開処理を確認し、統合テストに不足していたロック除外設定、commit tree の検査、失敗理由の出力を追加した。整形と本体 build は合格。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+2 / -0 行
- `src/exec/run/register-state.ts`: 変更、+3 / -3 行
- `src/exec/run/register-worktree.ts`: 変更、+17 / -2 行
- `tests/src/exec/register-force-restart.integration.test.ts`: 変更、+6 / -1 行
- `tests/src/exec/register-wait-records.integration.test.ts`: 追加、+178 / -0 行

## 3. 申し送り

- 前回の2件は、wait commit と worktree の plan・result・state・evidence の一致確認後、作業ツリーの記録検査で失敗していた。fixture に .gitignore がなく、waiting 時に残る変更範囲の予約が lock-not-ignored になると判断した。通常の config init と同じ exec/.locks/ の除外を当該テストへ追加した。補助再現は sandbox の spawnSync git EPERM で実行できず、この判断は失敗箇所と実装の照合に基づく。
- waiting 時は保存済み state・evidence を共通の記帳対象へ含める方式を維持した。evidence のパス解決は既存の runEvidencePath を使用する。検査条件は緩和せず、統合後の evidence 欠落について終了コードと missing 理由を検査する。CI 相当の作業ツリー検査、commit tree 検査、実際の push 検査入口を確認するテストを用意した。
- 指示に従って個票・result・登録簿の状態・保護された設定は編集していない。親 runner は指定済みの検証、特に register-wait-records.integration.test.ts の2件と force-restart の回帰確認を含む test-integration の合格を確認すること。CI・hook 設定の変更案はない。
- CHANGELOG に書く事項: 区分 Fixed。文案: register の worktree 実行が親検証や統合で waiting になった際、保存済み evidence も wait commit に含め、ほかの変更の push が実行記録の欠落検査で止まる問題を修正。既存の不完全な旧 run の移行は行わず、再開または既存の --force-restart による整理を使用する。
- 適用外の検証: `npm run validate:schema:file`（executor が変更した YAML ファイルはない。）
- 適用外の検証: `npm run validate:history-links`（個票および既存 plan・result を編集していない。）
- 適用外の検証: `npm run validate:catalog`（executor の成果物変更は docs/ja/projects/ 配下に及ばない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
