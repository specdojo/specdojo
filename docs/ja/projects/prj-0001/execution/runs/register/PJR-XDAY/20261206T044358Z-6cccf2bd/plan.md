---
specdojo:
  id: prj-0001:xep-pjr-xday-20261206t044358z-6cccf2bd
  type: exec-plan
  rulebook: none
  task_id: PJR-XDAY
  name: "版に付けて配る「移行のお知らせ」を作り、当てはまる project の登録簿に起票できるようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-XDAY 版に付けて配る「移行のお知らせ」を作り、当てはまる project の登録簿に起票できるようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-XDAY「版に付けて配る「移行のお知らせ」を作り、当てはまる project の登録簿に起票できるようにする」に対応する。

npm の package に機械で読める移行のお知らせ（ID・対象の版・当てはまるかの判定・すること・完了の確かめ方）を入れ、update の後と doctor で当てはまるものを示し、自分の登録簿に todo として起票できるようにする。最初のお知らせは古い置き場の実行記録の移行（dist/migrations/migrate-run-records.js）にする

## 2. 対象項目

- `id`: PJR-XDAY
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-24
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-xday-migration-notices.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-XDAY/20261206T044358Z-6cccf2bd/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-06）: 利用側の project に移行を伝える仕組みを、global handoff ではなく版に付けて配るお知らせとして作る。担当は DEV、期限は 12/24
- きっかけ: prj-0002 は PJR-VJK8 で古い置き場の実行記録を移した。ほかの project（0.10.0・0.13.0 で、`external_projects` に無い）にも移行を伝えたいが、相手の登録簿に書き込めず、移行が要るかも project ごとに違う
- オーケストレーターの案（利用者が了承）: お知らせの定義を package に入れる（例: templates/notices/`<id>.yaml`）。specdojo update の後と specdojo doctor で、当てはまるお知らせを project ごとに示す。specdojo notices apply --project `<id>`（名前は仮）で当てはまるお知らせを todo として起票し、お知らせの ID を個票に残して 2 回は起票しない。オーケストレーターの定義と skill specdojo-onboarding のセッションの始めの手順に、doctor を流してお知らせがあれば起票を提案することを足す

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

## 再開の指示（2026-12-06T05:00:05.462Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の test-unit で tests/src/shared/git-environment-isolation.test.ts の「TypeScript から git を起動する箇所はすべて gitEnvironment() を使う」が落ちた（src/notice/notice.ts:266・267）。静的検査は spawnSync の呼び出しの引数に env: gitEnvironment() が直接書かれていることを見るため、options の変数にまとめず、各 spawnSync の呼び出しに env: gitEnvironment() を直接書いて直し、npm run test:unit を通す。ほかの実装は変えない

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
