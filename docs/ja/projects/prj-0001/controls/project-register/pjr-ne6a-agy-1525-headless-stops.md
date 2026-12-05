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

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
