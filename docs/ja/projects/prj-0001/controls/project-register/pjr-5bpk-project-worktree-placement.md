---
specdojo:
  id: prj-0001:pjr-5bpk-project-worktree-placement
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-04T23:37:11Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T23:56:58Z"
  conclusion: Git ブランチ運用標準に「project ごとの常設の作業ツリー」の節（置き場は ../`<repo>-<project-id>`、checkout は project/`<project-id>`/develop、最初の project は本体の作業ツリー、名前の末尾は `<project-id>`、../worktrees/ は作っては消すもの専用とその理由）を足し、ブランチ運用ガイドの「複数projectを並行する」に作り方と external_projects の設定の例を足した。章番号での参照と、配らない src のパスを根拠に挙げた 2 か所は、オーケストレーターが feature ブランチで直した（11c8c7e20d）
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

| No  | 作業                                                                                       | 担当 | 状態 | メモ                                                                          |
| --- | ------------------------------------------------------------------------------------------ | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | `git-branching-standard` に project ごとの常設の作業ツリーと `../worktrees/` の規範を追記  | ARC  | done | 3.2 節を追加し、`src/devcontainer/scaffold.ts` の mount 設定を根拠として明記  |
| 2   | `branch-workflow-guide` の「複数projectを並行する」に作成手順と `external_projects` を追記 | ARC  | done | `git worktree add` の例と `external_projects` の `path` / `project_id` を追記 |
| 3   | `pm-orchestrator-playbook` の該当箇所との整合を確認し、CHANGELOG 案を対応結果へ記録        | ARC  | done | 運用メモに食い違いなし（変更不要）。CHANGELOG に書く事項を第 5 節へ記録       |

## 5. 対応結果

- 実施内容・成果物:
  - `docs/ja/specdojo/standards/git-branching-standard.md`: 「3.2. project ごとの常設の作業ツリー」を追加した。同じリポジトリで複数 project の run を並べるときの配置（最初の project は本体 `<repo>`、2 つ目以降は `../<repo>-<project-id>`）、checkout 対象（`project/<project-id>/develop`）、末尾を `<project-id>` とする命名規則、対話型 agent の常設 worktree（`worktree/<name>`）との違い、`../worktrees/` を feature・exec など作っては消す worktree 専用とする理由（`src/devcontainer/scaffold.ts` の mount 設定で親ディレクトリ `..` が bind mount、`worktree_base`（既定 `../worktrees`）が名前付き volume に置かれてホストから見えないこと）を明記した。
  - `docs/ja/specdojo/guides/branch-workflow-guide.md`: 「8. 複数projectを並行する」に、`git worktree add ../<repo>-<project-id> project/<project-id>/develop` の作成例と、`.specdojo/specdojo.config.json` の `external_projects`（`path`・`project_id`）がその置き場を指す設定例を追記した。
  - `docs/ja/projects/prj-0001/030-project-management/pm-orchestrator-playbook.md`: `../specdojo-prj-0002`、`external_projects`、`../worktrees` の named volume の記述を確認し、今回の規範・ガイドとの食い違いがないため変更していない。
- 残課題: なし。

### CHANGELOG に書く事項

- 区分: `型と文書`
- 文案: `git-branching-standard` と `branch-workflow-guide` に、同じリポジトリで複数の project を並行するときの project ごとの常設の作業ツリー（`../<repo>-<project-id>`）の置き場・作成手順・`external_projects` の設定と、`../worktrees/` を一時 worktree 専用とする理由を追記しました（PJR-5BPK）。

## 6. 関連ドキュメント

- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]
- [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]
