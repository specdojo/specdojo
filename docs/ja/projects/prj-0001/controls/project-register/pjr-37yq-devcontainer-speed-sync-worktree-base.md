---
specdojo:
  id: prj-0001:pjr-37yq-devcontainer-speed-sync-worktree-base
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T11:38:32Z"
  due_on: "2026-12-10"
  block_reason: "agent exited with non-zero code: executor validation failed or not run: shellcheck templates/devcontainer/post-create.sh"
  depends_on:
    - PJR-268C
---

# PJR-37YQ devcontainer の雛形に高速化を入れ、専用 worktree の既定の置き場を worktree_base の下にする

## 1. 概要

配る devcontainer は exec の worktree・node_modules・登録簿の専用 worktree がすべて共有フォルダの上で遅い。worktree と node_modules を named volume に置き、専用 worktree の既定の置き場を .git の下から worktree_base の下へ移す。

## 2. 入力

- prj-0001 の devcontainer では、exec の worktree と `node_modules` を named volume に置き（PJR-TATP）、専用 worktree を `sync_worktree_root` でコンテナの中に置いて、1 件の記帳が 33〜42 秒から 8〜10 秒になった（PJR-P05C）。配る雛形にはどちらも入っていない（2026-12-01 の確認）。
- 専用 worktree の既定の置き場は、exec の worktree と同じ `worktree_base`（既定 ../worktrees）の下にする（2026-12-01 の利用者の判断）。
- v0.12.0 に入れる。PJR-268C（update が devcontainer の配布物も見る）の後に流す（2026-12-01 の利用者の判断）。

## 3. 完了条件

- `init --devcontainer`（と `config scaffold` の devcontainer の生成）で配る devcontainer に、prj-0001 の devcontainer で効いた高速化を入れる。exec の worktree の置き場（`worktree_base`、既定 `../worktrees`）と、リポジトリの `node_modules` を named volume に置き、volume の持ち主の調整と `npm ci` を post-create で行う。volume の名前は、今の雛形と同じくリポジトリごとの接頭辞で分ける。
- 登録簿の専用ブランチの worktree の既定の置き場を、`.git` の下から `worktree_base` の下の専用のディレクトリ（例 `<worktree_base>/.sync/`）に変える。`sync_worktree_root` を設定したときは、今のとおりその設定を使う。
- exec の worktree を片付ける操作（`exec cleanup` など、`worktree_base` の下を消すもの）が、専用 worktree のディレクトリを消さないようにする。
- 既に `.git` の下に専用 worktree がある利用者は、そのまま使い続けられることを確かめる（checkout 済みの worktree を先に探す今の動きを保つ）。新しい置き場へ移す手順をガイドに書く。
- ホストで直接使う場合（devcontainer を使わない場合）の動きは、専用 worktree の置き場が変わることのほかは変えない。
- 空のリポジトリで `init --devcontainer` を流し、生成した `devcontainer.json`・`post-create.sh` に volume と `npm ci` が入ることを確かめる。単体テストまたは統合テストで、専用 worktree の既定の置き場、`sync_worktree_root` を設定したとき、既存の `.git` の下の worktree を使い続けること、片付けで専用 worktree が消えないことを確かめる。
- devcontainer と登録簿の同期のガイド、設定リファレンスを直す。prj-0001 の `.devcontainer` とローカル設定は変えない（保護された設定・利用者の環境のため）。prj-0001 で既定の置き場へ移すかは、案を個票の対応結果に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。専用 worktree の既定の置き場が変わるため、「利用者から見て動きが変わる点」と移行の注意の文案も書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
