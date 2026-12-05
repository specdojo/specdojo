---
specdojo:
  id: prj-0001:xer-pjr-av2x-20261205t231313z-05b9282b
  type: exec-result
  task_id: PJR-AV2X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AV2X/20261205T231313Z-05b9282b/plan.md
  started_at: "2026-12-05T23:13:19.345Z"
  completed_at: "2026-12-05T23:20:53.867Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- P-07 の BPS 4 件について型の grade の指摘を 1 件ずつ確かめた。major の未解決 `_ASSUMPTION_` 6 件はすべて直し、4 件の文書に `_ASSUMPTION_` は残っていない（ガイドで確かめた 4 件は本文へ移し、sync-integration の 1 件は `_UNDECIDED_` に付け替えて PJR-AK5V へ渡した）。minor は直すか直さない理由を個票の対応結果に表で書いた。カタログ・sf-index・bes-index・grade の結果・XXHP の文書は変えていない。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-isolation-work.md`: 変更、+50 / -51 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-main-promotion.md`: 変更、+21 / -22 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-required.md`: 変更、+44 / -36 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-sync-integration.md`: 変更、+34 / -32 行

## 3. 申し送り

- 直した 4 件の BPS（`bps-parallel-required`・`bps-parallel-isolation-work`・`bps-parallel-sync-integration`・`bps-parallel-main-promotion`）の型の grade は、統合の後にオーケストレーターが流す（個票の作業内容の No 11）。
- major の未解決 `_ASSUMPTION_` のうち、exec運用ガイド・exec worktree運用ガイド・ブランチワークフローガイドで事実と確かめられた 4 件（required の合流の範囲、isolation-work の用意の担当と準備の失敗の区分、main-promotion の register 系の記録）は本文へ移して未決事項から外した。
- sync-integration の F011（文書 ID の「sync」の読み方）は事実で確かめられず、カタログの範囲の決定待ちのため `_UNDECIDED_` に付け替えた。この印は grade の検出対象外のため点は戻る見込みだが、中身は解決していない。PJR-AK5V の照合でカタログの `overview` に同期の範囲を書くかを決める。
- isolation-work では、作業場所の用意を 1 件ずつの BPS と本書のどちらに置くかを `_UNDECIDED_` として残した（PJR-AK5V で決める）。
- 直さなかった指摘: required の F002 と main-promotion の F002 はカタログの変更が要るため PJR-AK5V へ渡した。大きさの指標（minor）は、判断に要る条件と追加した受入観点を削らないため残した。required の F011 のうち、名前で指名した実行と schedule の再開に上限を当てない経路の受入行は足していない。
- 順番待ちの解除の経路を、並行成果の検証・統合から並行実行受入の新しい `T-03` を経て、分離と作業の `T-01` へ渡る形に一本化した。分離と作業の `T-02` は、1 件ずつの隔離実行の入口（発生元は実行受入）に変わった。
- 人の確認が必要: `specdojo grade（型の grade）`（agent を起動するため executor では流さない。統合の後にオーケストレーターが流す）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
