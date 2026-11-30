---
specdojo:
  id: prj-0001:pjr-8at2-register-speed-lock-batch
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
  registered_at: "2026-11-29T23:04:03Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-30T01:15:04Z"
  conclusion: 同期のロックを専用ブランチごとに分け、状態遷移の --id を複数にして 1 回の commit と push でまとめて記帳できるようにし、一覧の作り直しを commit の前の 1 回にまとめた
  derived_from:
    - PJR-4EFH
---

# PJR-8AT2 register の記帳を、ロックを分けることと複数の項目をまとめることでさらに速くする

## 1. 概要

00EK・XRR7・25TB・M1SQ の後も、run の統合と重なったときのロックの待ちと、1 件ごとの commit と push が残る。内訳を測り直し、ロックを分ける・複数の項目をまとめて記帳する、などで速くする

## 2. 入力

- indie の依頼（2026-11-30）: 他に register を高速化する対策はないか。オーケストレーターの案 1〜5 のうち推奨（測り直してから 1・2 を先に）で進める
- オーケストレーターの観測（2026-11-29）: run の統合と重なった記帳で、commit の前に約 2 分待った。13 件の close では 1 件ごとに約 40 秒かかった
- 担当 DEV・期限 2026-12-10 は推奨で、indie が承認した

## 3. 完了条件

- 今の `register ... --commit` の 1 件の時間を、PJR-4EFH と同じ測り方（`GIT_TRACE2_PERF` と経過時間）で、run が動いていないときと、run の統合と重なったときの 2 つで測り直し、内訳（ロックの待ち・hook・status・一覧の作り直し・push・ファイルの操作）を個票の対応結果に表で書く。
- 次の 2 つを実装する。1 つ目は、登録簿の専用ブランチへの記帳が、run の統合と同じロックを待たないようにすること（専用ブランチは develop を触らないため）。分けても安全な理由と、同じロックが要る場面（develop への取り込みなど）を書く。2 つ目は、複数の項目の同じ種類の記帳（例: 複数の ID の close）を 1 回の commit と 1 回の push で行えるようにすること。コマンドの形は executor が決める。
- 次の 3 つは、測った内訳で効き目が大きいものだけを実装し、残りは案として個票の対応結果に書く。push を後にまとめる（または裏で送る）、専用 worktree の置き場を設定で変えられるようにする、一覧の作り直しを変わった項目の分だけにする。
- 単体テストまたは統合テストで、ロックを分けても記帳と統合が壊れないこと、まとめた記帳で全件が 1 回の commit に入り、1 件でも失敗すればどれも書かないことを確かめる。
- 実装の後に同じ測り方で測り直し、前後の時間を個票の対応結果に書く。
- コマンドリファレンスと登録簿運用ガイドの記述を直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                        | 担当  | 状態 | メモ                                                                                                     |
| --- | ----------------------------------------------------------- | ----- | ---- | -------------------------------------------------------------------------------------------------------- |
| 1   | 直す前の時間を、run が無いときと統合と重なるときで測る      | DEV   | done | 対応結果「直す前の測定と内訳」                                                                           |
| 2   | 専用ブランチの記帳が run の統合のロックを待たないようにする | DEV   | done | 同期のロックを専用ブランチごとに分けた                                                                   |
| 3   | 複数の項目の同じ種類の記帳を 1 回の commit と push にする   | DEV   | done | 状態遷移の `--id` を複数にした                                                                           |
| 4   | 任意の 3 案を内訳で選ぶ                                     | DEV   | done | 一覧の作り直しだけを一部実装し、ほかは案にした                                                           |
| 5   | ロックの分離とまとめた記帳をテストで確かめる                | DEV   | done | 対応結果「テスト」                                                                                       |
| 6   | 直した後に同じ測り方で測る                                  | DEV   | done | 対応結果「前後の時間」                                                                                   |
| 7   | コマンドリファレンスと登録簿運用ガイドを直す                | DEV   | done | 両方の `--commit` と同期の節                                                                             |
| 8   | 本物の環境で測り直す                                        | indie | open | executor の sandbox では本体の `.git` への書き込みと GitHub への push ができない。手順は対応結果に書いた |

