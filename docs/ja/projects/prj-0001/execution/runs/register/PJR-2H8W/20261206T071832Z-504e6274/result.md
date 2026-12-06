---
specdojo:
  id: prj-0001:xer-pjr-2h8w-20261206t071832z-504e6274
  type: exec-result
  task_id: PJR-2H8W
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2H8W/20261206T071832Z-504e6274/plan.md
  started_at: "2026-12-06T07:18:41.278Z"
  completed_at: "2026-12-06T08:13:51.116Z"
  agent: carbon-executor
---

# Edit Result

## 1. 実施内容

- project の repos に SpecDojo 本体を宣言すると、型と plan の資源を「利用リポジトリ → 本体の作業版 → npm 同梱」の順に解決するようにした。exec plan・register・schedule・review は作業版を `&lt;repo&gt;:&lt;path&gt;` で扱い、grade は作業版を評価対象・参考資料にする。npm 同梱の型を対象にする保守の plan・起票・commit は止める。kata のコマンドに `--project` を足した。統合テストを足し、claude と agy の権限を確かめて個票に書いた（設定は変えない）。構成ガイドとコマンドリファレンスを直した。CHANGELOG に書く事項は個票に書いた。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+4 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+9 / -6 行
- `src/docs/doc-index.ts`: 変更、+65 / -29 行
- `src/exec/plans-condense-findings.ts`: 変更、+14 / -3 行
- `src/exec/plans-core.ts`: 変更、+46 / -19 行
- `src/exec/plans-generation.ts`: 変更、+43 / -7 行
- `src/exec/plans-kata-findings.ts`: 変更、+17 / -2 行
- `src/exec/register.ts`: 変更、+38 / -9 行
- `src/exec/review-kata.ts`: 変更、+6 / -4 行
- `src/exec/run/schedule-prepare.ts`: 変更、+3 / -3 行
- `src/exec/worktree-ops-commit.ts`: 変更、+31 / -5 行
- `src/grade/plan.ts`: 変更、+22 / -5 行
- `src/grade/target-discovery.ts`: 変更、+22 / -4 行
- `src/grade/targets.ts`: 変更、+53 / -16 行
- `src/kata/authoring.ts`: 変更、+37 / -8 行
- `src/kata/command.ts`: 変更、+84 / -22 行
- `src/kata/kata.ts`: 変更、+121 / -49 行
- `src/register/approach.ts`: 変更、+40 / -7 行
- `src/register/deliverable-target.ts`: 変更、+25 / -12 行
- `src/schedule/approach.ts`: 変更、+37 / -12 行
- `src/shared/plan-templates.ts`: 変更、+12 / -8 行
- `src/shared/template-resolution.ts`: 変更、+183 / -23 行
- `tests/src/kata/working-kata.integration.test.ts`: 追加、+373 / -0 行

## 3. 申し送り

- 個票の作業内容 8（`npm test` の全件）は、親 runner の `test:unit`・`test:integration` の結果で確かめる。executor は関係する範囲の単体テスト 4,070 件と統合テスト 78 件、新しいテスト 8 件だけを流した。
- 権限の確認: claude と agy はタスクのプロダクト worktree にしか書き込めない。commit は `targets` に限られ、保護設定の変更は検出されて止まる。保護設定の変更は提案しない。
- CHANGELOG に書く事項は個票の「CHANGELOG に書く事項」の節にある（Added: 本体の作業版の解決と `kata` の `--project`。Changed: npm 同梱の型の保守を止める。Fixed: grade の plan で宣言したリポジトリの文書を埋め込めなかった問題）。Fixed の項目を確かめるテストは無い。
- 型の名前だけから sample を探す grade の `--kata` の最後の候補（rulebook が sample を宣言しない場合）は、利用リポジトリだけを探す。
- 定期の job（`job-grade-kata.yaml` など）の対象の絞り込みと cwd は PEZN の案 D で扱う。
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-06T08:01:12.669Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
