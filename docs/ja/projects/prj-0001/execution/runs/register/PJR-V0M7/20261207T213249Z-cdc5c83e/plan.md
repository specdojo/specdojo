---
specdojo:
  id: prj-0001:xep-pjr-v0m7-20261207t213249z-cdc5c83e
  type: exec-plan
  rulebook: none
  task_id: PJR-V0M7
  name: "カタログの組み立てが repo 付きのパスを解決するようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-V0M7 カタログの組み立てが repo 付きのパスを解決するようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-V0M7「カタログの組み立てが repo 付きのパスを解決するようにする」に対応する。

S3PZ 作業 17・18 を分けた下書き（staging6、手元だけ）で試したときに見つかった不具合。カタログを `catalog rewrite-repo-paths` で `cli:` 付きにした後、`specdojo build` の `catalog build` の段が、`repos` を宣言しているのに `Undeclared repository "cli" ... (declared: none)` のエラーを 298 件出して止まる。`src/catalog/build.ts` の `buildCatalog` が `validateDctDoc(doc, filePath, knownLocalIds)` を repo の文脈（`repoRoot`・`repoContext`）を渡さずに呼んでいるため。`specdojo build` は exec の worktree の準備でも流れるため、分けた後は `exec run` も準備の段で止まる（下書きで再現）。

## 2. 対象項目

- `id`: PJR-V0M7
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-08
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-v0m7-catalog-build-repo-paths.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-V0M7/20261207T213249Z-cdc5c83e/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- S3PZ 作業 17・18 を分けた下書き（staging6）で試して見つけた。利用者の自律の指示（12/7 夜）の範囲で、移す前に直す項目として起票した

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
