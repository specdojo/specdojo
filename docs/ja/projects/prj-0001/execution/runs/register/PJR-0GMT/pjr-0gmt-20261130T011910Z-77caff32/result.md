---
specdojo:
  id: prj-0001:xer-pjr-0gmt-20261130t011910z-77caff32
  type: exec-result
  task_id: PJR-0GMT
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0GMT/pjr-0gmt-20261130T011910Z-77caff32/plan.md
  started_at: "2026-11-30T01:19:15.936Z"
  completed_at: "2026-11-30T01:24:42.037Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 対象別の rulebook 5 本（utc・itc・etc・stc・atc）の「生成の手順」を `specdojo test-docs generate` を使う手順に置き換え、生成のコマンドが未実装という `_UNDECIDED_` を外した。etc はコマンドが「外部 ID」列と「実行運用メモ」の章を扱わないため、新しい `_UNDECIDED_` で当面の扱いを書いた。個票の作業内容と対応結果を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/atc-rulebook.md`: 変更、+8 / -13 行
- `docs/ja/specdojo/rulebooks/etc-rulebook.md`: 変更、+8 / -10 行
- `docs/ja/specdojo/rulebooks/itc-rulebook.md`: 変更、+7 / -10 行
- `docs/ja/specdojo/rulebooks/stc-rulebook.md`: 変更、+7 / -12 行
- `docs/ja/specdojo/rulebooks/utc-rulebook.md`: 変更、+7 / -10 行

## 3. 申し送り

- 2 回目の型の grade（opus）は agent を起動するため executor では流していない。統合後にオーケストレーターが流す（個票の作業内容 No7、状態は open）。
- 決めた内容: `specdojo test-docs generate` は etc の「テストの一覧」の「外部 ID」列を出さず、「実行運用メモ」の章も引き継がない（`src/test-docs/render.ts` が引き継ぐのは「自動化しないテストのケース」だけ）。完了条件の「ほかの記述は変えない」に従い `etc-rulebook` の列と章は残した。代わりに `_UNDECIDED_` で、生成した後に手で補うことと、その間は etc の段を CI の `--check` から外すことを書いた。コマンドで対応するか、rulebook の列と章を見直すかを決める項目を起こすことを提案する。
- 決めた内容: 「生成の前提」の「生成の手段（手作業かコマンドか）」の記述は変えていない。trc の rulebook が手作業の生成を認めているため。
- CHANGELOG に書く事項（2 回目に追加する文案、区分 Changed）: テストの段の対象別カタログの rulebook（utc・itc・etc・stc・atc）の生成の手順を、`specdojo test-docs generate` を使う手順に改めた。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