## 5. 対応結果

### 5.1. 測り方

- 日時と環境: 2026-11-30 08:10〜08:40 JST、16 コア、load average 0.4〜1.4。
- 場所: OS の一時ディレクトリ（ext4）に fixture の repo とローカルの bare remote を作った。登録簿は、この worktree の `controls/project-register`（1,366 ファイル・24 MB）を写した。設定は prj-0001 と同じく `sync.enabled: true` にした。
- 版: 直す前は HEAD（`902c89cb48`）の `src` を `git archive` で取り出したもの、直した後はこの worktree の `src`。どちらも `node --import tsx src/specdojo.ts` で起動した。
- run の統合との重なり: 別のプロセスが exec-events のブランチへ note のイベントを書き続ける。exec-events のブランチの commit だけ、pre-commit の hook で 5 秒待たせた。run の統合が claim・note・complete などのイベントを書くときと同じく、1 件の書き込みごとに同期のロックを 5 秒余り持つ。
- 測った値: 各コマンドの経過時間と、`GIT_TRACE2_EVENT`（`GIT_TRACE2_PERF` と同じ trace2 の JSON 形式）から出した git の各段の時間。git と git の間の空き（JS の処理）は、同じ関数を tsx から呼んで段ごとに測った。
- 回数: 各条件で `register update --priority ... --commit` を 3 回。ほかに `add` 5 回、`start` 5 件の 1 件ずつと、5 件のまとめた記帳を 1 回。
- 測定用のスクリプトは worktree の `tmp/pjr8at2/`（commit しない）に置いた。fixture は測定の後に消したので、本物の登録簿に片づける項目は無い。

### 5.2. 直す前の測定と内訳

`register update --commit` の 1 件の経過時間。

| 条件               | 1 回目  | 2 回目 | 3 回目  |
| ------------------ | ------- | ------ | ------- |
| run が動いていない | 5.95 s  | 6.71 s | 6.65 s  |
| run の統合と重なる | 219.1 s | 31.1 s | 164.5 s |

run が動いていないときの 1 件の内訳（trace2 と関数ごとの測定から）。

| 段                       | 時間      | 中身                                                                                              |
| ------------------------ | --------- | ------------------------------------------------------------------------------------------------- |
| ロックの待ち             | 0 s       | 重なると 25〜213 s（経過時間から run が無いときの約 6 s を引いた値）                              |
| CLI の起動               | 約 0.4 s  | `--version` で 0.35〜0.38 s                                                                       |
| status                   | 約 0.01 s | 全体 2 回・対象だけ 2 回                                                                          |
| fetch・pull・push        | 約 0.03 s | ローカルの remote                                                                                 |
| commit と hook           | 約 0.02 s | fixture には lefthook を入れていない                                                              |
| 項目の読み込み           | 約 0.6 s  | `loadRegisterItems`（記帳の対象を探す）                                                           |
| 項目ごとの一覧の作り直し | 約 0.9 s  | `applyItemUpdate` の中の `writeDerivedViews`                                                      |
| commit の前の作り直し    | 約 3.1 s  | 検証 4 つ（個票 0.05 s・`derived_from` 0.63 s・`depends_on` 0.63 s・イベント 0.90 s）と一覧 0.9 s |
| ファイルの操作・その他   | 約 0.4 s  | 個票とイベントの書き込み、設定の読み込み                                                          |

