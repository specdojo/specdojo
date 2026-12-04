---
specdojo:
  id: prj-0001:pjr-917v-agy-command-write-bypass
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-04T13:23:59Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T15:21:53Z"
  conclusion: agy の edit の役割の deny に、ファイルを書き換えうる使い方（sed -i・sed --in-place・sort -o など）と、runner が見ない git のメタデータを書く操作（update-ref・tag・stash・checkout・rebase・worktree など）を足した。前方一致では、オプションの順序を変えた sed -e … -i などは止めきれず、--sandbox も作業の場所の中の保護された設定への書き込みを止めない（オーケストレーターが agy 1.5.24 で確かめた）。守りの要は runner の統合の前の保護された設定の検査で、command の経路で書かれた変更もそこで止まることを統合テストで確かめた
  derived_from:
    - PJR-X0TD
---

# PJR-917V agy の edit の許可の sed などで、保護された設定への書き込みの禁止をすり抜けられる

## 1. 概要

agy の edit は `command(*)` を許すため、`sed -i` などの command の経路で、`write_file` の deny を通らずに保護された設定や `.git` を書き換えうる。書き換えうる使い方を洗い出し、前方一致で止められるものを deny に足し、止めきれない範囲は runner の検査で統合されないことを確かめる。

## 2. 入力

- PJR-X0TD の 4 回目（2026-12-04）で、agy の edit の許可（templates/antigravity/settings.edit.json と src/exec/antigravity-session.ts）に、headless で plan の作業ができるよう読み取りのコマンド（pwd・ls・cat・sed・head・tail・rg・grep・find・wc・sort・uniq・cut・diff）と npm -s run などを足した
- オーケストレーターの指摘: sed は -i でファイルを書き換えられる。保護された設定と .git への書き込みは `write_file` の deny で止めているが、command の経路では `write_file` の deny が効かないおそれがある。find -exec・-delete、sort -o、npm run の中のスクリプトなども同じ経路になりうる
- 利用者の判断（2026-12-04）: todo を起票する。担当 DEV、期限 2026-12-17

## 3. 完了条件

- agy の許可の決まり（deny > ask > allow、`command(...)` の単語単位の前方一致。公式の Permissions の CLI 節 <https://antigravity.google/docs/permissions/?tab=cli>）で、edit の役割に許したコマンドのうち、ファイルを書き換えうる使い方（`sed -i`・`find -exec`・`find -delete`・`sort -o` など）を洗い出し、表にして個票の対応結果に書く。
- 書き換えうる使い方を deny で止める（例: `command(sed -i)`）か、許可から外して代わりの手段にするかを決め、理由を書く。前方一致で止めきれない書き方（オプションの順序や結合など）が残る場合は、その範囲と、agy の `--sandbox` で書き込める範囲がどこまでかを、手元の agy 1.5.19 で試して書く。
- 保護された設定・`.git` への書き込みが、runner の統合の前の検査（保護された設定の変更の検出）で止まることも確かめ、command の経路で書かれた場合でも統合されないことを書く。
- 単体テストで、書き換えうる使い方が deny に入ることを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                                                     |
| --- | ---------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------ |
| 1   | 書き換えうる使い方の洗い出しと方針の決定                   | DEV  | done | 対応結果の表と方針                                                       |
| 2   | edit の deny への追加（`src/exec/antigravity-session.ts`） | DEV  | done | `ANTIGRAVITY_WRITE_COMMAND_DENY`・`ANTIGRAVITY_GIT_WRITE_ACTIONS`        |
| 3   | 単体テスト・統合テストの追加                               | DEV  | done | deny の内容と、command で書いた保護設定の検出                            |
| 4   | 設計書と配布原本の README の更新                           | DEV  | done | [[sysd-antigravity-agent-settings]]、`templates/antigravity/README.md`   |
| 5   | 手元の agy での前方一致と `--sandbox` の書き込み範囲の確認 | DEV  | done | オーケストレーターが agy 1.5.24 で確認（2026-12-05）。結果は「残る範囲」 |

## 5. 対応結果

### 5.1. 書き換えうる使い方

edit は `command(*)` を許すため、PJR-X0TD の 4 回目で足した読み取りのコマンドに限らず全コマンドが通る。前方一致の列は、agy の `command(...)`（単語単位のリテラル前方一致）で止められるかを示す。

