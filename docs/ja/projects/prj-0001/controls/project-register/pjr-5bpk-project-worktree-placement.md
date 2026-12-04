---
specdojo:
  id: prj-0001:pjr-5bpk-project-worktree-placement
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-04T23:37:11Z"
  due_on: "2026-12-17"
---

# PJR-5BPK project ごとの常設の作業ツリーの置き場を規範とガイドに書く

## 1. 概要

同じリポジトリで複数の project を並べるときの、project ごとの作業ツリー（../`<repo>-<project-id>` に置き project の develop を checkout する）を、Git ブランチ運用標準とブランチ運用ガイドに書く

## 2. 入力

- 利用者の判断（2026-12-05）: project ごとの作業ツリーの置き場を ../`<repo>-<project-id>` として規範とガイドに書く todo を起票する。担当は ARC、期限は 12/17
- 今は prj-0001 の運用メモ（pm-orchestrator-playbook）に ../specdojo-prj-0002 として書かれているだけで、git-branching-standard と branch-workflow-guide には、feature・exec・対話型 agent の常設の worktree の置き方しかない
- exec run は今 checkout しているブランチを統合先にするため、同じリポジトリで 2 つの project の run を並べるには、project ごとにその develop を checkout した作業ツリーが要る
- devcontainer の scaffold（src/devcontainer/scaffold.ts）は、リポジトリの親を bind で mount し、../worktrees を名前付きの volume にする。volume の中はホストから見えず、volume を消すと消える
- 会話で確かめた形: 最初の project は本体の作業ツリー（`<repo>`）を使い、2 つ目からを ../`<repo>-<project-id>` に置く。隣の別のリポジトリ（specdojo-lp など）と見分けるため、名前の後ろは必ず `<project-id>` にする。../worktrees/ は作っては消すもの専用とする

## 3. 完了条件

- `git-branching-standard` に、project ごとの常設の作業ツリーの節を足す。置き場は `../<repo>-<project-id>`、checkout するのは `project/<project-id>/develop`、使うのは同じリポジトリで複数の project の run を並べるとき、最初の project は本体の作業ツリーを使うこと、名前の後ろを `<project-id>` にすることを書く。対話型 agent の常設の worktree（`worktree/<name>`）と違うことも書く。
- `../worktrees/` は feature・exec など作っては消すもの専用とし、devcontainer では名前付きの volume に置かれてホストから見えないことを、理由として書く。根拠は `src/devcontainer/scaffold.ts` の mount の設定とする。
- `branch-workflow-guide` の「複数projectを並行する」に、作業ツリーの作り方（`git worktree add ../<repo>-<project-id> project/<project-id>/develop` の例）と、`external_projects` の `path` がその置き場を指すことを書く。設定のキーは設定リファレンスで確かめて書く。
- prj-0001 の運用メモの該当箇所は変えなくてよい。食い違いが出る場合は、個票の対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
