---
specdojo:
  id: prj-0001:xer-pjr-qttk-20261205t045959z-7f567fff
  type: exec-result
  task_id: PJR-QTTK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QTTK/20261205T045959Z-7f567fff/plan.md
  started_at: "2026-12-05T05:00:32.067Z"
  completed_at: "2026-12-05T05:16:40.524Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `evidence_refs` に `symbol` を追加し、`catalog validate` で検査するようにした。grade の結果の `evidence_baseline`（grade の pass・`trace confirm` で更新）と `trace stale` を実装した。単体テスト・統合テストとコマンドリファレンス・dct rulebook・レビューガイドを更新し、個票の作業内容と対応結果（CHANGELOG に書く事項を含む）を記入した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/review-guide.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+42 / -0 行
- `docs/ja/specdojo/rulebooks/dct-rulebook.md`: 変更、+4 / -1 行
- `docs/specdojo/schemas/v1/dct.schema.yaml`: 変更、+9 / -0 行
- `docs/specdojo/schemas/v1/grade-result.schema.yaml`: 変更、+46 / -0 行
- `src/catalog/build.ts`: 変更、+30 / -3 行
- `src/grade/apply.ts`: 変更、+42 / -0 行
- `src/grade/run.ts`: 変更、+1 / -0 行
- `src/grade/targets.ts`: 変更、+12 / -0 行
- `src/shared/catalog-render.ts`: 変更、+2 / -0 行
- `src/shared/grade-result.ts`: 変更、+49 / -0 行
- `src/trace/command.ts`: 変更、+58 / -0 行
- `tests/src/catalog/build.test.ts`: 変更、+97 / -2 行
- `src/shared/evidence-baseline.ts`: 追加、+61 / -0 行
- `src/shared/evidence-hash.ts`: 追加、+222 / -0 行
- `src/trace/stale.ts`: 追加、+315 / -0 行
- `tests/src/shared/evidence-hash.test.ts`: 追加、+140 / -0 行
- `tests/src/trace/stale.integration.test.ts`: 追加、+205 / -0 行
- `tests/src/trace/stale.test.ts`: 追加、+223 / -0 行

## 3. 申し送り

- 個票の作業内容 No.7（`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` と親の検証）は、executor が sandbox で流さない規約のため `open` のまま残した。親の runner の結果で確かめる。
- TypeScript 以外のファイルに `symbol` を書いた場合は `catalog validate` のエラーにすると決めた（範囲を絞れない根拠を絞ったように見せないため）。それらのファイルはファイル全体のハッシュを使う。
- baseline の置き場は grade の結果（`evidence_baseline`）とした。人の確認のコマンドは `trace confirm &lt;path&gt; --reason --by` とし、grade の結果が無い文書は先に grade するよう求めてエラーにする。
- `trace stale` が出す commit はファイルの単位で、`symbol` に関係しない commit も含む（`git log -L` で絞る案は重いため採らなかった）。
- CHANGELOG に書く事項は個票の「CHANGELOG に書く事項」の小節に区分（追加）と文案を記載した。`CHANGELOG.md` は変えていない。
- `src/grade/apply.ts` の `applyGradeSubmission` は以前から `max-lines-per-function` の警告（215 行）があり、今回 216 行になった（警告のみで、エラーではない）。
- 保護された設定の変更は要らなかった。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