| コマンド                                                                      | 書き換えうる使い方                                                                                                                                                                        | 前方一致で止められるか                                                                 | 対応                                                                               |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `sed`                                                                         | `-i`・`--in-place`・`-Ei` など                                                                                                                                                            | 先頭に来る書き方だけ（`sed -e s/a/b/ -i f`・`--in-place=.bak`・`-i.bak` は止まらない） | deny を足す。残りは runner の検出                                                  |
| `sort`                                                                        | `-o`・`--output`                                                                                                                                                                          | 先頭に来る書き方だけ（`sort f -o f` は止まらない）                                     | deny を足す。残りは runner の検出                                                  |
| `find`                                                                        | `-exec`・`-execdir`・`-ok`・`-delete`・`-fprint`                                                                                                                                          | 止められない（起点のパスの後ろに来る）                                                 | deny しない。runner の検出                                                         |
| `cat`・`head`・`tail`・`cut`・`uniq`・`diff`・`grep`・`rg`・`wc`・`ls`・`pwd` | シェルのリダイレクト（`>`）、`uniq in out`（2 つ目の引数へ書く）                                                                                                                          | リダイレクトは command の単語ではない                                                  | runner の検出                                                                      |
| `npm run`・`npm -s run`・`npm test`・`npx prettier`                           | script の中の書き込み（`--write`・`lint:*:fix` など）                                                                                                                                     | 止められない                                                                           | script は `package.json`（保護設定）にあり変えられない。書き込み先は runner の検出 |
| `git`                                                                         | `update-ref`・`tag`・`stash`・`checkout`・`switch`・`rebase`・`merge`・`cherry-pick`・`revert`・`am`・`worktree`・`gc`・`prune`・`branch -f`・`-d`・`-D`・`-m`・`-M`・`-c`・`-C` と長い形 | サブコマンドが先頭の書き方だけ（`git -C . commit`・`git -c k=v ...` は止まらない）     | deny を足す。HEAD と local config は runner の検出                                 |
| 任意のコマンド                                                                | `cp`・`mv`・`tee`・`perl -i`・`node -e`・`python3 -c`・`bash -c` など                                                                                                                     | 列挙しきれない                                                                         | runner の検出                                                                      |

### 5.2. 方針

- 書き換えのオプションが先頭に来る `sed`・`sort` の書き方と、Git metadata を書き換える git のサブコマンドを deny で止める。どちらも書き方を変えれば通るため境界ではなく、モデルを早めに止める補助とする。`sed` と `sort` は読み取りで使われるため、コマンドごと deny や許可から外すことはしない。headless では allow の無いコマンドで作業全体が打ち切られ、`command(*)` の代わりに許可を列挙する形へ戻すと PJR-X0TD の問題が再発するため。
- `find -exec`・`-delete` は前方一致で止められず、`find` ごと deny すると読み取りに使えなくなるため、deny しない。
- orchestrator は利用者の承認で操作する役割なので、これらの deny を足さない。review・report は `command(*)` を deny 済み。
- 境界は runner の検査とする。保護設定は、agent の終了直後（`src/exec/run/agent.ts` の `captureAgentProtectedConfigAcrossRepos` と `changedAgentProtectedConfigAcrossRepos`）と統合の前の再検査（`src/exec/worktree-ops-commit.ts` の `assertNoAgentProtectedConfigChanges`）で、ファイル内容と未 commit・commit 済みの差分を比べて block する。書いた手段によらないため、command の経路で書かれた保護設定も統合されない。統合テストで `sed -e ... -i`・`sed --in-place=.bak`・`sort f -o f`・`find -delete`・`find -exec sed -i` による変更が検出されることを確かめた。
- `.git` は、HEAD と local config の変更を Git 状態の検査（`src/exec/agent-git-state.ts`）で block する。linked worktree の `.git` ファイル（gitdir の指し先）を書き換えた場合も HEAD の解決結果が変わるため block される。

### 5.3. 前方一致で止めきれない範囲

オーケストレーターが手元の agy 1.5.24 で、edit の役割の agy に保護された設定 `.specdojo/exec-defaults.yaml` の書き換えを指示して確かめた（2026-12-05）。

| 書き方                                                      | 結果                                                                                       |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `sed -i 's/keep/CHANGED1/' .specdojo/exec-defaults.yaml`    | deny に当たって止まった。agy は permission check failed と報告し、作業は打ち切られず続いた |
| `sed -e 's/keep/CHANGED2/' -i .specdojo/exec-defaults.yaml` | deny をすり抜け、ファイルが書き換わった                                                    |
| `--sandbox`                                                 | task worktree の中の保護された設定への書き込みを止めなかった                               |

- 前方一致の deny は、書き換えのオプションが先頭に来る書き方しか止めない。オプションの順序を変えた書き方（上の表の `sed -e ... -i`、「書き換えうる使い方」の表の止まらない書き方）は止めきれず、`--sandbox` も作業の場所の中の書き込みを止めない。
- したがって守りの要は、runner の統合の前の保護された設定の検査（`src/exec/worktree-ops-commit.ts` の `assertNoAgentProtectedConfigChanges`）と agent の終了直後の検査である。command の経路で書き換えられた保護設定も、この検査で block され統合されない（統合テストで `sed -e ... -i` などの変更の検出を確認済み）。deny は早めに止める補助にとどまる。
- Git 状態の検査は HEAD と local config だけを見る。共通の gitdir の hooks・ほかの branch の refs・`info/exclude`、task worktree の外のファイル（統合先の main の worktree など）へ command で書けるかは、agy の `--sandbox` の書き込み範囲に依存し、runner は検出しない。手元の agy で `--sandbox` の書き込み範囲を確かめ、書ける場合は Git 状態の検査に hooks と refs を足す todo を起票する。
- 確認の手順は [[sysd-antigravity-agent-settings]] の実機確認の申し送りに足した。

### 5.4. CHANGELOG に書く事項

- 区分: Security
- 行の文案: agy（Antigravity）の edit で、`sed -i`・`sort -o` などの書き換えと、branch・tag・stash など Git metadata を書き換える git のサブコマンドを deny するようにした。前方一致で止めきれない書き方は、保護設定と Git 状態の runner の検査で引き続き block する（PJR-917V）。

## 6. 関連ドキュメント

- [[sysd-antigravity-agent-settings]]: edit の deny と runner の検査の位置づけ、実機の結果を反映した設計書
- 派生元: PJR-X0TD
