---
specdojo:
  id: prj-0001:xer-pjr-3pxm-20261202t144114z-3466ddfd
  type: exec-result
  task_id: PJR-3PXM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3PXM/20261202T144114Z-3466ddfd/plan.md
  started_at: "2026-12-02T14:42:07.793Z"
  completed_at: "2026-12-02T14:54:41.626Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 再作成前に不完全な旧 run 記録を専用 commit で外し、破棄する evidence・ログを警告する処理を実装しました。回帰テスト、運用ガイド、個票も更新しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+2 / -0 行
- `src/exec/run/register-worktree.ts`: 変更、+9 / -0 行
- `src/exec/run/register-restart.ts`: 追加、+98 / -0 行
- `tests/src/exec/register-force-restart.integration.test.ts`: 追加、+148 / -0 行

## 3. 申し送り

- 同じ項目の不完全な過去 run を現在のツリーから自動削除する方式です。以前の版は Git 履歴に残し、完全な過去 run は保持します。個票に判断理由と CHANGELOG 文案を記載済みです。
- 追加した統合テスト、型検査、lint、単体テストは指示どおり親 runner に委ねています。result は編集していません。
- 適用外の検証: `npm run validate:schema:file`（executor の変更は TypeScript と Markdown のみで、変更した YAML ファイルがないため。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
