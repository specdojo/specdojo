---
specdojo:
  id: prj-0001:pjr-4efh-register-commit-slow-investigation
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
  registered_at: "2026-11-28T14:35:56Z"
  due_on: "2026-12-07"
  completed_at: "2026-11-30T12:29:02Z"
  conclusion: 記帳 1 件が遅い原因（hook の作り直し、status の回数、bind mount の上のファイル操作、ロックの待ち）を調べ、案を 25TB・00EK・XRR7 で入れた
---

# PJR-4EFH register の記帳の --commit が 1 件に 1 分前後かかる原因を調べる

## 1. 概要

register update/close --commit が 1 件に 50〜90 秒かかる。時間の内訳を測り、原因と短くする案をまとめる（調査のみ）

## 2. 入力

- indie の指摘（2026-11-28）: register の起票・記帳に時間がかかりすぎる
- 観測（2026-11-28 23:15〜23:26 JST）: 専用ブランチ project/prj-0001/sync/register への commit の間隔が、連続した register update --commit 1 件ごとに約 47〜90 秒だった。1 件（PJR-6V26 の update）はシェルの 120 秒の時間切れを超えた
- 出力には、1 件の記帳ごとに専用ブランチの worktree で pjr-index などの生成物の一式を作り直す Generated の行が並ぶ
- 担当・期限は未定（indie が朝に決める）

## 3. 完了条件

- `register add` / `update` / `close` を `--commit` 付きで、`register_sync` を有効にした prj-0001 で流したときの時間の内訳を測り、個票の対応結果に表で書く。少なくとも次の段を分ける。
  - lifecycle の枠の取得と待ち
  - 専用ブランチの worktree の同期
  - 個票とイベントの書き込み
  - `register build`（生成物の作り直し）
  - commit の hook（lefthook の各段）
  - 専用ブランチの push
- 測り方（使ったコマンドと回数）を個票の対応結果に書き、ほかの人が同じ手順で測り直せるようにする。測るために作った項目は、測り終えたら reject などで片づける。
- 長くかかる段ごとに、原因と短くする案（例: 変わった項目に関わる生成物だけ作り直す、hook で検査する範囲を絞る、push をまとめる）を書き、案ごとの効果の見込みと影響を個票の対応結果に書く。
- この項目ではコードと設定を変えない（調査のみ）。直す作業は、案ごとに `--from` でこの項目を指した todo の案として個票の対応結果に書き、起票は indie の判断を待つ。
- 保護された設定（`lefthook.yml`・`.specdojo/`・`package.json` など）に関わる案は、案として書くだけにする。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、「なし」と書く。
- `npm run -s lint:md` を通し、親の検証を通す。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                 | 担当  | 状態 | メモ                                                                                                                                  |
| --- | ------------------------------------ | ----- | ---- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 担当と期限を決める                   | indie | done | indie が担当 DEV・期限 2026-12-07 を決め、案 1・3・4 を選んだ（2026-11-29）。25TB・00EK・XRR7 で入り、M1SQ・NTWB・8AT2・P05C で続けた |
| 2   | 記帳の時間の内訳を測る               | DEV   | done | 専用ブランチの worktree で段ごとに測った。通しの計測は人が流す（対応結果「通しの測り直し」）                                          |
| 3   | 長い段の原因と短くする案をまとめる   | DEV   | done | 原因 4 つと案 5 つを対応結果に書いた                                                                                                  |
| 4   | 案から直す todo を起票するかを決める | indie | done | 案 1・3・4 を 25TB・00EK・XRR7 として起票して流した。続きは 8AT2・P05C                                                                |

## 5. 対応結果

### 5.1. 決めたこと

- `register add` / `update` / `close` の `--commit` を通しで流す計測はしなかった。executor の sandbox では、clone と、本体リポジトリの `.git`（専用ブランチの worktree はこの中にある）への書き込みと、GitHub への push ができない。本物の登録簿へ測定用の項目を起票して push するのも、調査を超えた副作用になる。
- 代わりに、実際の専用ブランチの worktree（`.git/specdojo/sync/register/58dcb83dc5fcd08e/worktree`）で、各段が行うのと同じ処理を書き込みなしで 1 つずつ測った。1 件で各処理を何回行うかはコードから数え、合計を見積もった。書き込みを伴う fetch・pull・commit・push は測れないため、推定と明記した。
- 測定用の項目は作っていないので、片づける項目はない。

### 5.2. 測り方

- 日時と環境: 2026-11-29 13:00〜13:15 JST、16 コア。load average は 2.9〜5.3 で、ほかの run が並行していた。
- 測る場所: 専用ブランチの worktree と、比較用の ext4 の worktree（`worktrees/prj-0001-PJR-4EFH`）。cwd を指定して `sh -c` を流し、経過時間を出す小さな Node のスクリプトを使った。
- 生成物の作り直しは、`rebuildRegisterViews` と同じ関数（`validateRegisterItemDocs`・`validateDerivedFromDocs`・`validateRegisterDependencyDocs`・`validateRegisterEventDocs`・`generateDerivedViewFiles`）と、記帳で使う `loadRegisterItems` を、cwd を測る worktree にして tsx から呼んだ。ファイルは書かない。
- hook の並列は、lefthook の `parallel: true` と同じく、下のコマンドを同時に起動して全体の時間を測った。`index build` の出力は `--output` で測る側の `tmp/` へ向けた。
- 回数は表の各行に書いた。

