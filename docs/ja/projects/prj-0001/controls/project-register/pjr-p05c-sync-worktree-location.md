---
specdojo:
  id: prj-0001:pjr-p05c-sync-worktree-location
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-30T11:14:51Z"
  due_on: "2026-12-10"
  block_reason: "executor reported incomplete: ローカル設定 `sync_worktree_root` で同期ブランチの専用 worktree の置き場を変えられるようにした（ロックは Git 共通ディレクトリに残し、既存の worktree は `git worktree remove` まで使い続ける）。統合テスト・単体テスト・設定リファレンス・登録簿運用ガイド・コマンドリファレン…"
  derived_from:
    - PJR-8AT2
---

# PJR-P05C 登録簿の専用 worktree の置き場を設定で変えられるようにし、本物の環境の記帳を速くする

## 1. 概要

8AT2 の後も、Dev Container の bind mount の上にある専用 worktree では記帳 1 件に 33〜42 秒かかる（検査用の環境では 4 秒前後）。専用 worktree の置き場を設定で速い場所に変えられるようにする

## 2. 入力

- indie の指示（2026-11-30）: 8AT2 の残りの案のうち、専用 worktree の置き場を変える案を起票する。担当 DEV・期限 2026-12-10
- オーケストレーターの観測（2026-11-30）: 8AT2 を入れた後の本物の環境で、記帳 1 件が 33〜42 秒だった。PJR-4EFH の測定では、bind mount の上で status が 1 回 1.3〜1.5 秒かかる

## 3. 完了条件

- 登録簿の専用 worktree の置き場（今は Git 共通ディレクトリの `specdojo/sync/<種類>/<識別子>/worktree`）を、設定で変えられるようにする。設定のキーの名前と置き場（共有の設定かローカル設定か）は executor が決め、理由を書く。既定は今の置き場のままとする。
- 置き場を変えたときに、既存の専用 worktree を移す手順（または作り直す手順）を決め、コマンドかガイドの手順で示す。古い置き場の worktree を残したまま新しい置き場を使って、ブランチの checkout が重ならないようにする。
- 置き場を変えても、ロック・同期・`register branch-merge`・`register branch-push`・配る pre-commit の入口（主の作業ツリーの道具を使う）が動くことを、単体テストまたは統合テストで確かめる。
- 本物の環境（Dev Container で、リポジトリがホストの bind mount の上にある）で、置き場をコンテナの中の速い場所にしたときの `register update --commit` の 1 件の時間を、置き場を変える前と後で測り、個票の対応結果に書く。前は 2026-11-30 に 1 件 33〜42 秒だった。
- 設定リファレンスと登録簿運用ガイドの記述を直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。prj-0001 の設定で置き場を変える案は、個票の対応結果と報告の `handoff` に書く。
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
