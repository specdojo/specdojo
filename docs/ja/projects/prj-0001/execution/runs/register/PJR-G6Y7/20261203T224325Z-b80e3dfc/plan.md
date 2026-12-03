---
specdojo:
  id: prj-0001:xep-pjr-g6y7-20261203t224325z-b80e3dfc
  type: exec-plan
  rulebook: none
  task_id: PJR-G6Y7
  name: "入門ガイドに OS ごとの前提の節を作り、Node.js の版の食い違いを直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-G6Y7 入門ガイドに OS ごとの前提の節を作り、Node.js の版の食い違いを直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-G6Y7「入門ガイドに OS ごとの前提の節を作り、Node.js の版の食い違いを直す」に対応する。

Dev Container を使わない場合も導入準備を 1 か所で確認できるよう、入門ガイドに OS ごとの前提をまとめる。README と日英の入門ガイドの Node.js 最低版を、実装の 22.17 以上にそろえる。

## 2. 対象項目

- `id`: PJR-G6Y7
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-g6y7-prerequisites-per-os.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-G6Y7/20261203T224325Z-b80e3dfc/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の問い（2026-12-04）: Dev Container を使わず Windows や macOS で動かすときに要る事前のインストール（Claude Code の CLI など）がどこかにまとまっているか
- オーケストレーターの調べ: 前提は入門ガイドの「ワークスペースの準備と導入」の前提・「使う環境のパターン」・「Windows と Git Bash で使う」と README に分かれ、OS ごとに 1 か所で見られない。agent の CLI の入れ方とログイン、Git の名前とメールの設定、macOS と tmux の入れ方は書かれていない（doctor の案内だけ）
- オーケストレーターの調べ: package.json の engines と doctor の判定は Node.js 22.17 以上だが、README.ja.md と入門ガイドの Windows の節は 22.13 以上と書いている
- 利用者の判断（2026-12-04）: 推奨どおり起票してすぐ流す。担当 DEV、期限 2026-12-17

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
