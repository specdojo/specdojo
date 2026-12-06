---
specdojo:
  id: prj-0001:xer-pjr-0e58-20261206t141022z-19483df1
  type: exec-result
  task_id: PJR-0E58
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0E58/20261206T141022Z-19483df1/plan.md
  started_at: "2026-12-06T14:10:36.700Z"
  completed_at: "2026-12-06T14:21:13.459Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-0E58 の 3 回目を実装した。evidence だけの組は `missing`（`plan-and-result`）に出して古い置き場に残す。入口に `item-named-runs` 段を足し、項目 ID をそのまま名前にした run を `&lt;UTC&gt;-&lt;識別子&gt;` へ移して参照を書き換え、stage する。昔の名前のパスは読むときに移した先へ読み替える。お知らせの条件・ガイド・CLI リファレンス・個票を更新し、関係するテストは通った。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+25 / -15 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+3 / -3 行
- `src/exec/shorten-run-dirs.ts`: 変更、+4 / -1 行
- `src/migrations/migrate-records.ts`: 変更、+33 / -5 行
- `src/migrations/migrate-run-records.ts`: 変更、+21 / -1 行
- `src/shared/run-records.ts`: 変更、+36 / -1 行
- `templates/notices/records-migration-0-15.yaml`: 変更、+6 / -2 行
- `tests/src/migrations/migrate-records.integration.test.ts`: 変更、+76 / -0 行
- `tests/src/migrations/migrate-run-records.integration.test.ts`: 変更、+10 / -1 行
- `src/migrations/migrate-item-named-runs.ts`: 追加、+153 / -0 行

## 3. 申し送り

- prj-0001 の 256 件の項目 ID をそのまま名前にした run（`runs/schedule/&lt;タスク ID&gt;/&lt;タスク ID&gt;/`）を入口 `migrate-records.js` で移し、移すものが無いことを確かめるのは、統合の後にオーケストレーターが行う（個票の作業内容 6・11 行目は open）。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。
- `_ASSUMPTION_:` `item-named-runs` 段は `register` と `schedule` だけを対象にし、Job の run は `run-dirs` 段に任せた。`&lt;項目 ID&gt;-review` など接尾辞の付いた名前は prj-0001 に無いため対象外。段だけを流す道具は作らず、入口だけで流す。
- CHANGELOG に書く事項（3 回目）は個票の対応結果に追記した: `migrate-run-records.js` が evidence だけの組を `missing`（`plan-and-result`）に出して残す変更と、入口の `item-named-runs` 段の追加。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