- 重なったときの待ちは、同期のロックが 1 つしかなかったためである。register の記帳は、exec-events のブランチへの書き込みと同じロック（`.git/specdojo/register/lock`）を取り合っていた。ロックに順番待ちの仕組みが無いため、書き込みを続けるプロセスが取り直し続けると、記帳はいつまでも取れない（219 s の回）。観測の「commit の前に約 2 分」と同じ形である。
- 個票に書いた「run の統合と同じロック」は、調べると root の作業ツリーの `register lifecycle` 枠ではなかった。専用ブランチの記帳は、専用 worktree の中の `execution/exec/.locks/exec-lifecycle` を取っていた。この枠はほかの誰も取らないので待たない。待ちの原因は上の同期のロックだった。
- ローカルの ext4 では git の段が合わせて約 0.1 s で、残りのほとんどは JS の処理だった。一覧の作り直しと検証が 1 件の約 4.6 s を占め、そのうち約 1.8 s は全個票を読み直す処理の繰り返しだった。
- 本物の環境では、専用 worktree がホストの bind mount にあり、PJR-4EFH の測定では status が 1 回 1.3〜1.5 s、hook が約 0.6 s（PJR-25TB・PJR-M1SQ の後）、GitHub との往復が 1 回約 0.4 s かかる。この差は sandbox では測れない（作業内容の 8）。

### 5.3. 実施内容

1. 同期のロックを専用ブランチごとに分けた（`src/shared/register-branch.ts`）。ブランチのロックは `.git/specdojo/sync/<kind>/<key>/lock`（互換の `register_sync` は `.git/specdojo/register/<key>/lock`）に置き、記帳の全体で持つ。今までの `.git/specdojo/register/lock` は、リポジトリに 1 つの共通のロックとして残した。
2. 共通のロックは、元の worktree の `FETCH_HEAD` への fetch と、ブランチと専用 worktree を作る間だけ持つ（`prepareRepositoryMetadata`）。`register branch-push` は最後まで両方を持つ。`register branch-merge`（run の統合の中の取り込みも同じ関数）は、fetch の間だけ共通のロックを持つようにした（`src/shared/register-merge.ts`）。
3. 専用ブランチへの記帳では、`register lifecycle` 枠を取らないようにした（`src/register/register.ts`）。同期が無い project の記帳は今までどおり枠を取る。
4. 状態遷移の `close`・`reject`・`defer`・`reopen`・`start`・`wait`・`review` の `--id` を、繰り返しとカンマ区切りで複数にした（`src/register/transition-commands.ts`）。`--commit` では全項目を 1 回の commit と 1 回の push に入れる。どれかが失敗すると、書いた個票とイベントを HEAD へ戻し、どれも commit しない。
5. `--commit` では、項目ごとの一覧の作り直しを止め、commit の前の 1 回にまとめた（`withDeferredRegisterViews`）。その 1 回の検証と一覧は、個票を 1 回だけ読んで共有する（`withRegisterItemDocsSnapshot`）。
6. コマンドリファレンスと登録簿運用ガイドの `--commit` と同期の節を直した。

### 5.4. ロックを分けても安全な理由と、同じロックが要る場面

- 専用 worktree は専用ブランチごとに別にあり、develop の作業ツリーと index を触らない。同じ専用 worktree へ書くのは、そのブランチのロックを持つ処理だけなので、ブランチごとのロックで記帳が混ざらない。互換の `register_sync` は 1 本のブランチに両方を載せるため、ロックも 1 つのままになる。
- ブランチどうしで共有するものは、元の worktree の `FETCH_HEAD`、ブランチの ref の作成、`git worktree add` だけである。この 3 つは共通のロックで直列のまま残した。`FETCH_HEAD` を 2 本のブランチが同時に書くと、片方が違う commit を自分の remote の先端として読む。
- ロックを取る順は、どこでもブランチ、共通の順にした。共通のロックの中でブランチのロックを取る処理は無いので、取り合いで止まらない。
- root の `register lifecycle` 枠は、root の作業ツリー（develop）へ書く処理を直列にするものである。専用ブランチの記帳は root を書かないので要らない。develop への取り込み（`register branch-merge` と、run の統合の中の取り込み）は develop へ merge の commit を書くので、今までどおりこの枠の中で行う。同期が無い project の `--commit` も develop へ commit するので枠を取る。
- 古い版のプロセスと新しい版が同時に動く間は、古い版は共通のロックだけを長く持つ。新しい版は共通のロックを短く取るので、古い版の記帳と混ざることは無いが、古い版の記帳の間は待つ。

