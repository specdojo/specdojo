---
specdojo:
  id: prj-0001:xep-pjr-9m35-20261129t131822z-51f0c848
  type: exec-plan
  rulebook: none
  task_id: PJR-9M35
  name: "CI で project の repos の置き場がないと、設定の読み込みで exec validate が止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-9M35 CI で project の repos の置き場がないと、設定の読み込みで exec validate が止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-9M35「CI で project の repos の置き場がないと、設定の読み込みで exec validate が止まる」に対応する。

prj-0002 の repos（../specdojo-lp・../specdojo-assets）が CI に無く、設定の検証で Check execution record layout が prj-0002 の develop で毎回失敗する

## 2. 対象項目

- `id`: PJR-9M35
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-9m35-repos-missing-path-in-ci.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-9M35/pjr-9m35-20261129T131822Z-51f0c848/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 由来: prj-0002 のオーケストレーターの対応中に見つけた（2026-11-29）。prj-0001 の同期の設定が prj-0002 を知らないため --from は使えない。
- GitHub の Check execution record layout（exec validate --project prj-0001 --records-only）が、project/prj-0002/develop への push で 2026-11-24 から 8 回すべて失敗している。project/prj-0001/develop では通っている。
- エラーは src/shared/specdojo-config.ts の repos の検証で出る: projects.prj-0002.repos[0].path "../specdojo-lp" does not exist、projects.prj-0002.repos[1].path "../specdojo-assets" does not exist（job 141200207107、commit 6402d586fc）。
- `external_projects` の置き場がない場合の同種の問題は PJR-PS0R で、置き場がないことは警告にとどめ使うときだけエラーにする案 B で直した。repos は PS0R の範囲に入っていない。
- 直し方（対象の project だけ確かめる、--records-only では確かめない、PS0R と同じく警告にする、workflow で必要なリポジトリを checkout する、など）は prj-0001 で決める。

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

## 再開の指示（2026-11-29T14:10:04.893Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の実行で、置き場の無い repos を読み込みでは警告にとどめる直しは済んだ。親の検証の test-unit で、tests/src/shared/local-config.test.ts の validates a local repository path like a shared one and names the local file が、読み込みでエラーになることを期待して落ちた。この項目の方針どおり、読み込みでは警告にとどめ使うときにエラーにする振る舞いが正しいので、このテストの期待値を新しい振る舞いに合わせて直す（警告に local のファイル名が出ること、使う操作でエラーになること）。直した後に npm run test:unit を通す（オーケストレーターの判断、2026-11-29）。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
