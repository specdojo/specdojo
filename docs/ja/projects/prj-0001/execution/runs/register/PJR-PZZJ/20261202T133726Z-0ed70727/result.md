---
specdojo:
  id: prj-0001:xer-pjr-pzzj-20261202t133726z-0ed70727
  type: exec-result
  task_id: PJR-PZZJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PZZJ/20261202T133726Z-0ed70727/plan.md
  started_at: "2026-12-02T13:37:33.594Z"
  completed_at: "2026-12-02T13:45:20.133Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- data-flow・data-flow-pdca の strategy と track（4 ファイル）と tml-index.yaml を status: deprecated にし、docs/ja/projects/prj-0001/trash/ へ git mv で移した（カタログにある 2 件は deliverable trash で移し、dct-planning.yaml の path を書き換えた）。milestone 9 件は trash/sch-milestones-data-flow.yaml へ移した。exec validate・build・dashboard build・catalog validate は終了コード 0 で、track と strategy の食い違いの warning と tml-index の非推奨の warning は出ない。tml-index が無くても dashboard の出力は `generated_at` のほか同じ。過去の個票は変えていない。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-planning.yaml`: 変更、+2 / -2 行
- `docs/ja/projects/prj-0001/schedule/sch-milestones.yaml`: 変更、+0 / -124 行
- `docs/ja/projects/prj-0001/trash/sch-strategy-data-flow-pdca.yaml`: 名前の変更（docs/ja/projects/prj-0001/schedule/sch-strategy-data-flow-pdca.yaml から）、+2 / -1 行
- `docs/ja/projects/prj-0001/trash/sch-strategy-data-flow.yaml`: 名前の変更（docs/ja/projects/prj-0001/schedule/sch-strategy-data-flow.yaml から）、+2 / -1 行
- `docs/ja/projects/prj-0001/trash/sch-track-data-flow-pdca.yaml`: 名前の変更（docs/ja/projects/prj-0001/schedule/sch-track-data-flow-pdca.yaml から）、+2 / -1 行
- `docs/ja/projects/prj-0001/trash/sch-track-data-flow.yaml`: 名前の変更（docs/ja/projects/prj-0001/schedule/sch-track-data-flow.yaml から）、+2 / -1 行
- `docs/ja/projects/prj-0001/trash/tml-index.yaml`: 名前の変更（docs/ja/projects/prj-0001/timeline/tml-index.yaml から）、+2 / -1 行
- `docs/ja/projects/prj-0001/trash/sch-milestones-data-flow.yaml`: 追加、+137 / -0 行

## 3. 申し送り

- 移したタスクの過去イベントが、exec validate・build で「historical event(s) not found in current `sch-*.yaml`」の warning にまとめて出る（305 件、123 タスク分）。docs:dev の生成の段でも出る。trash の track の ID を既知の履歴として扱う仕組みを、別の項目で扱うかを利用者が決める。
- git 管理外の古い生成ページ（schedule/generated/ の sch-strategy・sch-track の data-flow と data-flow-pdca の 4 ページ、timeline/generated/tml-index.md、execution/generated/ の gantt-chart-track-data-flow と gantt-chart-track-data-flow-pdca の md・svg）は build でも消えない。schedule/generated と timeline/generated のページは trash/generated のページと文書 ID がぶつかる。この worktree では消したので、merge の後にメインのチェックアウトでも消す。
- docs/ja/product/040-system-design/sysd-index.md の入力の一覧にある timeline/tml-index.yaml は、互換の読み込みが残っているため変えていない。
- CHANGELOG に書く事項: なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