```sh
git --no-optional-locks status --porcelain=v1 -z --untracked-files=all
git ls-remote origin refs/heads/project/prj-0001/sync/register
npx tsx src/specdojo.ts index build --output <scratch>/doc-index.json
node --import tsx tools/catalog-validate-if-configured.mjs
npx prettier --check <ticket> && node packages/docs-lint/bin/specdojo-docs-lint.js markdownlint <ticket>
node tools/check-evidence-secrets.mjs --staged
npx specdojo --version
```

### 5.3. 時間の内訳

専用ブランチの worktree はホストの bind mount（`fakeowner`）に、比較用の worktree は VM の ext4 にある。

| 段                                 | 中で行うこと                                          | 専用ブランチの worktree                             | ext4 の worktree        | 根拠                                                                                                |
| ---------------------------------- | ----------------------------------------------------- | --------------------------------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------- |
| CLI の起動                         | `npx specdojo`                                        | 0.85〜0.95 s（3 回）                                | -                       | 実測                                                                                                |
| lifecycle の枠の取得と待ち         | register sync のロックと lifecycle のロック           | 待ちが無ければ 1 s 未満                             | -                       | 未実測。観測の時間帯に exec-events の専用ブランチへの書き込みは無く、取り合った形跡は無い           |
| 専用ブランチの worktree の同期     | fetch・`assertClean`（status 1 回）・`pull --rebase`  | 約 3.5〜5 s（推定）                                 | -                       | status 1.30〜1.49 s（3 回）、remote への往復 0.38〜0.41 s（3 回）。fetch と pull は書き込むため推定 |
| 個票とイベントの書き込み           | status 1 回・項目の読み込み・個票とイベントの書き込み | 約 2.3〜2.5 s                                       | -                       | 項目の読み込み 0.84〜1.03 s（2 回）と status                                                        |
| `register build`（CLI の中）       | 検証 4 つと生成物 12 件の作り直し                     | 4.5〜5.0 s（3 回）                                  | 2.9〜3.2 s（3 回）      | 実測（書き込みを除く）                                                                              |
| commit の git の処理               | status 2 回・`commit --only` の一時 index             | 約 4 s（推定）                                      | -                       | status 1 回 1.3〜1.5 s                                                                              |
| commit の hook（並列の全体）       | pre-commit の各段と commit-msg                        | 11.7〜16.3 s（2 回）                                | 5.9 s（1 回）           | 実測。下の各段の最も長いものが全体になる                                                            |
| hook: `index-build`                | docs 全体の索引を作り直す                             | 並列 11.7〜16.3 s（2 回）、単独 5.9〜19.0 s（3 回） | 単独 1.4〜1.5 s（4 回） | 実測                                                                                                |
| hook: `register-build`             | 登録簿の生成物を作り直す                              | 並列 10.1〜12.7 s（2 回、書き込みを除いた同じ処理） | 単独 5.9〜6.5 s（5 回） | 実測                                                                                                |
| hook: `catalog-validate`           | catalog 全体を検査する                                | 並列 10.6〜13.9 s（2 回）、単独 5.5〜9.2 s（3 回）  | 単独 1.1〜1.2 s（4 回） | 実測                                                                                                |
| hook: `markdown`                   | prettier と markdownlint など（個票 1 件）            | 0.45〜0.58 s（2 回）                                | 0.41 s（1 回）          | 実測                                                                                                |
| hook: `evidence-secret-scan`       | staged の実行記録の検査                               | 0.07〜0.08 s（2 回）                                | 0.05 s（1 回）          | 実測                                                                                                |
| hook: `git-lock-warning` ほか 1 つ | `git-lock-warning` と `register-branch-guard`         | 0 s                                                 | -                       | 専用ブランチの worktree に `dist/` が無いため飛ぶ（`lefthook.yml` から）                            |
| hook: `commitlint`                 | commit message の検査                                 | 1 s 未満（推定）                                    | -                       | 起動（`--version`）0.27 s                                                                           |
| 専用ブランチの push                | `assertClean`（status 1 回）・push・pre-push          | 約 2.5〜3.5 s（推定）                               | -                       | pre-push の tsx の検査 2 つは `node_modules/tsx` が無いため飛ぶ（`tools/check-*-push.mjs` から）    |
| 合計                               | -                                                     | 約 32〜38 s（推定）                                 | 約 15 s（推定）         | 上の行の和                                                                                          |

### 5.4. 観測との差

- 専用ブランチの reflog では、2026-11-28 23:20:46 から 23:25:56 までの commit の間隔は 47〜90 s だった。この間隔には、オーケストレーターが次のコマンドを出すまでの時間も入るので、コマンドの所要時間そのものではない。
- 120 s を超えた PJR-6V26 の update は、この内訳では説明できない。hook は単独でも 5.9〜19.0 s とばらつきが大きく、ホストの mount の負荷で伸びた可能性があるが、確かめていない。下の「通しの測り直し」で確かめる。

