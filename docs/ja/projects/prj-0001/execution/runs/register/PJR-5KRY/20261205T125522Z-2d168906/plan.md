---
specdojo:
  id: prj-0001:xep-pjr-5kry-20261205t125522z-2d168906
  type: exec-plan
  rulebook: none
  task_id: PJR-5KRY
  name: "リリースの PR から公開の後の確かめまでを流すスクリプトを用意する"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: OPS
---

# Edit Plan: PJR-5KRY リリースの PR から公開の後の確かめまでを流すスクリプトを用意する

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-5KRY「リリースの PR から公開の後の確かめまでを流すスクリプトを用意する」に対応する。

利用者が毎回手で行っている main への PR の作成・CI の待ち・merge・タグの push・公開の workflow の待ち・公開の後の確かめを、prj-0001 だけで使う tools/release/publish.mjs にまとめる。npm の公開の承認（npm stage approve）は 2FA を通すため利用者が行う

## 2. 対象項目

- `id`: PJR-5KRY
- `type`: todo
- `priority`: medium
- `owner`: OPS
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-5kry-release-publish-script.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-5KRY/20261205T125522Z-2d168906/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-05）: リリースは定型業務なので、利用者が手で流している部分をスクリプトにする。担当は OPS、期限は 12/17
- オーケストレーターの案（利用者が了承）: 置き場は prj-0001 だけで使う tools/release/publish.mjs（配る package には入れない）。段は PR の作成・CI の待ち（止めない扱いの CodeQL などは除く）・merge commit での merge・package.json の版からのタグ（`v<版>`・`docs-site-v<版>`・`docs-lint-v<版>`、版を上げていない package は打たない）の作成と push・公開の workflow の待ちと stage の ID の表示・承認の待ち・公開の後の確かめ（npm の latest・provenance・Pages の deploy）。段ごとに確認を挟み、--yes で飛ばせる。止まったら同じコマンドで続きから再開できる
- main への merge とタグの push はオーケストレーターに禁じた操作のため、このスクリプトは利用者だけが流す。npm stage approve は 2FA を迂回する token では 401 になるため自動にしない（skill prj-0001-release の手順 9）
- v0.13.0 のときの実績: PR #50（release: v0.13.0、project/prj-0001/develop → main）、タグ 3 つを merge commit に軽量タグで付けた。公開の workflow は Publish specdojo to npm・Publish @specdojo/docs-site to npm・Publish @specdojo/docs-lint to npm と Deploy VitePress site to GitHub Pages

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

## 再開の指示（2026-12-05T13:09:28.445Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の単体テストで tests/tools/release-publish.test.ts の 3 件が落ちた。(1) runs all 8 steps end-to-end: unexpected command: npm view @specdojo/docs-site dist-tags.latest。(2) --dry-run: unexpected command in dry-run: npm view @specdojo/docs-site dist-tags.latest。(3) resumes from step 8: unexpected command on resume: git fetch origin main --tags。スクリプトが実際に呼ぶコマンドとテストの差し替えがずれている。--dry-run で npm view を呼んでよいか（読み取りなので呼んでよいなら、テストと完了条件の「何も変えない」に合うことを書く）を決め、テストとスクリプトをそろえる。npm run test:unit を手元で流して通ることを確かめる。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
