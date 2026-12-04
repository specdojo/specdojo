---
specdojo:
  id: prj-0001:xep-pjr-k3n0-20261201t144305z-9e32962f
  type: exec-plan
  rulebook: none
  task_id: PJR-K3N0
  name: "翻訳の古さの判定を、commit のハッシュから正本の中身のハッシュに置き換える"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-K3N0 翻訳の古さの判定を、commit のハッシュから正本の中身のハッシュに置き換える

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-K3N0「翻訳の古さの判定を、commit のハッシュから正本の中身のハッシュに置き換える」に対応する。

`translated\_from.commit` は履歴を移す・消すと判定できなくなる。翻訳した時点の正本の中身のハッシュと日付で古さを判定し、commit のハッシュに頼らないようにする。

## 2. 対象項目

- `id`: PJR-K3N0
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-k3n0-translation-source-hash.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-K3N0/20261201T144305Z-9e32962f/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- なるべく git の commit のハッシュに頼らない設計にする（2026-12-01 の利用者の方針）。判定に commit のハッシュを使っているのは翻訳の古さの判定だけで、ほかの記録は参照が読めなくなるだけである（2026-12-01 の調べ）。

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

## 再開の指示（2026-12-01T15:32:17.695Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証 lint-fm-changed・test-docs・test-unit が落ちた。原因は docs/specdojo/schemas/v1/common-frontmatter.schema.yaml の translated_from で、anyOf の中の required: [source_hash] が properties に source_hash を定めずに書かれ、ajv の strict mode（strict required）で schema を読めないこと。translated_from の properties に source_hash（と日付）を定め、anyOf の各枝が定めたプロパティだけを required にするよう直す。直した後に npm run lint:fm:changed、npm run test:docs、npm run test:unit を流して通ることを確かめる。また tests/src/docs/translation-staleness.integration.test.ts を消しているが、古さの判定の検証が単体テストで置き換わっているかを確かめ、置き換わっていなければ中身のハッシュの方式でテストを書き直す。消した理由と置き換え先を個票の対応結果に書く。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