### 5.5. 原因

1. 専用ブランチの worktree は本体リポジトリの `.git` の中にあり、ホストの bind mount に載っている。ファイルを多く読む段は ext4 より遅い。status は約 20 倍、`index-build` は約 4〜11 倍、`catalog-validate` は約 5〜12 倍、生成物の作り直しは約 1.5 倍かかった。
2. 個票 1 件の commit でも、hook が全体を作り直して検査する。`index-build` が作る索引は専用ブランチでは使わない。`register-build` は、CLI が commit の直前に済ませた作り直しの繰り返しになる。`catalog-validate` は glob の `docs/ja/projects/**` に個票が当たって起動する。この 3 つが hook の時間の 95% 以上を占める。
3. 1 件ごとに、status にあたる全体の走査を約 7 回行う（1 回 1.3〜1.5 s）。
4. `register update` の `--section` は 1 回に 1 章しか書けない。同じ項目の章を続けて書くと、上の処理を章ごとに繰り返す。観測の時間帯の直前では、PJR-DM1N の 4 章が 4 回の commit になっていた。

### 5.6. 短くする案

| 案  | 内容                                                                                                                                                         | 効果の見込み                                                      | 影響                                                                                                                                | 保護された設定                                   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 1   | 専用ブランチの commit では `index-build`・`register-build`・`catalog-validate` を飛ばす（lefthook の `skip` の `ref`、または glob から個票とイベントを外す） | 1 件 11〜16 s 短くなる（hook の全体が約 0.6 s になる）            | 個票の検証は CLI が commit の前に行うので失われない。catalog の検査が個票を読むかは起票の時に確かめる。develop の commit は今のまま | `lefthook.yml`（案として書くだけ）               |
| 2   | 専用ブランチの worktree を ext4 の側に置ける設定を足す                                                                                                       | ファイルを読む段が全体に速くなり、合計は推定 32〜38 s から約 15 s | `branchStoragePaths` の変更と既存の worktree の移動が要る。ホストの mount を使わない環境では効果が無い                              | `.specdojo/`・`.devcontainer/`（設定を足す場合） |
| 3   | status の回数を減らす（1 回の結果を使い回す、範囲を専用ブランチの scope に絞る）                                                                             | 1 件 5〜8 s 短くなる（推定）                                      | `assertClean` は scope の外の変更も見つけるために全体を見ている。全体の走査は 1 回残す                                              | なし                                             |
| 4   | `register update` の `--section` と `--section-file` を、`add` と同じく繰り返し指定できるようにする                                                          | 同じ項目へ n 章書くとき、n−1 回分（1 回 約 35 s）短くなる         | update の CLI を広げる（今の書き方はそのまま使える）。運用メモに 1 回でまとめる書き方を足す                                         | なし                                             |
| 5   | 続けて記帳するときは push を後へ回し、最後に `register branch-push` でまとめて送る                                                                           | 1 件 3〜5 s 短くなる（fetch・pull・push の往復）                  | ほかの書き手と競合する窓が広がる。未 push の記帳が残ったときの回復の手順が要る                                                      | なし                                             |

案 1 と案 2 は、どちらも hook の時間を減らすので効果が一部重なる。

### 5.7. 直す todo の案

起票は indie の判断を待つ。起票するときは、各案に `--from PJR-4EFH` を付ける。

- 案 1: 専用ブランチの commit で、全体を作り直す hook を飛ばす（`lefthook.yml` の変更なので indie が承認する）。
- 案 2: 専用ブランチの worktree の置き場を設定で変えられるようにする。
- 案 3: register の `--commit` が行う全体の status の回数を減らす。
- 案 4: `register update` で複数の章を 1 回で書けるようにする。
- 案 5: 続けて記帳するときの push をまとめる。

### 5.8. 通しの測り直し

人がホストの側で、本体リポジトリ（develop）から次を流す。git の子プロセスと hook の時間は `GIT_TRACE2_PERF` に、lefthook の段ごとの時間はその出力に残る。1 回の測定で add・update・reject を 1 回ずつ流し、測定用の項目は reject で片づける。`PJR-XXXX` は add が出した ID に置き換える。

```sh
GIT_TRACE2_PERF=/tmp/pjr4efh-add.trace time npx specdojo register add --project prj-0001 --type todo --title "PJR-4EFH の測定用の項目" --commit
GIT_TRACE2_PERF=/tmp/pjr4efh-update.trace time npx specdojo register update --project prj-0001 --id PJR-XXXX --priority low --commit
GIT_TRACE2_PERF=/tmp/pjr4efh-reject.trace time npx specdojo register reject --project prj-0001 --id PJR-XXXX --conclusion "PJR-4EFH の測定が済んだため" --commit
```

### 5.9. CHANGELOG に書く事項

- なし

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 専用ブランチと `--commit` の運用。
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]: 専用ブランチの位置づけ。
