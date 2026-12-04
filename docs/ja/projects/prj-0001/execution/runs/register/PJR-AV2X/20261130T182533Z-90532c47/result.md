---
specdojo:
  id: prj-0001:xer-pjr-av2x-20261130t182533z-90532c47
  type: exec-result
  task_id: PJR-AV2X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AV2X/20261130T182533Z-90532c47/plan.md
  started_at: "2026-11-30T18:25:38.785Z"
  completed_at: "2026-11-30T18:31:17.870Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- grade（`bps-a-2026-12-01`）の major を、exec・worktree・schedule・register の各ガイドと runner のコードに照らして、4 件の BPS（`bps-parallel-required`・`bps-parallel-isolation-work`・`bps-parallel-sync-integration`・`bps-parallel-main-promotion`）で直した。個票の作業内容（No 5 を done、No 6 done、No 7 open）と対応結果の「2 回目の実行」の小節を更新した。status は draft のまま。成果物カタログ・sf-index・bes-index・CHANGELOG・保護された設定と grade の結果の YAML は変えていない。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-isolation-work.md`: 変更、+17 / -15 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-main-promotion.md`: 変更、+25 / -23 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-required.md`: 変更、+36 / -35 行
- `docs/ja/product/010-business-specs/030-business-model/bps-parallel-sync-integration.md`: 変更、+26 / -17 行

## 3. 申し送り

- 直した後の型の grade（個票の作業内容 No 7）は agent を起動するため executor では流していない。統合の後にオーケストレーターが流す。
- 判断: 名前で指名した実行主体への同時実行の上限は、register の隔離した実行では指名しても段ごとに当て、それ以外の指名（schedule の段の agent・`--by` など）と schedule の再開には当てないと定めた。根拠は exec-config-guide の provider の上限の節と `src/exec/run/register-mode.ts`（`providerConcurrencyGate` を指名の有無によらず使う）。
- 判断: 枠が足りずに繰り延べた対象の予約は、その時点で runner が取り消し、次の機会に `S-03` から取り直すと書いた。根拠は `src/exec/run/schedule-mode.ts`（deferred のとき `cancelPreparation`）。
- 判断: 重なりのない記録の確定の失敗（`bps-parallel-isolation-work` の `E-02`）の再開は、ガイドに専用の手順がない。作業場所の再利用（起点が一致すれば使い直す）から、原因を直して同じ指示を再実行し `S-03` をやり直すと書いた。
- 判断: 成果の統合の後に止まった場合（`bps-parallel-sync-integration` の `E-04`）は、予約を外し、再開では統合を繰り返さず残りの処理だけを行うと書いた。根拠は `src/exec/run/register-worktree.ts`（merge 済みなら `onScopeIntegrated` を呼び、再開は後片付けだけ）。
- 直さなかった指摘: `vp-qe-config-validity`（未解決の `_ASSUMPTION_`）は CDFD のプロセス ID の未決のため残した（人が決める）。minor・info（`vp-arc-conciseness` 全般、required F009、isolation-work F011、sync-integration F008）は ticket の指示（major と明らかな誤りだけを直す）により直していない。main-promotion F007 は `E-04` の受入観点を足したことで併せて扱った。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
