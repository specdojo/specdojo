---
specdojo:
  id: prj-0001:pjr-qj33-sync-branch-refresh-from-develop
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-30T11:17:55Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-30T12:53:21Z"
  conclusion: specdojo register branch-refresh で、専用ブランチへ統合ブランチを取り込めるようにし、取り込んだ merge を専用ブランチの検査で許すようにした
---

# PJR-QJ33 登録簿の専用ブランチへ統合ブランチの新しい内容を取り込めるようにする

## 1. 概要

専用ブランチは develop へ取り込むだけで develop の変更が入らず、workflow や設定のファイルが古いままになる。2026-11-30 の CI の変更も専用ブランチに届かず、記帳の push で CI が動き続けている。develop を専用ブランチへ取り込む手順を足す

## 2. 入力

- オーケストレーターの観測（2026-11-30）: CI の変更（d8092a54e0）を develop へ push した後も、project/prj-0001/sync/register は古い workflow のままで、記帳の push で workflow が動いた。専用ブランチに develop を取り込む決まった手順がない
- indie の選択（2026-11-30）: 案 A（取り込みの手順をコマンドに足し、取り込んだ merge を検査で許す）。担当 DEV・期限 2026-12-10 は提案どおり

## 3. 完了条件

- 登録簿の専用ブランチ（`sync` の register・exec-events、互換の `register_sync`）へ、統合ブランチ（develop）の新しい内容を取り込む手順を specdojo のコマンドに足す。コマンドの形（`register branch-push` に指定を足す、新しいサブコマンドにするなど）は executor が決め、理由を書く。取り込みと push は、専用ブランチのロックの中で行う。
- 取り込んだ merge の commit は、専用ブランチの検査（`register branch-check`・pre-commit の `register-branch-guard`・pre-push）で、範囲の外の変更として止めないようにする。統合ブランチにある commit の取り込みだけを許し、専用ブランチの上で登録簿の外のファイルを変える commit は今までどおり止める。
- 取り込みの後に `register branch-merge` で develop へ戻したとき、余計な差が出ないことを確かめる。
- 単体テストまたは統合テストで、取り込み・検査の許し方・止める場合・`branch-merge` の往復を確かめる。
- prj-0001 で、取り込みの後に専用ブランチの workflow のファイルが develop と同じになり、記帳の push で CI が動かないことを、統合の後にオーケストレーターが確かめる手順を書く。
- 登録簿運用ガイドとコマンドリファレンスの記述を直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                   | 担当               | 状態 | メモ                                                                                                                            |
| --- | ---------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 取り込みのコマンド `register branch-refresh` を足す                    | DEV                | done | `src/register/branch-refresh.ts`・`src/register/branch-commands.ts`。ロックの中で記帳を公開してから merge・push する            |
| 2   | `register branch-check` で取り込みの merge と develop の commit を許す | DEV                | done | `src/register/push-check.ts`。pre-push と CI も同じ関数を通る                                                                   |
| 3   | 取り込み・許し方・止める場合・`branch-merge` の往復の統合テストを足す  | DEV                | done | `tests/src/register/register-branch-refresh.integration.test.ts`（10 件）                                                       |
| 4   | 登録簿運用ガイドとコマンドリファレンスを直す                           | DEV                | done | 取り込みの手順・検査の許し方・手で merge しない注意                                                                             |
| 5   | prj-0001 で取り込みの後の workflow と CI を確かめる                    | オーケストレーター | open | executor では実行できない（統合と `dist` の作り直しの後に実リモートへ push して確かめるため）。手順は「統合の後に確かめる手順」 |

## 5. 対応結果

### 5.1. 実施内容

