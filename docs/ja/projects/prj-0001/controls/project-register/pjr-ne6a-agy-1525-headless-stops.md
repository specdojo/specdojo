---
specdojo:
  id: prj-0001:pjr-ne6a-agy-1525-headless-stops
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T11:25:24Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T13:07:21Z"
  conclusion: agy 1.5.25 の --sandbox が Dev Container の中で /proc を mount できずコマンドの起動が失敗していた。specdojo agent launch が起動の前に sandbox が使えるかを判定し、使えない環境では --sandbox を外して起動し、理由を標準エラーと実行の記録に残すようにした
  derived_from:
    - PJR-FWBW
    - PJR-CX0J
---

# PJR-NE6A agy 1.5.25 の headless の executor が、読み取りの拒否と sandbox の接続の切断で仕上げずに止まる

## 1. 課題内容

agy が 1.5.24 から 1.5.25 へ自動で更新された後、executor の run が 2 件続けて止まった（FWBW は ReadFile が headless で自動拒否され出力なし、CX0J は sandbox のサーバーとの接続が切れてコマンドを起動できず未完了）。原因を特定し、specdojo が渡す許可・起動の仕方で直すか、上流へ報告する

## 2. 入力

- 利用者の判断（2026-12-05）: agy の executor が仕上げずに止まる原因を調べる issue を起票する。担当は DEV、期限は 12/17。当面 agy の executor は止め、codex と claude で回す
- オーケストレーターの調べ（2026-12-05）: agy は 2026-12-05 18:06 JST に 1.5.25 へ自動で更新された（それまでのログは 1.5.24）。更新の前の agy の executor の run 8 件（X0TD・SGPK×2・5BPK・GYAW・B3BV・VZPF・QX7H）はすべて成功し、更新の後の 2 件（FWBW の carbon、CX0J の neon）はどちらも止まった
- FWBW の止まり方: executor の stderr は jetski: no output produced — a tool required the `"read_file"` permission that headless mode cannot prompt for, so it was auto-denied。cli.log（`~/.gemini/antigravity-cli/log/cli-20261205_195550.log`）に「Print mode: soft-denying tool confirmation "ReadFile" at step 63」が 1 行あり、拒否された対象のパスはログに出ていない
- CX0J の止まり方: executor は「`run_command` がすべて connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer で失敗」と報告し、ファイルの書き換えはしたが検査を流せず未完了で終わった
- cli.log の比較: 「Print mode: enabling terminal sandbox for this session」と「sbox: mount proc: operation not permitted」は更新の前（1.5.24、成功した run）にも出ていた（Dev Container の中で sandbox が /proc を mount できない）。soft-deny は更新の後の 1 件だけ。ほかに「unknown extension: relativeworktrees」で git の監視を始められない誤りも出ている
- agy changelog の手がかり: 1.5.24 に「non-strict の CLI のモードが .env・.git・.vscode・~/.gemini などの保護された場所の読み書きの保護を素通りしていたのを直した」。1.5.25 には sandbox・headless の権限に直接触れる項目は無い（PreToolUse の hook が誤りのとき fail open になる変更はある）
- specdojo の許可の組み立ては src/exec/antigravity-session.ts（worktree と参照の置き場に `read_file`・`write_file` を許し、edit では `command(*)` を許す）。agy の版を上げても直らない（1.5.25 が最新で、この版から止まり始めた）
- cli.log は ~/.gemini の下にあり認証の情報と同じ場所のため、調べるときは拒否・sandbox に関わる行だけを抜き出し、認証の情報を読まない

## 3. 影響範囲

