---
specdojo:
  id: prj-0001:xer-pjr-31bq-20261129t073205z-daaca627
  type: exec-result
  task_id: PJR-31BQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-31BQ/pjr-31bq-20261129T073205Z-daaca627/plan.md
  started_at: "2026-11-29T07:32:16.695Z"
  completed_at: "2026-11-29T07:35:15.330Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- waza-guide・docs-structure-guide・directory-layout-reference の runs/ 関連記述を WG-1・WG-2・X-2・S1〜S5 に沿って修正し、個票の対応結果を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+8 / -8 行
- `docs/ja/specdojo/guides/waza-guide.md`: 変更、+4 / -4 行
- `docs/ja/specdojo/references/directory-layout-reference.md`: 変更、+9 / -3 行

## 3. 申し送り

- 配置の正本は runs/ と判断し、リファレンス側の exec/plans・exec/results を削除した（plan-result-lifecycle-guide と src/exec/validate-records.ts が旧配置扱いのため）。
- CHANGELOG に書く事項: なし（文書の記述修正のみ）。
- 個票の「3. 完了条件」の一部に文字化けがあり、「直す」の前後の語句が欠けている。読み取れた範囲で作業した。個票のこの節は直していない。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
