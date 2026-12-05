---
specdojo:
  id: prj-0001:xep-pjr-fwbw-20261205t105312z-a37931d8
  type: exec-plan
  rulebook: none
  task_id: PJR-FWBW
  name: "止まって統合されなかった run の記録が、records-only と pre-push の検査で止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-FWBW 止まって統合されなかった run の記録が、records-only と pre-push の検査で止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-FWBW「止まって統合されなかった run の記録が、records-only と pre-push の検査で止まる」に対応する。

plan・result・pipeline-state はあるが evidence.json がない、止まって統合されなかった run の記録が、exec validate --records-only と v0.13.0 の pre-push の検査で ERROR になり、その記録を含む develop を push できない

## 2. 対象項目

- `id`: PJR-FWBW
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-fwbw-stopped-run-records-block-push.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-FWBW/20261205T105312Z-a37931d8/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 由来: prj-0002 の PJR-5KEP（2026-12-05）。prj-0002 の develop に v0.13.0 を取り込んだ（74d11451d8）後、guarded-push の pre-push の hook が「1 pushed commit(s) have run records that fail exec validate --records-only」で止まり、prj-0002 の develop を push できなくなった。
- 止まった記録: docs/ja/projects/prj-0002/execution/runs/register/PJR-AEDP/pjr-aedp-20261129T031017Z-6c618af1/ と PJR-TC7V/pjr-tc7v-20261128T142913Z-6629249c/。どちらも plan.md・result.md・pipeline-state.json があり evidence.json がない（[missing] required run record is missing or not a regular file）。AEDP の run は executor が package.json の編集を権限で拒まれて止まり、項目は orchestrator が直接直して close した。TC7V の 1 回目の run は止まり、2 回目の run で流し直して close した。どちらも v0.10.0 の CLI のときの run で、当時の検査は通っていた。
- コマンドリファレンスの除外条件（plan・result がそろい state・evidence のない evidence 導入前の run、同じ出どころ・項目の別 run に plan・result の対がある state・evidence のみの先行試行など）のどれにも当たらない。v0.13.0 の CLI には記録を直すコマンドがない。hook の案内は、git rm --cached で commit から外すか、記録をそろえる。
- indie の判断（2026-12-05）: prj-0002 では記録を外さず、本体の検査がこうした止まった run を受け入れるのを待つ（案 C）。それまで prj-0002 の develop は push できない。直し方（止まった run を除外条件に足す、WARN にする、記録を閉じるコマンドを用意する、など）は prj-0001 で決める。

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

## 再開の指示（2026-12-05T11:01:59.666Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の agy の executor は何も変えず出力も空で終わった（no output produced）。作業は何も入っていないので、完了条件のとおり最初から行う。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
