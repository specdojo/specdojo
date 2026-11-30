---
specdojo:
  id: prj-0001:pjr-y2x4-sysd-critical-flows-conformance
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-11-15T04:05:25Z"
---

# PJR-Y2X4 重要フローの実装・運用への適合を確かめる（sysd-critical-flows の CF-U02〜04）

## 1. 課題内容

CF-U02〜04 の証跡を集め、受入条件 AC-01〜05 と対応付ける

## 2. 入力

- sysd-critical-flows を確定するとき、本文の未決事項 CF-U02〜04 を期限付きの留保とした（indie が 2026-11-15 に承認）
- CF-U02: hosting の保護条件・承認者割当・証跡転記の実効性。CF-U03: 全体と provider の並列枠、claim の排他、retry と backoff のキー・値・優先順位の根拠。CF-U04: V-02〜05 の網羅性と実行結果、原子的更新と grade 分離の証跡

## 3. 影響範囲

| 観点         | 影響                                           |
| ------------ | ---------------------------------------------- |
| スコープ     | CF-U02〜04 と受入条件 AC-01〜05 の証跡の対応表 |
| スケジュール | 並列・自動再開の受入が ARC と PO の判断待ち    |
| コスト       | 調査のみ。テストは実行していない               |
| 品質         | 証跡の欠落と判断が要る点を分けて示した         |
| 関係者       | ARC、PO、PM、OPS                               |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | sysd-critical-flows の重要フロー CF-U02〜CF-U04 が、実装・運用に合っているかを確かめた記録がない                                                                                                                                                                                                                                                                                                                                                                                                                |
| 対応策   | 実装・テスト・運用の記録から証跡の候補を集め、受入条件 AC-01〜AC-05 との対応表を作る。満たすかどうかは ARC と PO が決める                                                                                                                                                                                                                                                                                                                                                                                       |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 完了条件 | 証跡（コードのファイルと関数、テストのファイルとテスト名、実行記録や朝報告などの運用の記録のパス）と受入条件 AC-01〜AC-05 の対応表を個票の対応結果に書く。証跡が見つからない受入条件と、証跡はあるが満たすか判断が要るものを分けて書き、executor は判断せず候補と根拠だけを示す。文書（sysd-critical-flows など）は変えない。保護された設定は変えない。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作る。迷った点は executor が決め、理由を個票の対応結果と報告の `handoff` に書く |

## 5. 対応結果

executor は証跡の候補と根拠だけを集め、受入条件を満たすかは判断しない。テストは実行していない。文書、保護された設定、`CHANGELOG.md` は変えていない。

### 5.1. 受入条件と証跡の対応表

