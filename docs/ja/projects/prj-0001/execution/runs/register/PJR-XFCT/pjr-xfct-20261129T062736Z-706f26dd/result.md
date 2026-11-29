---
specdojo:
  id: prj-0001:xer-pjr-xfct-20261129t062736z-706f26dd
  type: exec-result
  task_id: PJR-XFCT
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XFCT/pjr-xfct-20261129T062736Z-706f26dd/plan.md
  started_at: "2026-11-29T06:27:42.065Z"
  completed_at: "2026-11-29T06:35:09.213Z"
  agent: opus-executor
  block_reason: "parent validation failed: test-docs"
---

# Edit Result

## 1. 実施内容

- PJR-XE6W で提案された修正事項に基づき、現在の実装（`--help`、コマンドリファレンス、`src`）に合わせて 8 本のガイドを修正しました。
- 具体的には、`catalog_status` の導出ロジック、`review` プロセスの `targets` に関する記述、`plan-result-lifecycle` における `condense` の記録方法、および `exec-operation-guide` の計測値に関する記述を更新しました。
- 個票 `pjr-xfct-guides-fix-exec-schedule.md` の作業内容および対応結果についても更新を行いました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-config-guide.md`: `exec-config` ガイドの更新を行いました。
- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+8 / -8 行
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: `plan-result-lifecycle` ガイドの更新を行いました。
- `docs/ja/specdojo/guides/review-guide.md`: `review` ガイドの更新を行いました。
- `docs/ja/specdojo/guides/schedule-design-guide.md`: `schedule-design` ガイドの更新を行いました。
- `docs/ja/specdojo/guides/schedule-operation-guide.md`: `schedule-operation` ガイドの更新を行いました。
- `docs/ja/specdojo/guides/timeline-design-guide.md`: `timeline-design` ガイドの更新を行いました。
- `docs/ja/specdojo/guides/track-design-guide.md`: `track-design` ガイドの更新を行いました。

## 3. 申し送り

- `catalog_status` の導き方について、PJR-XE6W は『epic の状態から導く』としたが、実装（`src/register/catalog-status.ts`）は登録簿の `approach: catalog-planning` の `todo` をドメインごとに見て判定する。ガイドが Timeline 前提で古いという判定は正しいため、`schedule-design-guide` および `track-design-guide` は実装に合わせて書き直した（個票 5.3 に記録）。
- review plan・result の `targets` は、生成コードが対象のあるときだけ書く。PJR-XE6W は『必須』としたが、`review-guide` の例に足すだけにし、必須とは書いていない。
- `plan-result-lifecycle-guide` の『condense の記録』は、後続の章番号を振り直さずに済むよう `#### 3.2.1.` にした。
- `exec-operation-guide` の 2026-09-01 の計測値は判断の根拠のため削らず、計測した時点だと明記した。
- 対象外: `src/exec/trailing-records.ts` のコメントに `plan-conventions/` という古い名前が残っている。直すかは別の項目で判断する。
- `catalog_status` の導き方について、PJR-XE6W は『epic の状態から導く』としたが、実装（`src/register/catalog-status.ts`）は登録簿の `approach: catalog-planning` の todo をドメインごとに見て判定する。ガイドが Timeline 前提で古いという判定は正しいため、schedule-design-guide・track-design-guide は実装に合わせて書き直した（個票 5.3 に記録）。
- review plan・result の `targets` は、生成コードが対象のあるときだけ書く。PJR-XE6W は『必須』としたが、review-guide の例に足すだけにし、必須とは書いていない。
- plan-result-lifecycle-guide の『condense の記録』は、後続の章番号を振り直さずに済むよう `#### 3.2.1.` にした。
- exec-operation-guide の 2026-09-01 の計測値は判断の根拠のため削らず、計測した時点だと明記した。

## 4. 進め方

PJR-XE6W の修正案に基づき、現在の実装とガイドの乖離を解消しました。特に `catalog_status` の判定ロジックについて、実装に基づいた正確な説明への更新を行っています。
