---
specdojo:
  id: prj-0001:xep-pjr-qcv2-20261205t134423z-f5e2339d
  type: exec-plan
  rulebook: none
  task_id: PJR-QCV2
  name: "v0.14.0 をリリースする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-QCV2 v0.14.0 をリリースする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-QCV2「v0.14.0 をリリースする」に対応する。

v0.13.0 の後に close した項目の「CHANGELOG に書く事項」を集めて 0.14.0 の節にまとめ、版を上げる案と main への PR の本文の案を作る。公開は利用者が tools/release/publish.mjs で行う

## 2. 対象項目

- `id`: PJR-QCV2
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-qcv2-release-v0-14-0.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-QCV2/20261205T134423Z-f5e2339d/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-05）: v0.13.0 の後の直しを v0.14.0 としてリリースする（機能の追加があるため minor を上げる）。担当は DEV、期限は 12/17。公開は PJR-5KRY で作った tools/release/publish.mjs を使う
- オーケストレーターの洗い出し（2026-12-05）: v0.13.0 の後に close した主な項目は PJR-FWBW・PJR-3ZT2・PJR-CX0J・PJR-4J1Y・PJR-NE6A・PJR-WG00・PJR-QKZT・PJR-B9FC・PJR-FY4Q。PJR-5KRY は prj-0001 だけで使う道具で CHANGELOG は「なし」。PJR-PCBP は reject（利用側の報告の誤り）
- 登録簿の項目の無い変更: feature/prj-0001/deps-2026-12-05（develop の 18ffd8ccf9）で dompurify 3.5.1（docs-site、high の脆弱性の修正）・minimatch 11.0.10（4 つの lockfile）・@types/node・eslint-config-prettier を上げ、puppeteer 26・@types/vscode・@vscode/vsce の major などを dependabot.yml で除外した。lefthook.yml の format・markdown を tools/hook-tool.mjs から起動するよう替えた（PJR-4J1Y の反映）
- skill prj-0001-release（.agents/skills/prj-0001-release/SKILL.md）の手順に従う。手順 9 は、利用者が project/prj-0001/develop で node tools/release/publish.mjs --version `<版>` --body `<PR の本文のファイル>` を流す形になった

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