| AC    | Flow / 検証    | コード                                                                                                                                                            | テスト                                                                                                                                                                                                                                                                                                                               | 運用の記録                                                             | 区分                       |
| ----- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- | -------------------------- |
| AC-01 | scf-001 / V-01 | `.github/CODEOWNERS`（`* @naoji3x`）。保護条件は hosting 側の設定でリポジトリ内に実体がない                                                                       | なし（V-01 は人間が hosting で確認する条件）                                                                                                                                                                                                                                                                                         | PJR-BJ97・PJR-QW5T の個票の対応結果                                    | 証跡なし                   |
| AC-02 | scf-002 / V-02 | `src/exec/worktree.ts`、`src/exec/worktree-ops-commit.ts`、`src/exec/worktree-ops-merge.ts`                                                                       | `tests/src/exec/worktree.integration.test.ts`（keeps a newly created worktree when dependency installation fails ほか）、`tests/src/exec/worktree-ops.integration.test.ts`（checkpoints, commits, and merges a task so its deliverable lands on root、keeps checkpoint edits and deletions in the worktree after a rejected commit） | `docs/ja/projects/prj-0001/execution/runs/` 配下の run 記録            | 判断が要る                 |
| AC-03 | scf-003 / V-03 | `src/register/register.ts`、`src/register/renumber.ts`（`renumberPjrItem`、`renumberReferences`）                                                                 | `tests/src/register/register.test.ts`（再採番先の ID が既に使われている場合は何も書き換えずにエラーで終了する、dry-run では何も書き換えず…、plan がインデックス行・個票リネーム・参照 targets の更新を含む）                                                                                                                         | `docs/ja/projects/prj-0001/controls/project-register/events/` の event | 判断が要る                 |
| AC-04 | scf-004 / V-04 | `src/exec/run/run.ts`、`src/exec/run/lock.ts`、`src/exec/events.ts`（claim 判定）、`src/exec/slot-lock.ts`、`src/exec/agent-config.ts`（`resolveMaxConcurrency`） | `tests/src/exec/run/worker-pool.test.ts`（2 件）、`tests/src/exec/run/lock.test.ts`、`tests/src/exec/slot-lock.test.ts`                                                                                                                                                                                                              | `docs/ja/projects/prj-0001/execution/reports/` の朝報告                | 判断が要る・テストに穴あり |
| AC-05 | scf-005 / V-05 | `src/exec/limit.ts`（`normalizeAgentLimit`、`decidePinnedWait`）、`src/exec/run/agent.ts`（retry）、`.specdojo/exec-defaults.yaml`                                | `tests/src/exec/limit.test.ts`、`tests/src/exec/run/resume.test.ts`（1 件）、`tests/src/exec/run/pinned-rate-limit.test.ts`、`tests/src/exec/agent-config.test.ts`                                                                                                                                                                   | block・unblock の event（`execution/runs/` 配下）                      | 判断が要る・テストに穴あり |

### 5.2. CF-U02: hosting の保護条件・承認者割当・証跡転記

- 承認者の割当: `.github/CODEOWNERS` は `* @naoji3x` の 1 行で、承認者は 1 人。
- 保護条件: branch protection は GitHub 上の設定で、リポジトリ内から設定済みか確認できない。PJR-BJ97 は設定手順を `branch-workflow-guide` に記録したと述べている。
- 職務分離: PJR-BJ97 の対応結果が、単独運用中は PR 強制 3 ケースを「承認待ち」とし、自己承認を承認に数えないと明記している。
- 証跡転記（merge SHA から個票へ戻れること）: 実装した仕組みは見つけていない。sysd の 3.1 は PM が手で補う設計。

### 5.3. CF-U03: 枠・claim 排他・retry と backoff

| 項目             | キー・値・優先順位の候補                                                                                                                                                                                           | 根拠                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| provider 枠      | `.specdojo/exec-defaults.yaml` の `providers.<name>.max_concurrency`（claude は 5）。`src/exec/agent-config.ts` の `resolveMaxConcurrency` が読む                                                                  | `tests/src/exec/agent-config.test.ts`、`tests/src/exec/slot-lock.test.ts`         |
| 全体枠           | 全 provider を合わせた上限のキーは見つからない。近いのは `exec run` の `--parallel <n>` と `pipeline.parent_validation_concurrency: 1` だが、後者は親検証の並列数                                                  | キーの特定が要る                                                                  |
| claim 排他       | `src/exec/events.ts` が、他の claim が残る間は後続の claim を拒否し、resume claim だけ例外とする。`src/exec/core.ts` が `acquireSchedulerLockAsync` で直列化する                                                   | 競合 claim を直接投入するテストは未特定                                           |
| retry と backoff | `rate_limit_policy.on_critical.retry`（`max_attempts: 3`、`initial_wait_seconds: 60`、`backoff_multiplier: 3`、`max_wait_seconds: 600`）。`src/exec/run/agent.ts` が 1 回目を試行 1 とし、待ちは 60s、180s の 2 回 | `tests/src/exec/agent-config.test.ts`（読み込みと provider 上書き）               |
| 優先順位         | 設定のコメントによる。provider ブロックがあればグローバル既定を置き換え、retry の policy は最優先候補（`candidates[0]`）の provider で解決する                                                                     | 優先順位を直接確かめるテストは `agent-config.test.ts` のどれか要確認              |
| 延期の時刻       | `rate_limit_policy.cooldown_seconds.rate_limit: 900` は、reset / retry-after が無い一時的な制限だけに使う。quota_exhausted は自動再開しない                                                                        | `tests/src/exec/limit.test.ts`（時刻不明では推定せず…、週次 quota exhausted は…） |