| 観点         | 影響                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------ |
| スコープ     | agy の headless の起動（`src/exec/antigravity-session.ts` の許可の組み立て、agy の起動の引数）と、agy の統合テスト |
| スケジュール | 直るまで agy の executor を止め、codex と claude で回す。期限 12/17                                                |
| コスト       | 再現の環境づくりと、許可・起動の直し                                                                               |
| 品質         | agy の executor が Dev Container の中で headless で最後まで動き、止まるときは理由が分かる                          |
| 関係者       | DEV、agy を使う利用者                                                                                              |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | agy 1.5.25 の `--sandbox`（ターミナルの制限）が、この Dev Container の中で安定して動かない。sandbox が `/proc` を mount できず（`sbox: mount proc: operation not permitted`）、コマンドの起動が `connecting to sandbox server: … connection reset by peer` で失敗する。`--sandbox` を外すと同じ指示が通る（オーケストレーターの再現、2026-12-05）。読み取りの拒否（FWBW）は、コマンドが動かず agy が代わりに worktree の外を `read_file` で読もうとした結果とみている（未再現） |
| 対応策   | 案 A（利用者の判断、2026-12-05）: agy を起動する前に、その環境で sandbox の中のコマンドが動くかを短く確かめ、動かない環境では `--sandbox` を外して起動する。外したことは実行の記録に残す。sandbox が使える環境では今の守りのまま                                                                                                                                                                                                                                                |
| 依存事項 | `exec-defaults.yaml` と雛形の起動の引数は保護された設定・配る雛形のため、変更が要る場合は案を個票に書き、反映はオーケストレーターが行う                                                                                                                                                                                                                                                                                                                                         |
| 完了条件 | 下の一覧                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

完了条件:

- オーケストレーターの再現（入力と原因の欄）を、個票の対応結果の最初に表で書く。試した条件は、`--sandbox` の有無、コマンドの数、同時に起動した数、1.5.24 で起動した agy を止めた後かどうか。
- `specdojo agent launch --provider antigravity`（`src/commands/agent.ts`・`src/exec/antigravity-session.ts`）で、渡された引数に `--sandbox` があるとき、起動の前にその環境で sandbox の中のコマンドが動くかを確かめる処理を足す。確かめ方は、agy を呼ばずに判定できる方法（sandbox の仕組みの前提を調べるなど）を第一とし、agy を呼ぶ必要がある場合は時間と回数を短く限る。結果は同じ環境のあいだ使い回してよい（置き場と使い回す期間を決めて理由を書く）。
- sandbox が動かないと判定したときは `--sandbox` を外して起動し、外したことと理由を標準エラーと実行の記録（executor のログか evidence）に残す。`--sandbox` を外しても、specdojo が渡す許可ルール（deny を含む）はそのまま効くことを確かめる。
- 利用者が外す動きを止められる設定（例: 環境変数か `exec-defaults.yaml` の provider の設定で「sandbox が動かなければ止める」）を用意するかを決め、理由を書く。用意する場合、既定は「外して動かす」にする。
- 単体テストで、`--sandbox` があり sandbox が動く・動かない、`--sandbox` が無い、の 3 つの場合に agy へ渡す引数と記録を確かめる。実際の agy を呼ぶテストは `*.agent.test.ts` にし、`npm test` に入れない。
- ガイド（agy の設定と、exec の設定の説明）に、Dev Container などで sandbox が動かないときの動きを書く。
- 直した後に、オーケストレーターが agy を executor にした `exec run --register` を 1 回流し、最後まで動くことと、読み取りの拒否が出ないことを確かめる手順を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

### 5.1. オーケストレーターの再現

入力と原因の欄の記録から転記した。個票に記録のない条件は「未記録」とし、オーケストレーターが追記する。

| 条件                       | `--sandbox` あり                                                                     | `--sandbox` なし |
| -------------------------- | ------------------------------------------------------------------------------------ | ---------------- |
| agy の版                   | 1.5.25（1.5.24 では成功 8 件）                                                       | 1.5.25           |
| 結果                       | コマンドが `connecting to sandbox server: … connection reset by peer` で失敗（CX0J） | 同じ指示が通る   |
| cli.log                    | `sbox: mount proc: operation not permitted`（1.5.24 の成功した run にも出ていた）    | 未記録           |
| コマンドの数               | 未記録                                                                               | 未記録           |
| 同時に起動した数           | 未記録                                                                               | 未記録           |
| 1.5.24 の agy を止めた後か | 未記録                                                                               | 未記録           |
| 読み取りの拒否（FWBW）     | 1 件（step 63 の `ReadFile`、対象のパスは不明）                                      | 未再現           |