### 5.5. 任意の 3 案の判断

| 案                                   | 判断     | 理由                                                                                                                                                                                                                            |
| ------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 一覧の作り直しを変わった項目の分だけ | 一部実装 | 内訳で最も大きい（1 件の約 4.6 s）。項目ごとの作り直しを止め、全個票の読み直しをまとめた。一覧はどれも全項目を集めるため、変わった項目の分だけの作り直しには、個票の解析の結果を run の間で持ち越す仕組みが要る。残りの案とした |
| push を後にまとめる（裏で送る）      | 案       | ローカルの remote では 0.02 s で、内訳では小さい。まとめた記帳で、複数の項目の push は 1 回になった。後へ回すと、ほかの書き手と競合する窓が広がり、未 push の記帳の回復の手順が要る                                             |
| 専用 worktree の置き場を設定で変える | 案       | bind mount の影響は sandbox では測れない。PJR-4EFH の見込みは 1 件 32〜38 s から約 15 s だったが、PJR-00EK・25TB・M1SQ の後の残りは本物の環境で測ってから決める。設定を足すと `.specdojo/` と `.devcontainer/` を変える         |

残りの案（起票は indie の判断を待つ。起票するときは `--from PJR-8AT2` を付ける）。

- 案 A: 個票の解析の結果を、ファイルの更新時刻と大きさを鍵にして持ち越し、検証と一覧を変わった項目の分だけ作り直す。今の約 3 s のうち、個票の読み込みと解析（約 0.6 s × 3 回分）の大半が減る見込み。
- 案 B: イベントの検証（約 0.9 s）を、変わった項目のイベントファイルだけに絞る。全体の検証は `register build` と CI に残す。
- 案 C: 本物の環境で測り直したうえで、専用 worktree の置き場の設定と、push を後へ回す案を決める。

### 5.6. テスト

- `tests/src/register/sync-lock-batch.integration.test.ts`（新規、6 件）: 別のプロセスが exec-events のブランチの中にいる間に register の記帳が終わること（直す前は、そのプロセスが終わるまで待っていた）。root の `register lifecycle` 枠が取られていても記帳が終わること。同じブランチのロックは今までどおり直列にすること。別のプロセスのイベントの書き込みと register の記帳が重なっても両方のブランチに全件が残り、develop への取り込みが 2 本とも merge すること。2 件の close が 1 回の commit に入り、一覧に両方が出ること。2 件目が失敗すると remote が変わらず、専用 worktree が clean で、1 件目も書かれていないこと。
- `tests/src/register/transition-commands.test.ts`（新規）: `--id` の繰り返しとカンマ区切り、重複と空の拒否。
- `tests/src/register/commit-message.test.ts`: まとめた記帳の既定の commit message と、行の長さの上限。
- 既存の `register-branch.integration.test.ts` の共通のロックを待つテスト 2 件は、イベントの書き込みが共通のロックを短く取るため、そのまま通る。
- sandbox で `tests/src/register` の単体（545 件）と統合（84 件）、`tests/src/exec`・`tests/src/shared`・`tests/src/commands` の統合を流して通った。全件は親の検証で流れる。

### 5.7. 前後の時間

同じ fixture と同じ手順で測った（直した後の値は最終の版）。

| 測定                                      | 直す前            | 直した後     |
| ----------------------------------------- | ----------------- | ------------ |
| `update` 1 件（run が動いていない、3 回） | 5.95〜6.71 s      | 3.86〜4.30 s |
| `update` 1 件（run の統合と重なる、3 回） | 31.1〜219.1 s     | 3.95〜4.30 s |
| `add` 1 件（5 回）                        | 4.96〜7.39 s      | 3.85〜4.98 s |
| 5 件の状態遷移を 1 件ずつ（合計）         | 27.1 s            | 16.5 s       |
| 5 件の状態遷移を 1 回でまとめて           | -（できなかった） | 6.6 s        |