### 5.4. CF-U04: V-02〜05 の網羅性、原子的更新と grade 分離

| 検証       | 確認できたこと                                                                                                                                                                                                                                                                   | 見つからないもの                                                                    |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| V-02       | 失敗時の保持（keeps a newly created worktree…、keeps checkpoint edits and deletions…）                                                                                                                                                                                           | 競合時の保持と、resume が同じ試行を継続することを確かめるテスト                     |
| V-03       | 事前検証の失敗で書き込まないテスト、dry-run 無変更のテスト。書き込みは `atomicWriteFile` を使う                                                                                                                                                                                  | 書き込みの途中で失敗させ、部分適用がないことを確かめるテスト                        |
| V-04       | provider 枠の取得・解放・上限（`slot-lock.test.ts`）、run の排他（`lock.test.ts`）、停止後の投入停止（`worker-pool.test.ts`）                                                                                                                                                    | 同一 task への競合 claim のテスト、全体枠のテスト                                   |
| V-05       | 時刻の有無・quota（`limit.test.ts`）、retry-after での再開（`pinned-rate-limit.test.ts`）                                                                                                                                                                                        | 同時 due の単一再開（`resume.test.ts` は選択の 1 件のみ）、retry 予算の枯渇のテスト |
| grade 分離 | `src/grade/run.ts`・`src/review/grade.ts` が `isolatePipelineState` を渡す。`tests/src/grade/run.test.ts`、`tests/src/review/grade.test.ts`、`worktree-ops.integration.test.ts`（merges a parallel review while another review grade fails without changing shared retry state） | なし（所在のみ確認。実行結果は未確認）                                              |

実行結果は未確認。親 runner の検証は変更ファイルに関係するテストだけを流すため、V-02〜05 の suite 全体の合格は別に確かめる必要がある。

### 5.5. 区分

証跡が見つからないもの:

- AC-01: hosting の branch protection と required review の実設定。merge SHA から個票へ戻る転記の実装。
- AC-04: 全体枠のキー、同一 task への競合 claim のテスト。
- AC-05: 同時 due の単一再開を直接確かめるテスト。

証跡はあるが、満たすかの判断が要るもの:

- AC-02: 競合時の保持と resume の継続を通すテストが未特定。
- AC-03: 途中失敗の部分適用なしを確かめるテストがない。
- AC-04、AC-05: 上記の穴を許容するか、テストを足すかの判断。
- CF-U01（現行 CDFD との境界・用語の照合）は本タスクの入力に含まれず、照合していない。

### 5.6. CHANGELOG に書く事項

- なし。ARC と PO が AC の充足を判断した後、テストを足した場合に限り、足した検証を書く。

### 5.7. 迷った点と決めた理由

- 全体枠: 該当キーが見つからないため、`--parallel` と `pipeline.parent_validation_concurrency` を候補として並べ、同一視しなかった。
- テスト未実行: 親 runner が変更ファイルに関係するテストだけを流し、sandbox では実 Git の統合テストを実行できない。
- 作業内容の表: この個票に作業内容の表はない。

## 6. 関連ドキュメント

- [[sysd-critical-flows]]
- [[prj-0001:pjr-bj97-codeowners-and-branch-protection]]
- [[prj-0001:pjr-qw5t-protect-main-push-and-merge-method]]
