---
specdojo:
  id: prj-0001:xep-pjr-b9fc-20261205t132130z-05fab0d3
  type: exec-plan
  rulebook: none
  task_id: PJR-B9FC
  name: "executor の出力に引用した文書の行を、ツールの権限の拒否と誤って判定して run を止める"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-B9FC executor の出力に引用した文書の行を、ツールの権限の拒否と誤って判定して run を止める

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-B9FC「executor の出力に引用した文書の行を、ツールの権限の拒否と誤って判定して run を止める」に対応する。

runner は executor の出力の各行を権限の拒否の文言のパターンと照らすため、executor が grep の結果などで文書の行（拒否の文言の説明を含む行）を出力に貼ると、拒否が起きていなくても run を waiting にする。PJR-WG00 の 1 回目がこれで止まった。provider の実際の拒否だけを数えるよう直す

## 2. 対象項目

- `id`: PJR-B9FC
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-b9fc-denial-detection-false-positive.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-B9FC/20261205T132130Z-05fab0d3/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-05）: WG00 で起きた権限の拒否の誤検知を直す issue を起票する。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: WG00 の 1 回目は「1 tool permission denial(s) in executor output (first: docs/ja/specdojo/guides/exec-config-guide.md:704:- edit の executor が `complete` と報告しても、…)」で waiting になった。executor が grep の結果として貼ったガイドの行で、実際の拒否ではない
- 検出の実装: src/exec/executor-outcome-checks.ts の toolPermissionDenials が、報告の封筒（`specdojo_executor_evidence`）を除いた出力を行ごとに `PERMISSION_DENIAL_PATTERNS`（opencode の deny、Claude Code の「Permission to use … has been denied」「requested permission … but you haven't granted it」）と照らす。行がどこから来たか（provider の実際のツール結果か、ファイルの中身や grep の結果か）を区別しない
- 似た誤検知の前例: rate limit の検出が成果物の本文の「rate limit」などで誤検知した（オーケストレーターのメモ）。今回は権限の拒否で同じ種類の問題が起きた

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
