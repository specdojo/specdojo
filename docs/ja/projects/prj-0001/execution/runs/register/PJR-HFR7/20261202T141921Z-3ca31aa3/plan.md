---
specdojo:
  id: prj-0001:xep-pjr-hfr7-20261202t141921z-3ca31aa3
  type: exec-plan
  rulebook: none
  task_id: PJR-HFR7
  name: "CDFD の図の色と形を揃える（全体概要の色分け、プロセスグループ別のシーケンス図）"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
---

# Edit Plan: PJR-HFR7 CDFD の図の色と形を揃える（全体概要の色分け、プロセスグループ別のシーケンス図）

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-HFR7「CDFD の図の色と形を揃える（全体概要の色分け、プロセスグループ別のシーケンス図）」に対応する。

全体概要の CDFD は囲みの形のままグループの色・線の色・物の流れ・見直しの点線で色分けし、プロセスグループ別の CDFD はユースケース別と同じ形のシーケンス図にして、3 つの図の色を揃える。縦のレーンの比較版は消す

## 2. 対象項目

- `id`: PJR-HFR7
- `type`: todo
- `priority`: medium
- `owner`: BA
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-hfr7-cdfd-diagram-colors-and-sequence.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-HFR7/20261202T141921Z-3ca31aa3/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-02）: 全体概要は今の囲みの形のまま色分けする（オーケストレーターの試作 ov2 の形）。プロセスグループ別はユースケース別と同じ形のシーケンス図にし、色は全体概要と同じにする（試作 p02u の形）。ユースケース別は今のシーケンス図のまま色を揃える。縦のレーン（JH69 の 2 回目）は採らない
- 試作の色: プロセスはグループごとに色を変える（仕入 #fff3e0 と #ef6c00、販売 #e3f2fd と #1565c0、在庫 #f3e5f5 と #7b1fa2、顧客 #e0f7fa と #00838f、締め #fce4ec と #c2185b。塗りと線）。情報の線は出たグループの線の色で太さ 2、データストアから読む線は #78909c の細線、物の流れは #6d4c41 の太さ 4、見直しの線は締めの色の点線、起点のイベントの線は #f9a825 の点線
- 試作のシーケンス図の形: 縦の線はプロセス（見出しに担当を書き添える）・参加者・委譲先のグループ・データストア。起点のイベントは次のプロセスへの点線の名前（⚡ 付き）にする。D2 のシーケンス図は span の名前を出さないため、プロセスは縦の線の見出しで表す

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

## 再開の指示（2026-12-02T14:56:00.357Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の test-docs で tests/src/exec/plans.test.ts の 687 行目が落ちた。cdfd の rulebook の併せて適用する rulebook（includes）を変えたためと思われる。シーケンス図に替えたことに合わせて、テストの期待値を直すか、includes の宣言を見直すかを決め、理由を報告の handoff に書く。npm run test:docs を通す。worktree の個票は統合先の版に戻してあり、これまでの記録は登録簿へ移した。個票は書き換えず、記録は handoff に書く。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
