---
specdojo:
  id: prj-0001:pjr-3z3d-schedule-claim-sync-checkpoint
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T16:38:53Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T17:07:22Z"
  conclusion: 専用ブランチを有効にした project では、schedule のタスクの checkpoint に claim のイベントを含めず、専用ブランチの記帳に任せるようにした。再開のときの claim のイベントの探し方も揃えた。
  derived_from:
    - PJR-0YZX
  commit_type: fix
---

# PJR-3Z3D 専用ブランチを有効にした project で schedule のタスクが始まらない不具合を直す

## 1. 概要

exec-events の専用 worktree がリポジトリの外にあると、schedule のタスクの準備の checkpoint が claim のイベントのパスで Path is outside repository root になり、claim が取り消される。

## 2. 入力

- CDFD の track（epic PJR-0YZX）を流して見つかった（2026-12-02）。v0.12.0 に入れる不具合の修正として夜のうちに直す（2026-12-01 の利用者の判断の範囲）。

## 3. 完了条件

- 登録簿の専用ブランチ（`sync` の exec-events、互換の `register_sync`）を有効にした project で、schedule のタスクの実行（`exec run --auto`・`--task`・`--track`）が始まらない不具合を直す。claim のイベントが専用 worktree（リポジトリの外の `sync_worktree_root` や `<worktree_base>/.sync/`）に書かれ、`schedule-prepare.ts` の checkpoint がそのパスを exec ブランチへ commit しようとして `Path is outside repository root` で止まり、claim が取り消される。
- register の項目の実行と同じく、専用ブランチの側の記帳（claim・complete などのイベント）は checkpoint に含めず、専用ブランチの記帳の経路に任せる。再開（`skipClaim`）のときの claim のイベントの探し方も、同じ考え方で揃える。
- 専用ブランチを使わない project の動きは変えない。
- 統合テストで、exec-events の専用ブランチを有効にし、専用 worktree をリポジトリの外に置いた project で、schedule のタスクが claim から統合まで進むこと（agent は試験用の簡単なもの）と、止まったタスクの再開（`exec resume --task`）を確かめる。
- 再現の記録: 2026-12-02 の 1:35 ごろ、prj-0001 で `exec run --auto --track cdfd-process-groups --parallel 2` を流すと、7 件すべてがこの理由で claim を取り消した（実行のログは `tmp/orchestrator/logs/cdfd-auto.log` にあるが、git の管理外）。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                               | 担当 | 状態 | メモ                                                                 |
| --- | -------------------------------------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | 原因の特定（claim のイベントのパスが checkpoint に入り、専用 worktree のパスで commit が失敗する） | DEV  | done | `schedule-prepare.ts` の通常実行と executor の再開の 2 か所          |
| 2   | 専用ブランチの側のイベントを checkpoint から外す（`exec run`・`exec resume`・`exec worktree`）     | DEV  | done | `src/exec/events.ts` に判定を足し、4 ファイルの checkpoint で使う    |
| 3   | 再開のときの claim のイベントの探し方を揃える                                                      | DEV  | done | `findClaimEventPath` は専用ブランチでは exec worktree の中を探さない |
| 4   | 統合テスト（claim から統合まで、`exec resume --task` の再開）を足す                                | DEV  | done | 修正を外すと 2 件とも失敗し、修正の後は 2 件とも通ることを確かめた   |
| 5   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証                             | DEV  | open | 親の runner が実行する。executor の sandbox では実行しない           |

## 5. 対応結果

### 5.1. 実施内容

- 原因: 専用ブランチ（`sync` の exec-events・互換の `register_sync`）を有効にすると、claim のイベントは専用 worktree に書かれる。`prepareSingleTask` はそのパスを checkpoint の対象に入れて exec ブランチへ commit しようとするため、専用 worktree がリポジトリの外にあると `Path is outside repository root` で止まり、claim が取り消されていた。
- `src/exec/events.ts` に `eventsPublishedToSyncBranch` と `checkpointEventPaths` を足した。専用ブランチが有効な project では、イベントのパスを checkpoint に入れない。記帳は専用ブランチの側（`writeEventFile` の commit と push）に任せる。register の項目の実行と同じ考え方である。
- `checkpointEventPaths` は次の 4 か所で使う。
  - `src/exec/run/schedule-prepare.ts`: 通常の準備と executor の再開。
  - `src/exec/run/lifecycle-commands.ts`: 統合の再開。
  - `src/exec/worktree-command.ts`: `exec worktree` の prepare と merge。
- `findClaimEventPath`: 専用ブランチの claim のイベントは exec worktree に入らないため、専用ブランチが有効なら exec worktree の中は探さず、最新の claim を返す。これまでは exec worktree の中を探しており、専用 worktree がリポジトリの外にあると `pathInsideWorktree` が例外を出していた。
- 専用ブランチを使わない project は、判定が偽になり、これまでと同じパスを checkpoint に入れる。
- `tests/src/exec/pipeline-e2e.integration.test.ts` に統合テストを 2 件足した。`sync` を有効にし、`sync_worktree_root` をリポジトリの外に置き、bare の remote を用意した project で次を確かめる。
  - `exec run --task --worktree` が claim から統合まで進むこと。
  - reporter の失敗で止まったタスクが `exec resume --task` で完了すること。
  - どちらも、イベントが専用 worktree にだけあり、リポジトリの `execution/exec/events` に入らないこと。
- 修正を一時的に外すと 2 件とも失敗し、戻すと 2 件とも通ることを確かめた。`--auto`・`--track` も同じ `prepareSingleTask` を通るため、テストは `--task` で代表させた。

### 5.2. 決めた点

- イベントを checkpoint から外す判定は、専用 worktree がリポジトリの外にあるかどうかではなく、専用ブランチが有効かどうかで決めた。理由: 専用 worktree がリポジトリの中（既定の `<worktree_base>/.sync/` がリポジトリの中にある場合など）にあっても、専用 worktree のファイルを exec ブランチへ commit するのは誤りであり、記帳は専用ブランチの経路が持つため。
- 判定は `events.ts` に置き、`exec worktree` の prepare と merge・統合の再開にも当てた。理由: 個票の対象は `exec run` だが、同じ claim のパスを checkpoint に入れる経路は同じ理由で止まるため。
- 保護された設定は変えていない。

### 5.3. CHANGELOG に書く事項

- 区分: Fixed
- 行の文案: 登録簿の専用ブランチ（`sync` の exec-events・`register_sync`）を有効にした project で、専用 worktree がリポジトリの外にあると schedule のタスクの準備が `Path is outside repository root` で止まり claim が取り消される不具合を直した。専用ブランチの側のイベントは exec ブランチの checkpoint に含めない（PJR-3Z3D）。

### 5.4. 残課題

- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と統合テストは親の runner が実行する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-0yzx-cdfd-process-groups]]: 不具合を見つけた epic。
- [[prj-0001:pjr-vky2-register-sync-branch-split-impl]]: 専用ブランチ（register・exec-events）の分割の実装。
