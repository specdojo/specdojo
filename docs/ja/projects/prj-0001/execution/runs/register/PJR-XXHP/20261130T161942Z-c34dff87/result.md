---
specdojo:
  id: prj-0001:xer-pjr-xxhp-20261130t161942z-c34dff87
  type: exec-result
  task_id: PJR-XXHP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XXHP/20261130T161942Z-c34dff87/plan.md
  started_at: "2026-11-30T16:19:47.917Z"
  completed_at: "2026-11-30T16:28:41.857Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- P-07 の BPS 4 件（bps-task-selection-preparation・bps-task-edit・bps-task-verification・bps-task-judgment-integration）を bps-rulebook と template に従って status draft で作成し、今の動きから復元した内容と未決事項を記載した。個票の作業内容・対応結果（判断・食い違い・CHANGELOG 小節）・関連ドキュメントを更新した。型の grade は executor では流さず open で残した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-task-edit.md`: 追加、+109 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-task-judgment-integration.md`: 追加、+109 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-task-selection-preparation.md`: 追加、+113 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-task-verification.md`: 追加、+102 / -0 行

## 3. 申し送り

- 型の grade（個票の作業内容 8 行目）は agent を起動するため executor では流していない。統合の後にオーケストレーターが 4 件の BPS について流す。
- 判断: 個別プロセス ID（`P-07-01`〜`P-07-05`）は、現行の cdfd-overview に定義がないため、成果物カタログの `overview` と保管庫の旧 CDFD（`archive/ja/product/trash/cdfd-do.md`）に従った。既存 BPS の `P-08-01`・`P-11-01` と同じ扱いにした。
- 判断: 並行実行の BPS（`bps-parallel-*`、未作成）との境界は、本 4 件を 1 タスクの流れ（そのタスクの隔離した作業場所の統合・片付けを含む）とし、複数タスクの変更範囲の予約・順番待ち・統合の順番を `bps-parallel-*` に残した。
- 判断: 結果の記述（reporter）は `sf-task-execution` の対応表に合わせて `bps-task-judgment-integration` の `P-07-05` に置き、現行の動きに合わせて統合の前に配置した（同書の未決事項に記載）。
- 判断: 受入・検証の担当は旧 CDFD の担当（PM・owner ロール）とし、runner を支援とした。現行は runner の機械的な照合で、人の判断の記録はない（各文書の未決事項に記載）。
- PJR-AK5V の材料（食い違い、作る文書の側では直していない）: (1) cdfd-overview に `P-07-01`〜`05` の定義がなく、旧 `cdfd-do` にだけある。(2) sf-index で `SF-EXEC-02`（`P-08`）の代表の BPS が `bps-task-selection-preparation` になっている。(3) `dct-business-model-br` で `br-review-verdict` の `depends_on` が `bps-task-verification` だが、レビューの判定は `P-11`（`bps-task-completion`）が扱う。(4) cdfd-overview のデータストアの保管先（`execution/exec/plans/`・`execution/exec/results/`）が今の配置（`execution/runs/&lt;出どころ&gt;/&lt;項目 ID&gt;/&lt;run ID&gt;/`）と合わない。(5) register 系の統合後レビューで自動 close する経路が、人が完了を判断するとする `bps-task-completion` と食い違う。(6) cdfd-overview では実行計画を `P-04` が作るが、今の runner は実行の開始時に作る。(7) `sf-task-execution` が本 4 件を「未作成」としている。bes-index とは食い違いなし。
- CHANGELOG に書く事項: なし（製品の文書の追加のため）。個票の対応結果にも小節を作った。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