### 5.2. 実施内容

- `src/exec/antigravity-sandbox.ts` を足し、`specdojo agent launch --provider antigravity`（`src/commands/agent.ts`）が、引数に `--sandbox` があるとき起動の前に sandbox が動くかを判定するようにした。agy は呼ばず、Linux で次のファイルだけを読む。
  - `/proc/self/mountinfo` に `/proc/` の下の mount（`binfmt_misc` を除く）があれば動かない。Docker などは `/proc/kcore` などを bind mount で覆い、kernel はその環境で権限のない procfs の mount を拒むため、`sbox: mount proc: operation not permitted` の前提に当たる。
  - `max_user_namespaces=0`・`unprivileged_userns_clone=0`・`apparmor_restrict_unprivileged_userns=1` のときも動かない。
  - Linux 以外と `mountinfo` を読めないときは判定できないため `--sandbox` を残す。
- 判定の結果は保存しない。ファイルの読み取りだけで済み起動ごとに判定しても重くなく、保存しなければコンテナの作り直しなどで古い判定を使うことがないため。
- 動かないと判定したら `--sandbox` を外して起動し、`specdojo agent launch: dropped --sandbox because the agy terminal sandbox is unusable: <理由>. Session permission rules still apply.` を標準エラーへ出す。runner は executor の標準エラーを `executor.log` に残す。
- 許可ルールは `--settings` で `--sandbox` と独立して渡すため、外しても deny はそのまま効く。単体テストで、外した後の引数に `--sandbox` がなく、`--settings` の deny（`command(git push)`・`command(sudo)`）が残ることを確かめた。
- 止める設定は用意した。環境変数 `SPECDOJO_AGY_SANDBOX_FALLBACK=fail` で外さずに起動前に止める。既定は `drop`（外して動かす）。それ以外の値は誤りとして止める。`exec-defaults.yaml` に置かないのは、ホストごとの判断を共有の保護設定と schema に持ち込まないため。
- 単体テスト `tests/src/exec/antigravity-sandbox.test.ts` で、`--sandbox` があり動く・動かない、`--sandbox` がない、の 3 つの場合の引数と標準エラーの文言、`fail` の設定、`mountinfo` の解析を確かめた。判定は agy を呼ばないため、実際の agy を呼ぶ `*.agent.test.ts` は作らなかった。
- ガイドを更新した。[[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]] の非対話起動に「sandbox が動かない環境」の小節を足し、[[specdojo:exec-config-guide|exec 設定ガイド]] の Antigravity の節に動きと止め方を書いた。
- 読み取りの拒否（FWBW）は再現できていない。コマンドが動かず agy が worktree の外を `read_file` で読もうとした結果という見立ては、直した後の確認で拒否が出ないかで確かめる。

### 5.3. 直した後の確認手順（オーケストレーター）

1. `npm run build` の後、Dev Container の中で agy を executor にして `exec run --register` を 1 回流す。
2. `executor.log` に `dropped --sandbox` の行があり、executor が検査のコマンドを流して `completion_status: complete` で終わることを確かめる。
3. 同じ時間帯の cli.log から拒否・sandbox の行だけを抜き出し（`grep -E "soft-denying|sandbox|sbox"`）、`soft-denying tool confirmation "ReadFile"` が出ないことを確かめる。認証の情報は読まない。
4. 拒否が出た場合は、対象の step の前後の行だけを抜き出して個票に足し、上流へ報告するかを決める。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `specdojo agent launch --provider antigravity` が、Dev Container など agy のターミナルの sandbox が動かない環境（`/proc` の下が覆われている、user namespace が使えない）を起動の前に判定し、`--sandbox` を外して起動するようにした。外したことと理由は標準エラーに出る。外さずに止めるには `SPECDOJO_AGY_SANDBOX_FALLBACK=fail` を設定する（PJR-NE6A）。

## 6. 関連ドキュメント

- [[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]]: sandbox が動かない環境の動きを追記した。
- [[specdojo:exec-config-guide|exec 設定ガイド]]: Antigravity の節に同じ動きと止め方を追記した。