- 重なったときの待ちは無くなり、run が動いていないときと同じ時間になった。ロックの分離だけを入れた途中の版でも、重なったときは 5.93〜6.66 s だった。
- 1 件の約 2 s の短縮は、一覧の作り直しを 1 回にまとめ、個票の読み込みを共有した分である。
- 5 件をまとめると 1 件ずつより約 10 s 短く、commit と push は 1 回になる。本物の環境では 1 件ごとの status・hook・push の往復（PJR-4EFH の測定で 1 件あたり数 s）も 1 回分になる。13 件の close のように件数が多いほど差が大きい。

### 5.8. 本物の環境での測り直し

人がホストの側で、本体リポジトリ（develop）から次を流す（作業内容の 8）。`PJR-XXXX`・`PJR-YYYY` は add が出した ID に置き換え、測り終えたら reject で片づける。run の統合と重なる条件は、`exec run --register` の統合の段の間に同じコマンドを流す。

```sh
GIT_TRACE2_PERF=/tmp/pjr8at2-add.trace time npx specdojo register add --project prj-0001 --type todo --title "PJR-8AT2 の測定用の項目" --commit
GIT_TRACE2_PERF=/tmp/pjr8at2-update.trace time npx specdojo register update --project prj-0001 --id PJR-XXXX --priority low --commit
GIT_TRACE2_PERF=/tmp/pjr8at2-reject.trace time npx specdojo register reject --project prj-0001 --id PJR-XXXX,PJR-YYYY --conclusion "PJR-8AT2 の測定が済んだため" --commit
```

### 5.9. 決めたこと

- まとめた記帳は、オプションが全項目で同じ状態遷移だけにした。`update` は項目ごとに値が違うことが多く、コマンドの形が複雑になるため、対象にしなかった。
- `--id` は繰り返しとカンマ区切りの両方を受け付けた。13 件の close のような使い方で、1 つの値に並べて書けるようにするためである。
- `--commit` で 1 件でも失敗したときは、1 件だけの記帳でも書いた個票とイベントを HEAD へ戻すようにした。対象は書く前に clean だと確かめているので、戻しても他の変更を消さない。commit や hook の失敗のときは、今までどおり書いたまま残す（全項目が同じ状態で残る）。
- `--commit` が無いときは、まとめた記帳も指定の順に書き、最初の失敗で止める。git の状態に頼れないので、戻さない。
- `--commit` で項目ごとの一覧の作り直しを止めたため、`Generated:` の行は出なくなった。
- 測定は、本物の環境で測れないため、本物の登録簿を写した fixture で行った。保護された設定は変えていない。変える案も無い。

### 5.10. CHANGELOG に書く事項

- 区分: Changed
  - 文案: 登録簿の専用ブランチへの `register ... --commit` が、run の統合が書く exec-events のブランチの記帳と、root の作業ツリーの `register lifecycle` 枠を待たなくなった。同期のロックを専用ブランチごとに分けた。
  - 文案: `register ... --commit` で、派生ビューの作り直しを commit の前の 1 回にまとめ、検証と派生ビューで個票の読み込みを共有するようにした。
- 区分: Added
  - 文案: 状態遷移コマンド（`close`・`reject`・`defer`・`reopen`・`start`・`wait`・`review`）の `--id` が複数の ID を受け取るようになった。`--commit` では全項目を 1 回の commit と push にまとめ、1 件でも失敗すればどれも書かない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4efh-register-commit-slow-investigation|PJR-4EFH register の記帳の --commit が 1 件に 1 分前後かかる原因を調べる]]: 測り方と案の元。
- [[prj-0001:pjr-00ek-register-commit-fewer-status|PJR-00EK 記帳の commit で git の status を取り直す回数を減らす]]: 前の対策。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 専用ブランチと `--commit` の運用（今回直した）。
- [[specdojo:command-reference|コマンドリファレンス]]: `--commit` と状態遷移の `--id`（今回直した）。
