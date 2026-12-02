---
specdojo:
  id: prj-0001:xer-pjr-pzzj-20261202t131829z-54c8bd15
  type: exec-result
  task_id: PJR-PZZJ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PZZJ/20261202T131829Z-54c8bd15/plan.md
  started_at: "2026-12-02T13:19:59.646Z"
  completed_at: "2026-12-02T13:30:11.710Z"
  agent: opus-executor
  block_reason: "integrate failed: project: Register edits cannot enter an exec commit: docs/ja/projects/prj-0001/controls/project-register/pjr-dctg-data-flow-dct-instance-analysis.md, docs/ja/projects/prj-0001/contro…"
---

# Edit Result

## 1. 実施内容

- data-flow・data-flow-pdca の strategy と track を schedule-retired/ へ移して `status: deprecated` にし、milestone 9 件も移した。tml-index.yaml は dashboard の出力が変わらないことを確かめて廃棄した。track と strategy の食い違いの warning と tml-index の非推奨の warning は出なくなった。代わりに、移したタスクの過去のイベント 271 件が「`task_id` not found in current `sch-*.yaml`」の warning になる。個票の作業内容と対応結果を埋めた。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/schedule/sch-milestones.yaml`: 変更、+0 / -124 行
- `docs/ja/projects/prj-0001/schedule/sch-strategy-data-flow-pdca.yaml`: 削除、+0 / -192 行
- `docs/ja/projects/prj-0001/schedule/sch-strategy-data-flow.yaml`: 削除、+0 / -419 行
- `docs/ja/projects/prj-0001/schedule/sch-track-data-flow-pdca.yaml`: 削除、+0 / -641 行
- `docs/ja/projects/prj-0001/schedule/sch-track-data-flow.yaml`: 削除、+0 / -1146 行
- `docs/ja/projects/prj-0001/timeline/tml-index.yaml`: 削除、+0 / -220 行
- `docs/ja/projects/prj-0001/schedule-retired/sch-milestones-data-flow.yaml`: 追加、+137 / -0 行
- `docs/ja/projects/prj-0001/schedule-retired/sch-strategy-data-flow-pdca.yaml`: 追加、+194 / -0 行
- `docs/ja/projects/prj-0001/schedule-retired/sch-strategy-data-flow.yaml`: 追加、+421 / -0 行
- `docs/ja/projects/prj-0001/schedule-retired/sch-track-data-flow-pdca.yaml`: 追加、+643 / -0 行
- `docs/ja/projects/prj-0001/schedule-retired/sch-track-data-flow.yaml`: 追加、+1148 / -0 行

## 3. 申し送り

- 移した 2 track のタスク 109 件の過去のイベント 271 件が、`exec validate`・`exec refresh` で「`task_id` not found in current `sch-*.yaml`」の warning になる（全体で 34 件から 305 件。docs:dev の生成の段でも出る）。抑えるには、`schedule-retired/` の track の ID を既知の履歴として扱うコードの変更が要る。別の登録簿項目にするかを利用者が決める。
- git 管理外の古い生成ページ（schedule/generated/sch-{strategy,track}-data-flow{,-pdca}.md、timeline/generated/tml-index.md、execution/generated/gantt-chart-track-data-flow{,-pdca}.{md,svg}）は `yaml-pages build` でも消えない。schedule/generated のページは schedule-retired/generated のページと文書 ID がぶつかる。この worktree では消したが、merge の後にメインのチェックアウトでも消す必要がある。
- 置き場の決定: 廃棄の決まりが schedule の rulebook・ガイドに無く、`status: deprecated` だけでは食い違いの検査を止められない。そのため docs/ja/projects/prj-0001/schedule-retired/ に置いた。schedule のコマンドが走査するのは schedule/ 直下だけ。
- 対象の 2 track の `schedule build` は、strategy を移したので「Strategy file not found」で止まる（想定どおり）。代わりに planning・data-flow-usage・data-flow-uc-rewrite を `--dry-run` で流し、エラーが出ないことを確かめた。
- `dashboard.md` では進捗の集計だけが変わる（done 1555→1453、cancelled 70→63、todo 114→105、89.0%→89.1%）。全体計画の SVG とカタログの雛形は変わらない。
- docs/ja/product/040-system-design/sysd-index.md の入力の一覧にある `timeline/tml-index.yaml` は、互換の読み込みがコードに残っているため変えていない。
- CHANGELOG に書く事項: なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
