---
specdojo:
  id: prj-0001:xep-pjr-37yq-20261201t120522z-23d6ccbd
  type: exec-plan
  rulebook: none
  task_id: PJR-37YQ
  name: "devcontainer の雛形に高速化を入れ、専用 worktree の既定の置き場を worktree\\_base の下にする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-37YQ devcontainer の雛形に高速化を入れ、専用 worktree の既定の置き場を `worktree\_base` の下にする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-37YQ「devcontainer の雛形に高速化を入れ、専用 worktree の既定の置き場を `worktree\_base` の下にする」に対応する。

配る devcontainer は exec の worktree・`node\_modules`・登録簿の専用 worktree がすべて共有フォルダの上で遅い。worktree と `node\_modules` を named volume に置き、専用 worktree の既定の置き場を .git の下から `worktree\_base` の下へ移す。

## 2. 対象項目

- `id`: PJR-37YQ
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-37yq-devcontainer-speed-sync-worktree-base.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-37YQ/20261201T120522Z-23d6ccbd/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- prj-0001 の devcontainer では、exec の worktree と `node_modules` を named volume に置き（PJR-TATP）、専用 worktree を `sync_worktree_root` でコンテナの中に置いて、1 件の記帳が 33〜42 秒から 8〜10 秒になった（PJR-P05C）。配る雛形にはどちらも入っていない（2026-12-01 の確認）。
- 専用 worktree の既定の置き場は、exec の worktree と同じ `worktree_base`（既定 ../worktrees）の下にする（2026-12-01 の利用者の判断）。
- v0.12.0 に入れる。PJR-268C（update が devcontainer の配布物も見る）の後に流す（2026-12-01 の利用者の判断）。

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

## 再開の指示（2026-12-01T12:32:32.581Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 成果物は変えなくてよい。shellcheck は sandbox で流せないため、evidence の検証に not_run として挙げない。生成した post-create.sh への shellcheck と bash の構文検査は、統合テスト（scaffold.integration.test.ts）の結果として記録する。オーケストレーターが worktree で shellcheck templates/devcontainer/post-create.sh を流し、誤りが無いことを確かめている。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
