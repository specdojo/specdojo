---
specdojo:
  id: prj-0001:pjr-ne6a-agy-1525-headless-stops
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T11:25:24Z"
  due_on: "2026-12-17"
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

| 項目     | 内容                                                                                                                                                   |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 原因     | 未確定。入力の調べでは agy 1.5.24 から 1.5.25 への更新の後から起きている。読み取りの拒否の対象と、sandbox の接続が切れる条件はまだ分からない           |
| 対応策   | 一時的なリポジトリと worktree で agy の headless の実行を再現し、原因を特定してから、specdojo が渡す許可・起動の仕方で直す。直せなければ上流へ報告する |
| 依存事項 | agy のサインイン済みの環境（このリポジトリの Dev Container）                                                                                           |
| 完了条件 | 下の一覧                                                                                                                                               |

完了条件:

- 一時的な Git リポジトリと linked worktree を作り、specdojo と同じ許可（`src/exec/antigravity-session.ts` の組み立て）で agy 1.5.25 を headless で起動し、(a) worktree の外や `.git` が指す場所のファイルを読む、(b) シェルのコマンドを起動する、の 2 つを試す。どちらで止まるか、cli.log の該当の行（拒否・sandbox に関わる行だけ。認証の情報は読まない）とともに対応結果に書く。
- 読み取りの拒否が再現したら、拒否された対象を特定し、必要な `read_file` の許可（書き込みは許さない）を specdojo が渡す許可に足す。`.git` まわりを許す場合は、読み取りだけに限り、書き込みの拒否が残ることを確かめる。
- sandbox の接続が切れることが再現したら、条件（Dev Container の中で `/proc` を mount できない、同時に動く agy の数、など）を調べる。agy の起動の引数や設定で避けられるなら直し、避けられなければ上流への報告の文案（版、環境、再現の手順、ログの行）を対応結果に書く。
- 直した場合は、agy の統合テスト（`tests/src/exec/antigravity-session.integration.test.ts` など）に、足した許可を確かめるテストを足す。実際の agy を呼ぶテストは `*.agent.test.ts` にし、`npm test` に入れない。
- 直した後に、オーケストレーターが agy を executor にした `exec run --register` を 1 回流して最後まで動くことを確かめる手順を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（直したものが無ければ「なし」）。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
