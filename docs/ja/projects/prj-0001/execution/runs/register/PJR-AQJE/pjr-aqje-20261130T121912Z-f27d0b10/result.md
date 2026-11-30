---
specdojo:
  id: prj-0001:xer-pjr-aqje-20261130t121912z-f27d0b10
  type: exec-result
  task_id: PJR-AQJE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AQJE/pjr-aqje-20261130T121912Z-f27d0b10/plan.md
  started_at: "2026-11-30T12:19:24.394Z"
  completed_at: "2026-11-30T12:22:24.259Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 入門ガイドの用語の表で epic を後ろへ移し、例の対話を todo 1 件の形に直しました。epic と子の todo の例は 4.4「まとめて作るとき」へ移しました。個票の対応結果も更新しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/civic-tech-starter-guide.md`: 変更、+51 / -37 行

## 3. 申し送り

- 判断: epic は項目の ID の後ろ、`exec run` の前に置いた。復元の epic の例の対話は 4.3 から外し、4.4 の本文で触れるだけにした。epic の例の対話は 4.4 の 1 本だけにしてある。
- `npm run validate:history-links` は個票を変更したため runner の実行に任せた。文面は indie が再確認する。
- CHANGELOG に書く事項: なし。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
