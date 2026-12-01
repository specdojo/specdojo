---
specdojo:
  id: prj-0001:xer-pjr-rczk-20261201t150905z-c9779201
  type: exec-result
  task_id: PJR-RCZK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RCZK/20261201T150905Z-c9779201/plan.md
  started_at: "2026-12-01T15:09:11.803Z"
  completed_at: "2026-12-01T15:16:41.372Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- index history コマンド・統合テスト・リファレンス/ガイド更新・個票対応結果を完了。サイト表示は組み込まない判断。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-editing-guide.md`: 変更、+4 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+9 / -6 行
- `src/docs/index-command.ts`: 変更、+36 / -0 行
- `src/docs/doc-history.ts`: 追加、+128 / -0 行
- `tests/src/docs/doc-history.integration.test.ts`: 追加、+96 / -0 行

## 3. 申し送り

- 判断: 文書サイトの最終更新・履歴表示は組み込まない。理由はビルドごとの git 呼び出しの負荷と、浅い clone の CI で履歴が欠けること。要望が出たら index history --json を使った生成を別項目で検討する。
- 判断: 記帳の commit は subject の規則（start/review/close/reopen/block/unblock/cancel/note/smoke/publish/merge、chore(register)、exec(register):）で判定する。規則が変われば src/docs/doc-history.ts の正規表現を直す。
- CHANGELOG に書く事項: 区分 Added。index history &lt;doc-id&gt; を追加。文書の変更の履歴を、名前の変更をたどり、登録簿の記帳の commit を除いて出す。
- 保護された設定の変更は不要だった。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
