---
specdojo:
  id: prj-0002:xep-pjr-7qr8-20261205t043624z-66d6b7f9
  type: exec-plan
  rulebook: none
  task_id: PJR-7QR8
  name: "prj-0002 の develop の設定を、prj-0002 を主にし prj-0001 を外部の project とする形に直す"
  mode: edit
  status: ready
  project_id: prj-0002
  origin: register
  owner: OPS
---

# Edit Plan: PJR-7QR8 prj-0002 の develop の設定を、prj-0002 を主にし prj-0001 を外部の project とする形に直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-7QR8「prj-0002 の develop の設定を、prj-0002 を主にし prj-0001 を外部の project とする形に直す」に対応する。

prj-0002 の develop の .specdojo/specdojo.config.json が `current\_project` を prj-0001 のままにし、prj-0001 を同じリポジトリの project として定義している。prj-0002 を主にし、prj-0001 を `external\_projects` として宣言する形に直す

## 2. 対象項目

- `id`: PJR-7QR8
- `type`: todo
- `priority`: medium
- `owner`: OPS
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0002/controls/project-register/pjr-7qr8-prj-0002-config-primary.md`
- `result`: `docs/ja/projects/prj-0002/execution/runs/register/PJR-7QR8/20261205T043624Z-66d6b7f9/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-05）: 別の Windows の端末で、本体の作業ツリー（specdojo）に project/prj-0002/develop を checkout して prj-0002（specdojo-lp）の開発を続け、prj-0001 は必要なときに worktree（../specdojo-prj-0001）で置く。そのために prj-0002 の develop の設定を直す。担当は OPS、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: prj-0002 の develop の設定は projects に prj-0001 と prj-0002 の両方を定義し、`current_project` が prj-0001、`external_projects` は無い。prj-0001 の develop の設定は projects に prj-0001 だけを定義し、`external_projects.prj-0002`（path ../specdojo-prj-0002）を宣言している。prj-0002 の作業ツリーで --project を付け忘れると prj-0001 を対象に動き、prj-0002 の作業ツリーにある古い prj-0001 の記録を相手にするおそれがある
- オーケストレーターの確認（2026-12-05）: prj-0002 の develop の設定に、手元の設定で `external_projects.prj-0001` を足すと「`external_projects.prj-0001` collides with local project id prj-0001」で止まった
- prj-0001 の側では、手元の設定を worktree ごとに持てるようにする todo（prj-0001:PJR-QX7H）を起票した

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

## 再開の指示（2026-12-05T05:13:31.190Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- npx specdojo config show・register build・register add --dry-run は設定を反映した後でないと流せないため、validations には status を requires_human として記録し、summary に「反映後に orchestrator が流して確かめる」と書く。not_run にしない。個票の対応結果と案は変えない。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0002/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
