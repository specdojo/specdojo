---
specdojo:
  id: prj-0001:xep-pjr-5g05-20261204t111648z-4f6a7050
  type: exec-plan
  rulebook: none
  task_id: PJR-5G05
  name: "定期実行の復旧の方針の決定を、業務仕様と CDFD に反映する"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
---

# Edit Plan: PJR-5G05 定期実行の復旧の方針の決定を、業務仕様と CDFD に反映する

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-5G05「定期実行の復旧の方針の決定を、業務仕様と CDFD に反映する」に対応する。

定期実行の復旧・重複起動・旧記録と端末ローカル保存について、2026-12-04 の利用者の決定を業務仕様と CDFD に反映する。定義の無効化後の継続と schedule の後続着手も現行動作を正式な方針とし、判断待ちの記述と文書間の責務のずれを解消する。

## 2. 対象項目

- `id`: PJR-5G05
- `type`: todo
- `priority`: medium
- `owner`: BA
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-5g05-routine-recovery-decision.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-5G05/20261204T111648Z-4f6a7050/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の決定（2026-12-04）: stsd-routine-run の検討項目は、当面は今の動きを正式な方針とする。M-01（開始後の例外で試行中が残ったとき）は人が確かめて再実行する。M-02（重複起動）は今のまま lock が取れなければ止める。M-03（結果値がない古い記録や壊れた記録）は判定できないものとして人の確認へ回す。自動化（失敗への自動の補正など）は必要になったときに別の項目で扱う
- 利用者の決定（2026-12-04）: 定期実行の状態と履歴を手元の端末に置く今の作りを、当面の正式な方針とする
- 利用者の決定（2026-12-04）: routine の定義を無効にしても開始済みの実行が続く動きと、schedule で後続の着手に承認待ちが無い今の動きは、受け入れて文書に書く。仕組みが要る場合は別の項目にする
- 利用者の決定（2026-12-04）: cdfd-uc-register は RB0E で通常の流れから P-08 を外すなど意味の変わる直しが入ったため、draft に戻し、CDFD の確定のときにほかの文書と一緒に確かめ直す
- 担当 BA・期限 2026-12-17 は、元の RB0E にそろえたオーケストレーターの推奨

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
