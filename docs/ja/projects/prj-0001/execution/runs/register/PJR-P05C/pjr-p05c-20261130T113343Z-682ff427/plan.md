---
specdojo:
  id: prj-0001:xep-pjr-p05c-20261130t113343z-682ff427
  type: exec-plan
  rulebook: none
  task_id: PJR-P05C
  name: "登録簿の専用 worktree の置き場を設定で変えられるようにし、本物の環境の記帳を速くする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-P05C 登録簿の専用 worktree の置き場を設定で変えられるようにし、本物の環境の記帳を速くする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-P05C「登録簿の専用 worktree の置き場を設定で変えられるようにし、本物の環境の記帳を速くする」に対応する。

8AT2 の後も、Dev Container の bind mount の上にある専用 worktree では記帳 1 件に 33〜42 秒かかる（検査用の環境では 4 秒前後）。専用 worktree の置き場を設定で速い場所に変えられるようにする

## 2. 対象項目

- `id`: PJR-P05C
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-p05c-sync-worktree-location.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-P05C/pjr-p05c-20261130T113343Z-682ff427/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- indie の指示（2026-11-30）: 8AT2 の残りの案のうち、専用 worktree の置き場を変える案を起票する。担当 DEV・期限 2026-12-10
- オーケストレーターの観測（2026-11-30）: 8AT2 を入れた後の本物の環境で、記帳 1 件が 33〜42 秒だった。PJR-4EFH の測定では、bind mount の上で status が 1 回 1.3〜1.5 秒かかる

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

## 再開の指示（2026-11-30T11:44:43.359Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 実装・テスト・文書は前回で済んでいる。本物の環境（Dev Container の bind mount の上の prj-0001）での置き場を変えた前後の測定は、統合の後にオーケストレーターが行い、個票に書く。この回では作業内容の測定の行を open のまま残し、対応結果の測定の小節に、統合後にオーケストレーターが測ると書いて、完了として報告する。ほかは変えない。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
