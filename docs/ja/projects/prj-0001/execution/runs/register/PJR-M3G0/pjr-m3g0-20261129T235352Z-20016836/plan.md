---
specdojo:
  id: prj-0001:xep-pjr-m3g0-20261129t235352z-20016836
  type: exec-plan
  rulebook: none
  task_id: PJR-M3G0
  name: "配る lefthook に認証情報と登録簿の検査と pre-push を足し、GitHub Actions の workflow を選んで生成できるようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-M3G0 配る lefthook に認証情報と登録簿の検査と pre-push を足し、GitHub Actions の workflow を選んで生成できるようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-M3G0「配る lefthook に認証情報と登録簿の検査と pre-push を足し、GitHub Actions の workflow を選んで生成できるようにする」に対応する。

利用者のリポジトリに配る lefthook は pre-commit の一部だけで、実行記録の認証情報の検査・登録簿の専用ブランチの確かめ・pre-push の検査を配っていない。GitHub Actions の workflow も配っていない。これらを配る範囲に入れる

## 2. 対象項目

- `id`: PJR-M3G0
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-m3g0-dist-hooks-and-ci.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-M3G0/pjr-m3g0-20261129T235352Z-20016836/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- indie の提起（2026-11-30）: git の workflow や lefthook.yaml は配布するものに入っていたか。入れた方がいいのでは
- オーケストレーターの確認（2026-11-30）: 配っているのは pre-commit の git-lock-warning・prettier・markdownlint・register-build（catalog があれば catalog-validate）と入口のスクリプトだけ。evidence-secret-scan・register-branch-guard・pre-push・GitHub Actions は配っていない
- オーケストレーターの推奨と indie の承認: lefthook には足し、main への push の拒否は選べる形にする。GitHub Actions は選んだ人だけに生成する。担当 DEV・期限 2026-12-10 は indie の指定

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

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
