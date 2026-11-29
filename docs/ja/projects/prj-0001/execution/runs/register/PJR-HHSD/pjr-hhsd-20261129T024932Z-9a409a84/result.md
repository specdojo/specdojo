---
specdojo:
  id: prj-0001:xer-pjr-hhsd-20261129t024932z-9a409a84
  type: exec-result
  task_id: PJR-HHSD
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HHSD/pjr-hhsd-20261129T024932Z-9a409a84/plan.md
  started_at: "2026-11-29T02:49:36.977Z"
  completed_at: "2026-11-29T02:56:21.246Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- CDFD のシーケンス図の記法を cdfd-d2-sequence-rulebook と cdfd-mermaid-sequence-rulebook に分けた。今の 2 冊は ID を変えずに flowchart の冊子として残し、ユースケース別の記述を除いた。cdfd-uc-rulebook の includes と参照を新しい 2 冊に替え、pm-review-viewpoints.yaml の `confirmed_default` に新しい 2 冊を足した。個票の作業内容 No 1・2 を done にし、対応結果を書いた。

## 2. 変更ファイル

- `docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`: 変更、+4 / -0 行
- `docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md`: 変更、+17 / -56 行
- `docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md`: 変更、+19 / -61 行
- `docs/ja/specdojo/rulebooks/cdfd-uc-rulebook.md`: 変更、+4 / -4 行
- `docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`: 追加、+120 / -0 行
- `docs/ja/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`: 追加、+117 / -0 行

## 3. 申し送り

- 今の 2 冊（cdfd-d2-rulebook・cdfd-mermaid-rulebook）の H1 に「（全体概要・プロセスグループ別）」を足した。ID を変えずに、扱う図の種類が題から分かるようにするため。今の 2 冊の本文のほかの箇所で使っていない「詳細 CDFD」の定義の文は消した。
- 新しい rulebook を足すと tests/src/docs/viewpoint-document-kinds-check.test.ts が落ちるため、pm-review-viewpoints.yaml の 2 つの観点の `confirmed_default` に新しい 2 冊を足した。今の 2 冊と同じく既定の扱い（適用する）とした。
- cdfd-uc-sample・cdfd-uc-template・cdfd-uc-recipe は記法の冊子を参照していないため変えていない。cdfd-overview-template と cdfd-overview-sample の「凡例（本プロダクト共通）」は、ユースケース別も含む記法の参照先が D2 の flowchart の冊子だけである。sample を変えない条件があるため、template と sample の両方を据え置いた。シーケンス図の冊子も載せるかは別の項目で決める。
- CHANGELOG に書く事項（区分: 型と文書）: - CDFD のユースケース別の図（シーケンス図）の記法を、新しい rulebook の cdfd-d2-sequence-rulebook と cdfd-mermaid-sequence-rulebook に分けました。cdfd-d2-rulebook と cdfd-mermaid-rulebook は ID を変えずに全体概要とプロセスグループ別（flowchart）の記法の冊子とし、cdfd-uc-rulebook の includes をシーケンス図の 2 冊に替えました（PJR-HHSD）。
- 個票の作業内容 No 3（lint:md・lint:fm・validate:schema と親の検証）は親 runner の結果で閉じる。No 4 は indie が文面と分け方を確かめる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
