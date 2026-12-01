---
specdojo:
  id: prj-0001:pjr-3z3d-schedule-claim-sync-checkpoint
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T16:38:53Z"
  due_on: "2026-12-10"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
