---
specdojo:
  id: prj-0001:xep-pjr-b0r8-20261205t135355z-a452bb15
  type: exec-plan
  rulebook: none
  task_id: PJR-B0R8
  name: "derived\\_from が external\\_projects の project の項目を確かめられず、register build が止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-B0R8 `derived\_from` が `external\_projects` の project の項目を確かめられず、register build が止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-B0R8「`derived\_from` が `external\_projects` の project の項目を確かめられず、register build が止まる」に対応する。

src/register/derivation.ts の `derived\_from` の確認は config.projects の project しか見ないため、prj-0001 を `external\_projects` にした prj-0002 の設定では、prj-0001 の項目を --from で指す個票があると register build が止まる

## 2. 対象項目

- `id`: PJR-B0R8
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-b0r8-derived-from-external-project.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-B0R8/20261205T135355Z-a452bb15/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 由来: prj-0002 の PJR-7QR8（prj-0002 の develop の設定を、`current_project` を prj-0002 にし prj-0001 を `external_projects` として宣言する形に直す、期限 12/17）を feature ブランチで試しに当てた（2026-12-05、prj-0001 の develop 1ba752cc68 を取り込んだ後）。
- 試しに当てた設定: 共有の設定で `current_project` を prj-0002 にし、projects.prj-0001 を外し、`external_projects.prj-0001`（`project_id` prj-0001、path ../specdojo-prj-0001）を足した。linked worktree の手元の設定で `external_projects.prj-0001.path` を . にした。QX7H の手元の設定の重ね合わせと、BPYT の hook の --all-projects は期待どおり動き、--project を付けないときは prj-0002 を相手に動いた。
- register build --project prj-0002 が exit 1 で止まった。Invalid register item files として、`derived_from` で prj-0001 の項目を指す 5 件（pjr-7mb3・pjr-9gb9・pjr-jj3g・pjr-ns33・pjr-vjk8）が「Cannot verify `derived_from` item: unknown project prj-0001」になった。configuredItemIds は config.projects[projectId] が無いと例外を投げ、`external_projects` を見ない。
- 直し方（`external_projects` の project の登録簿を相手のリポジトリやブランチから確かめる、確かめられないときは警告にする、など）は prj-0001 で決める。prj-0002 の 7QR8 は、これが prj-0002 の develop に入るまで設定を反映しない。試しに当てた設定は元に戻した。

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
