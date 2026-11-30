---
specdojo:
  id: prj-0001:xer-pjr-4n4k-20261128t150556z-c6e45019
  type: exec-result
  task_id: PJR-4N4K
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4N4K/pjr-4n4k-20261128T150556Z-c6e45019/plan.md
  started_at: "2026-11-28T15:06:01.496Z"
  completed_at: "2026-11-28T15:13:51.883Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- `specdojo index stale-translations` を追加（既定は警告、`--strict` で失敗）。5 つの場合の統合テスト、コマンドリファレンスへの使い方、個票の対応結果を更新。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+14 / -5 行
- `src/docs/index-command.ts`: 変更、+16 / -0 行
- `src/docs/translation-staleness.ts`: 追加、+152 / -0 行
- `tests/src/docs/translation-staleness.integration.test.ts`: 追加、+114 / -0 行

## 3. 申し送り

- 段 2（翻訳を直す todo の自動起票）は未決で、この項目では作っていない。
- `docs/en/index.md` は `specdojo.translated_from` が未記入で、検査では `missing-translated-from` と出る。記入は別途確かめて対応する。
- `package.json` の変更は不要だった（`index` の副コマンドにしたため）。
- CHANGELOG に書く事項（区分 Added）は個票の対応結果に記載済み。`CHANGELOG.md` は変更していない。
- テストは実 Git を使うため `tests/src/docs/translation-staleness.integration.test.ts`（統合テスト）。親の `npm run test:integration` で実行される。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