- コマンドの形は新しいサブコマンド `specdojo register branch-refresh --project <project-id> [--sync <kind>] [--dry-run]` にした。理由: `register branch-push` は記帳の commit だけを push するコマンドで、develop の commit を載せる取り込みを混ぜると `--dry-run` の表示と止まる条件が読みにくくなるため。`--sync` の扱い・ブランチの順・止まり方は `register branch-push` と同じにし、ブランチを順に処理する部分（`forEachSyncBranch`）を共通にした。
- `register branch-refresh` は専用ブランチのロック（`inRegisterBranchLock`。ブランチのロックと共通のロック）の中で、手元の記帳を `register branch-push` と同じ処理で公開し、リモートの統合ブランチを `+refs/heads/<integration_branch>:refs/remotes/<remote>/<integration_branch>` で fetch し、含んでいなければ `--no-ff` で merge（件名 `chore(register): merge <integration_branch> into <sync-branch>`）し、`register branch-check` と同じ検査を流して push する。検査の違反・push の拒否では merge を `git reset --keep` で手元から外して止まる。push の拒否で `pull --rebase` しないのは、取り込みの merge を平らにして develop の commit を作り直してしまうため。
- 検査（`checkRegisterPush` の範囲の検査）は、リモート追跡の統合ブランチにある commit を調べず、親が 2 つで 2 つ目の親がそこにある merge を 2 つ目の親との差で調べるようにした。merge で範囲の外を develop と違う内容にすると違反になる。統合ブランチに無い commit の merge と、専用ブランチの上で範囲の外を変える commit は今までどおり止まる。pre-push（`tools/check-register-push.mjs`）と CI（`check-register-push.yml`）はこの関数を通るため、変更は要らなかった。
- pre-commit の `register-branch-guard` は専用ブランチの上では違反を出さず、`git merge` は pre-commit を起動しないため、変更は要らなかった。
- 専用 worktree の同期の検査（`assertOutgoingCommits`）は変えず、取り込みの merge を未公開のまま手元に残さない作りにした。残ると次の同期の `pull --rebase` が merge を平らにするため、未公開の取り込みは今までどおり止める。
- 往復: 取り込みの merge は範囲の外が develop と同じになるため、`register branch-merge` の差は記帳だけになることを統合テストで確かめた。手元の develop がリモートの develop より古いと差に develop の変更が出て `branch-merge` が止まるため、ガイドに「リモートの develop を更新した後」と書いた。

### 5.2. 成果物

- `src/register/branch-refresh.ts`（新規）、`src/register/branch-push.ts`（共通部分の export と `forEachSyncBranch`）、`src/register/branch-commands.ts`（`branch-refresh` の登録）、`src/register/push-check.ts`（取り込みの許し方）
- `tests/src/register/register-branch-refresh.integration.test.ts`（新規、10 件）
- `docs/ja/specdojo/guides/register-operation-guide.md`、`docs/ja/specdojo/references/command-reference.md`

### 5.3. 統合の後に確かめる手順

統合と `dist` の作り直しの後に、オーケストレーターが prj-0001 で行う。

1. develop をリモートへ push 済みで、`git fetch origin` の後に `git rev-parse project/prj-0001/develop origin/project/prj-0001/develop` の 2 つが同じであることを確かめる。
2. `npx specdojo register branch-refresh --project prj-0001 --dry-run` で、2 本とも `Would take in origin/project/prj-0001/develop` と出て、終了コードが 0 であることを確かめる。
3. 利用者に取り込む範囲を示して承認を得てから、`npx specdojo register branch-refresh --project prj-0001` を実行する（push の先は専用ブランチだけ）。
4. `git diff --stat origin/project/prj-0001/develop origin/project/prj-0001/sync/register -- .github/` が空であることを確かめる。`sync/exec-events` も同じく確かめる。
5. 次の記帳（`register ... --commit`）の push の後に、`gh run list --branch project/prj-0001/sync/register --limit 5` で、専用ブランチの push を契機とする workflow の run が増えていないことを確かめる。
6. `register branch-merge` で develop へ戻し、`git diff --name-only HEAD^1 HEAD` が登録簿とイベントの配下だけであることを確かめる。

### 5.4. 迷った点と決めたこと

- コマンドの形: 新しいサブコマンドにした（理由は実施内容）。
- 許す基準: 手元のリモート追跡の ref（`refs/remotes/<remote>/<integration_branch>`）を正にした。`branch-refresh` が fetch で更新し、CI は `fetch-depth: 0` で持つ。pre-push で ref が古いときは取り込みが止まる側に倒れる。
- 残る弱さ: `register branch-guard --range` は専用ブランチから辿れる commit を飛ばすため、取り込んだ develop の commit も飛ばす。それらはリモートの develop に入った時点で develop の検査を通っている前提とした。現在 `--range` は hook に置かれていない。

### 5.5. CHANGELOG に書く事項

- 区分: Added
- 文案: `register branch-refresh` を追加。リモートの統合ブランチを登録簿の専用ブランチ（`sync` の register・exec-events、互換の `register_sync`）へ `--no-ff` で取り込んで push し、develop で変えた workflow や設定を専用ブランチへ届けます。`register branch-check` と pre-push の検査は、この取り込みの merge と統合ブランチの commit を許します（PJR-QJ33）。

### 5.6. 保護された設定

- `.specdojo/`・`lefthook.yml`・`package.json`・workflow は変えていない。変更の案はない。

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 取り込みの手順を足した。
- [[specdojo:command-reference|CLI コマンドリファレンス]]: `register branch-refresh` と `register branch-check` の許し方を足した。
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]: 専用ブランチの一方向の取り込みの前提（本文は変えていない）。
