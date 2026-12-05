---
specdojo:
  id: prj-0001:xep-pjr-ne6a-20261205t124328z-b701e3fb
  type: exec-plan
  rulebook: none
  task_id: PJR-NE6A
  name: "agy 1.5.25 の headless の executor が、読み取りの拒否と sandbox の接続の切断で仕上げずに止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-NE6A agy 1.5.25 の headless の executor が、読み取りの拒否と sandbox の接続の切断で仕上げずに止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-NE6A「agy 1.5.25 の headless の executor が、読み取りの拒否と sandbox の接続の切断で仕上げずに止まる」に対応する。

agy が 1.5.24 から 1.5.25 へ自動で更新された後、executor の run が 2 件続けて止まった（FWBW は ReadFile が headless で自動拒否され出力なし、CX0J は sandbox のサーバーとの接続が切れてコマンドを起動できず未完了）。原因を特定し、specdojo が渡す許可・起動の仕方で直すか、上流へ報告する

## 2. 対象項目

- `id`: PJR-NE6A
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-ne6a-agy-1525-headless-stops.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-NE6A/20261205T124328Z-b701e3fb/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-05）: agy の executor が仕上げずに止まる原因を調べる issue を起票する。担当は DEV、期限は 12/17。当面 agy の executor は止め、codex と claude で回す
- オーケストレーターの調べ（2026-12-05）: agy は 2026-12-05 18:06 JST に 1.5.25 へ自動で更新された（それまでのログは 1.5.24）。更新の前の agy の executor の run 8 件（X0TD・SGPK×2・5BPK・GYAW・B3BV・VZPF・QX7H）はすべて成功し、更新の後の 2 件（FWBW の carbon、CX0J の neon）はどちらも止まった
- FWBW の止まり方: executor の stderr は jetski: no output produced — a tool required the `"read_file"` permission that headless mode cannot prompt for, so it was auto-denied。cli.log（`~/.gemini/antigravity-cli/log/cli-20261205_195550.log`）に「Print mode: soft-denying tool confirmation "ReadFile" at step 63」が 1 行あり、拒否された対象のパスはログに出ていない
- CX0J の止まり方: executor は「`run_command` がすべて connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer で失敗」と報告し、ファイルの書き換えはしたが検査を流せず未完了で終わった
- cli.log の比較: 「Print mode: enabling terminal sandbox for this session」と「sbox: mount proc: operation not permitted」は更新の前（1.5.24、成功した run）にも出ていた（Dev Container の中で sandbox が /proc を mount できない）。soft-deny は更新の後の 1 件だけ。ほかに「unknown extension: relativeworktrees」で git の監視を始められない誤りも出ている
- agy changelog の手がかり: 1.5.24 に「non-strict の CLI のモードが .env・.git・.vscode・~/.gemini などの保護された場所の読み書きの保護を素通りしていたのを直した」。1.5.25 には sandbox・headless の権限に直接触れる項目は無い（PreToolUse の hook が誤りのとき fail open になる変更はある）
- specdojo の許可の組み立ては src/exec/antigravity-session.ts（worktree と参照の置き場に `read_file`・`write_file` を許し、edit では `command(*)` を許す）。agy の版を上げても直らない（1.5.25 が最新で、この版から止まり始めた）
- cli.log は ~/.gemini の下にあり認証の情報と同じ場所のため、調べるときは拒否・sandbox に関わる行だけを抜き出し、認証の情報を読まない

## 3. 進め方

1. 個票（存在する場合）を読み、目的・完了条件・制約を把握する。登録簿の一覧は大きいため読まない。
2. 個票に完了条件がある場合はそれを作業の基準にする。無い場合はタイトルと説明から完了条件の仮説を立て、記録する。pipeline では個票の対応結果と executor の報告の `handoff` に書き、result を直接書ける実行形式では result に明記する。
3. 関連する成果物・設計書・実装を確認し、対象ファイルを特定して変更する。
4. 個票が存在する場合は、個票の作業内容・対応結果セクションを実施内容で更新する。作業内容の表は、各行の状態とメモを実績に合わせる。終えた行は状態を `done` にし、`_TODO_` を残さない。executor が実行できない行（grade の起動など）は状態を `open` のまま残し、その理由をメモに書く。理由のない `done` 以外の行や `_TODO_` の残る行があると、post-review と `register close` は完了にしない。
5. 個票の完了条件が result への記載を求める場合、pipeline の executor は個票の対応結果と報告の `handoff` の両方に書く。reporter と runner が result の申し送りへ反映する。executor は result を直接編集しない。
6. 判断に迷う箇所は _TODO_ / _ASSUMPTION_ で残し、根拠と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

## 4. 完了手順

1. 「進め方」に従って対応を完了する。
2. 共通規約に従って、必要な整形・静的検査を実行する。
3. result に実施内容・変更ファイル・申し送りを記入する。pipeline では executor は実施内容・変更ファイル・検証結果を報告し、申し送りを `handoff` に記載する。reporter と runner が result を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。
4. 登録簿（`pjr-index.md`）の行と個票のステータス項目は変更しない。状態遷移（review / close など）は runner と人間が行う。

## 5. 異常終了の条件

- 前提不足・対象ファイル不明・静的検査未解消の場合は異常終了する（終了コード 1）。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は登録簿の状態を変更せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
