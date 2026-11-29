---
specdojo:
  id: prj-0002:xep-pjr-5pm4-20261129t030135z-d537b26d
  type: exec-plan
  rulebook: none
  task_id: PJR-5PM4
  name: "specdojo-lp の公開済み変更を CHANGELOG の 2026-11-29 節へ移す"
  mode: edit
  status: ready
  project_id: prj-0002
  origin: register
  owner: BA
---

# Edit Plan: PJR-5PM4 specdojo-lp の公開済み変更を CHANGELOG の 2026-11-29 節へ移す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-5PM4「specdojo-lp の公開済み変更を CHANGELOG の 2026-11-29 節へ移す」に対応する。

PR #4 の本番公開を受け、LP の CHANGELOG の Unreleased にある 11 件を 2026-11-29 の節へ移し、次の Unreleased を残す。

## 2. 対象項目

- `id`: PJR-5PM4
- `type`: todo
- `priority`: medium
- `owner`: BA
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0002/controls/project-register/pjr-5pm4-lp-changelog-release-2026-11-29.md`
- `result`: `docs/ja/projects/prj-0002/execution/runs/register/PJR-5PM4/pjr-5pm4-20261129T030135Z-d537b26d/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- PR #4（develop → main）は 2026-11-29T11:37:20+09:00 に merge commit で main へ取り込まれ、マージコミットは 067906c0d726e7201170231aa8b539baef36f869 である。main と develop の tree は同じ（29731e0a59）。
- PO の決定により、公開日は日本時間の 2026-11-29 とする。
- 公開した変更は CHANGELOG の Unreleased の「変更」にある 11 件（PJR-9GB9 の LP のメッセージの書き直し）である。
- CHANGELOG の更新は specdojo-lp の README の「変更履歴の更新」の決まりに従う。前例は PJR-0YVR。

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

## 再開の指示（2026-11-29T03:05:32.431Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- specdojo-orchestrator が 2026-11-29 に sandbox の外で、この worktree の specdojo-lp で npm run format:check と npm run lint:md を流し、どちらも成功した（exit 0）。CHANGELOG の差分は ## Unreleased の下に ## 2026-11-29 の見出しを足しただけで、11 件はそのまま 2026-11-29 の節に入っている。成果物は変えず、この検証の結果を個票の対応結果と validations に記録して終える。

## 再開の指示（2026-11-29T03:08:12.064Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- LP の npm run format:check と npm run lint:md は executor の sandbox では流せないため、validations には status を requires_human として記録し、summary に「specdojo-orchestrator が sandbox の外でこの worktree の specdojo-lp で流して成功（exit 0）。統合後に orchestrator が再確認する」と書く。not_run にはしない。成果物は変えない。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0002/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
