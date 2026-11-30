---
specdojo:
  id: prj-0001:xep-pjr-37z0-20261129t135739z-94acb798
  type: exec-plan
  rulebook: none
  task_id: PJR-37Z0
  name: "本体の checkout で npx specdojo が、その checkout の dist を使わない"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-37Z0 本体の checkout で npx specdojo が、その checkout の dist を使わない

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-37Z0「本体の checkout で npx specdojo が、その checkout の dist を使わない」に対応する。

specdojo 本体の checkout には `node\_modules/.bin/specdojo` がなく、npx specdojo は npx の複製か npm link の別の checkout を起動するため、その checkout で直した CLI が使われない

## 2. 対象項目

- `id`: PJR-37Z0
- `type`: issue
- `priority`: low
- `owner`: DEV
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-37z0-npx-specdojo-in-own-checkout.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-37Z0/pjr-37z0-20261129T135739Z-94acb798/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 由来: prj-0002 の PJR-B3W9 から、本体の部分を切り出した（2026-11-29、indie の判断）。prj-0001 の同期の設定が prj-0002 を知らないため --from は使えない。
- 2026-10-11 の prj-0002 の PJR-CM5W の実行で観測した: パッケージは自分自身を bin へリンクしないため、本体の checkout（specdojo-prj-0002）で npx specdojo を打つと、npx が checkout を `~/.npm/_npx/``<hash>``/node_modules/specdojo` へ導入した複製を起動し、project/prj-0002/develop へ取り込んだ修正が反映されず worktree の準備で失敗した。
- 2026-11-29 の specdojo-prj-0002 では、npx specdojo は PATH の npm link（/workspaces/specdojo-workspace/specdojo/dist/specdojo.js、別の checkout）を起動する。版は同じ 0.10.0 だが、checkout ごとの変更は反映されない。prj-0002 のオーケストレーターは node dist/specdojo.js で起動して避けている。
- オーケストレーターの指示は、提示するコマンドを npx specdojo で統一するとしている。直し方（本体の checkout での起動方法を決めて文書にする、npm script を用意する、など）は prj-0001 で決める。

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

## 再開の指示（2026-11-29T21:02:50.138Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- npm run build と npm start の確かめは、オーケストレーターがこの worktree で行って通った（2026-11-30）。src/specdojo.ts の説明に目印を一時的に入れて build すると、npm start -- --help には目印が出て、PATH の specdojo --help には出なかった。目印は戻して build し直した。この結果を個票の対応結果に書き、npm run build は executor の検証に挙げない（sandbox で流せないため、オーケストレーターの確かめで代える）。ほかの作業は前回で済んでいるので、文書を見直して完了する。

## 再開の指示（2026-11-29T21:19:05.088Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- npm run build は、2026-11-30 06:05 にオーケストレーターがこの worktree で実行して通った（目印を入れた build で npm start -- --help に目印が出て、PATH の specdojo --help には出なかった。目印は戻して build し直した）。executor は npm run build を流さない。報告の validations に npm run build を挙げる場合は、status を passed とし、summary にオーケストレーターが実行した結果であることを書く。not_run とは書かない。ほかの作業は済んでいるので、そのまま完了する。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
