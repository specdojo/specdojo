---
specdojo:
  id: prj-0001:pjr-p05c-sync-worktree-location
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
  registered_at: "2026-11-30T11:14:51Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-30T12:53:30Z"
  conclusion: ローカル設定の sync_worktree_root で専用 worktree の置き場を変えられるようにした。prj-0001 の本物の環境で、記帳 1 件が 33〜42 秒から 7.5〜9.7 秒（初回は worktree の作成を含め 14.2 秒）になった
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

| No  | 作業                                                                                      | 担当  | 状態 | メモ                                                                                                                 |
| --- | ----------------------------------------------------------------------------------------- | ----- | ---- | -------------------------------------------------------------------------------------------------------------------- |
| 1   | ローカル設定に `sync_worktree_root` を足し、専用 worktree の置き場を変えられるようにする  | DEV   | done | `src/shared/local-config.ts`・`src/shared/register-branch.ts`。ロックは Git 共通ディレクトリに残す                   |
| 2   | 置き場を移す手順を決め、`register branch-push` の `Worktree:` の行で古い置き場を案内する  | DEV   | done | 登録簿運用ガイドに手順。`src/register/branch-push.ts`                                                                |
| 3   | ロック・同期・`branch-merge`・`branch-push`・配る pre-commit の入口を統合テストで確かめる | DEV   | done | `tests/src/register/sync-worktree-root.integration.test.ts`（6 件）。ローカル設定の検証は単体テストに 3 件を追加     |
| 4   | 設定リファレンス・登録簿運用ガイド・コマンドリファレンスを直す                            | DEV   | done | 設定リファレンスに「同期ブランチの専用 worktree の置き場」を追加                                                     |
| 5   | 本物の環境で置き場を変える前と後の `register update --commit` 1 件の時間を測る            | indie | open | 統合の後にオーケストレーターが本物の環境で測り、個票に書く（executor の sandbox からは保護された設定を書けないため） |

## 5. 対応結果

### 5.1. 実施内容

- 置き場のキーは `.specdojo/specdojo.local.config.json` のトップレベルの `sync_worktree_root`（絶対パス）とした。速い置き場はマシンのファイルシステムで決まり、共有の設定に書くと CI やほかの環境にも同じパスを強いるため、ローカル設定だけで受け付ける。相対パス・空文字・文字列以外はローカル設定のエラーにし、主の作業ツリーの中は未追跡のファイルとして現れるため同期の時点でエラーにする。
- 設定すると、専用 worktree を `<sync_worktree_root>/<リポジトリの識別子>/sync/<種類>/<識別子>/worktree`（`register_sync` では `.../register/<識別子>/worktree`）に作る。リポジトリの識別子は Git 共通ディレクトリのパスの sha256 の先頭 16 桁で、同じディレクトリを複数のリポジトリで共有できる。省略時は今の置き場のまま。
- ロック（ブランチごとのロックとリポジトリ共通のロック）は置き場にかかわらず Git 共通ディレクトリに残した。ローカル設定を読み違えたプロセスがあっても、同じリポジトリでは同じロックを取るため。
- 既にブランチを checkout している worktree があれば今までどおりそれを使うため、置き場を変えても同じブランチを 2 か所で checkout しない。移す手順は「`register branch-push --dry-run` で未公開の記帳が無いことを確かめる → `git worktree remove <古い worktree>` → 次の記帳が新しい置き場に作る」とし、登録簿運用ガイドに書いた。`git worktree move` はファイルシステムをまたぐと失敗するため、作り直す手順にした。`register branch-push` は、使う worktree が設定の置き場と違うとき `Worktree:` の行に置き場と `git worktree remove` のコマンドを添える。
- 配る pre-commit の入口は `git rev-parse --git-common-dir` の親を主の作業ツリーとして道具を借りるため、置き場を変えても変更は要らない。統合テストで、置き場を変えた専用 worktree の commit から主の作業ツリーの `node_modules` の道具が動くことを確かめた。
- `config show` はローカル設定の値として `local-override: sync_worktree_root = <パス> (local)` を表示する。executor evidence の `local_config_overrides` には記録しない（記録するとスキーマの変更が要り、run の成果物に影響しない値のため）。

### 5.2. 確かめたこと

- `tests/src/register/sync-worktree-root.integration.test.ts`: 両ブランチの worktree が設定の下に作られロックは共通ディレクトリに残る／`register branch-merge` 相当と `register branch-push` が動く／配る pre-commit の入口が主の作業ツリーの道具で動く／既存の worktree を使い続け、`git worktree remove` の後に新しい置き場へ作り直し、checkout が 1 か所だけ／`branch-push` が古い置き場を案内する／主の作業ツリーの中の置き場を拒否する。
- `tests/src/shared/local-config.test.ts`: 絶対パスを受け付ける、相対パス・空・数値を拒否する、`config show` に表示する。
- 既存の `tests/src/register/`・`tests/src/shared/local-config.integration.test.ts`・`tests/templates/lefthook` の統合テストも通った。

### 5.3. 本物の環境の測定（統合後にオーケストレーターが測る）

置き場を変える前は 2026-11-30 に 1 件 33〜42 秒だった。変えた後の測定は、保護された `.specdojo/specdojo.local.config.json` を書き、本物の登録簿へ記帳・push する必要があるため executor では行わない。統合の後にオーケストレーターが本物の環境（Dev Container の bind mount の上の prj-0001）で次の手順で測り、この節に書く。

1. prj-0001 の主の作業ツリーの `.specdojo/specdojo.local.config.json` に `"sync_worktree_root": "/home/node/.cache/specdojo-sync"` を足す（コンテナの中で bind mount の外のディレクトリ）。
2. 登録簿運用ガイドの手順で、`project/prj-0001/sync/register` と `project/prj-0001/sync/exec-events` の古い専用 worktree を `git worktree remove` で消す。
3. `time npx specdojo register update ... --commit` を数件流し、初回（worktree の作成を含む）と 2 件目以降を分けて書く。

### 5.4. CHANGELOG に書く事項

- 区分: Added
- 行の文案: `.specdojo/specdojo.local.config.json` の `sync_worktree_root` で、登録簿・exec-events の専用ブランチの専用 worktree をコンテナの中など速い場所へ置けるようにした。ロックは Git 共通ディレクトリに残り、既存の worktree は `git worktree remove` するまで使い続ける。`register branch-push` は古い置き場の worktree に移し方を添える（PJR-P05C）。

### 5.5. 申し送り

- 本物の環境の測定（作業内容の 5）は統合の後にオーケストレーターが行う。手順は「本物の環境の測定（統合後にオーケストレーターが測る）」を参照。
- prj-0001 で置き場を変える案: 主の作業ツリーの `.specdojo/specdojo.local.config.json` に `"sync_worktree_root": "/home/node/.cache/specdojo-sync"` を足す。保護された設定のため executor は変えていない。コンテナを作り直すと置き場は消えるが、次の同期がブランチから作り直す。

## 6. 関連ドキュメント

- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]: ローカル設定の `sync_worktree_root` と「同期ブランチの専用 worktree の置き場」を追加した。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 置き場を移す手順を追加した。
- [[specdojo:command-reference|コマンドリファレンス]]: `register branch-push` の置き場の説明を直した。
