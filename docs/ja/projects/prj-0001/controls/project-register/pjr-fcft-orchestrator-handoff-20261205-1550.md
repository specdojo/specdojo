---
specdojo:
  id: prj-0001:pjr-fcft-orchestrator-handoff-20261205-1550
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: open
  priority: medium
  registered_at: "2026-12-05T15:50:19Z"
  due_on: null
---

# PJR-FCFT オーケストレーターの引き継ぎ（2026-12-05 15:50 UTC）

## 1. 引き継ぎ元と先

- 引き継ぎ元: 2026-12-05〜06 の対話のオーケストレーターのセッション（Claude Code、Opus 5.5）。v0.13.0 と v0.14.0 のリリース、PJR-FWBW・3ZT2・CX0J・4J1Y・NE6A・WG00・QKZT・B9FC・V303・B0R8・5KRY の実行と close、BPS の grade の夜の列を行った。古い handoff PJR-1ZMY を受け取って close した。
- 引き継ぎ先: 次のオーケストレーターのセッション（LLM は問わない）。受け取ったら、受け取った主体を `--by` にして close する。

## 2. 有効な承認の範囲

- codex（sol・terra・luna）は週間上限が近いため使わない（利用者、2026-12-05 夜）。executor・reporter・grade の評価者とも claude（opus・sonnet）と agy（neon・carbon・hydrogen）で回し、fallback にも codex を入れない。agy の同時実行は 1。
- push は `npx specdojo guarded-push` だけで行い、送るたびに利用者の承認を得る。main への merge・タグ・npm の承認は利用者が `node tools/release/publish.mjs` で行う。
- prj-0001 のオーケストレーターは prj-0002 の作業を代わりにしない（許されるのは `register add --project prj-0002 --commit`、依頼時の main の取り込み、承認済みの push）。
- BPS の grade の結果を受けた close と手直しの流し直しは、利用者の判断を待つ（利用者に「朝に判断する」と伝えた）。
- review の項目のうち PJR-756E・TE6P・6V26・R6XC・3FPD・AQJE・4N4K・3R7V は、利用者の確かめまで close しない（PJR-1ZMY からの引き継ぎ）。

## 3. 進行中

- BPS の grade の列 `q-bps-grade-20261205` は 29/29 が終わった（評価者は opus-review-executor、結果は 1 本ずつ develop に commit 済み）。
  - 全部 pass の todo（close の候補）: PJR-PBKP（register 3 本）・PJR-7HJC（planning 2 本）・PJR-NRTZ（reporting 3 本）・PJR-EPYS（derived 3 本）・PJR-C816（config-change 3 本）・PJR-26JZ（deprecation 2 本）。
  - needs-work が残る todo: PJR-MP91（bps-init-optional、91 点）・PJR-F0C7（bps-routine-job-run、88 点）・PJR-XXHP（bps-task-selection-preparation、88 点）・PJR-AV2X（bps-parallel-required 85・isolation-work 85・sync-integration 89・main-promotion 88）。指摘は `execution/grade/results/bps-<名前>.yaml`。手直しは同じ todo に 2 回目の完了条件を足して流し直す案。
- prj-0001 の develop は origin より先に進んでいる（QCV2 の close、BPS の grade の結果、1ZMY の close、この handoff）。push は範囲を示して利用者の承認を得る。
- prj-0002: v0.14.0 を main から取り込めば PJR-7QR8（prj-0002 を主にする設定）を反映できる。取り込みは利用者の依頼で行う。prj-0002 には handoff PJR-JJ3G（FWBW の直しの取り込み）・PJR-VJK8（古い実行記録の移行、済み）を起票済み。

## 4. 判断待ち

- 上の BPS の 6 件の close と、4 件の手直しの進め方（利用者）。
- prj-0001 の develop の push（利用者の承認）。
- prj-0002 への v0.14.0 の取り込みの依頼（利用者）。
- PJR-6PD7（9-13 から in-progress）を続けるか取り下げるか（利用者）。
- open の todo のうち人の作業が要るもの: PJR-CJQM（branch protection）・PJR-0143（Marketplace）・PJR-DQ9E（デモのリポジトリ）・PJR-X055（PO の判断）。

## 5. 注意点

- 本体の作業ツリーには監視の routine の出力（`execution/watch/`・`execution/reports/` の 5 ファイル）が commit されずに残る。リリースのスクリプトは clean の確認から外す。
- この Debian の gh は 2.46 で `gh pr checks --json` が無い。リリースのスクリプトは statusCheckRollup から読むよう直した。
- `!` で流したコマンドには確認の入力が届かない。リリースのスクリプトは端末で流してもらう。
- run の最中は `specdojo git` の書き込みがロックの解放を待つ。feature の worktree の追加や commit は run の合間に行う。
- 親の検証で止まった run の後に index に古い実行記録が残る件は PJR-QKZT で直した（実際の止まった run での確かめはまだ）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
