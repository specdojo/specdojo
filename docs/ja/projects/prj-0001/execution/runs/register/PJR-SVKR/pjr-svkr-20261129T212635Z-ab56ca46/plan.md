---
specdojo:
  id: prj-0001:xep-pjr-svkr-20261129t212635z-ab56ca46
  type: exec-plan
  rulebook: none
  task_id: PJR-SVKR
  name: "docs-site の型検査が check:release に入っておらず、公開の workflow で初めて止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-SVKR docs-site の型検査が check:release に入っておらず、公開の workflow で初めて止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-SVKR「docs-site の型検査が check:release に入っておらず、公開の workflow で初めて止まる」に対応する。

packages/docs-site の typecheck（tsc -p .vitepress/tsconfig.json）が npm run check と check:release に入っていないため、docs-site-v0.7.0 の公開の workflow の型検査で初めて誤りが見つかった。リリースの前の検査で止まるようにする

## 2. 対象項目

- `id`: PJR-SVKR
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-svkr-check-release-docs-site-typecheck.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-SVKR/pjr-svkr-20261129T212635Z-ab56ca46/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-11-28 の docs-site-v0.7.0 の公開の workflow（run 46143988577）が、.vitepress/config.mts(1003,5) の TS2353（specdojoChannel が Config の型にない）で止まった。手元の check:release・docs:build は通っていた
- 公開は版を 0.7.1 に上げて出し直す（indie の決定、2026-11-28）。型の誤りそのものは feature/prj-0001/docs-site-theme-type で直した
- 担当 DEV・期限 2026-12-31 は indie の指示（2026-11-28）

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

## 再開の指示（2026-11-29T22:27:22.622Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の実行で、tools/run-checks-parallel.mjs の STATIC_CHECKS への docs-site:typecheck の追加とテストの更新は済んだ（作業ツリーに未 commit で残っている）。残りを次のとおり直して完了する。1 つ目: リリースの手順は 2026-11-30 に運用メモから skill prj-0001-release（.agents/skills/prj-0001-release/SKILL.md）へ移したため、運用メモは変えない（オーケストレーターが前回の運用メモの変更を戻した）。前回足した 1 文（静的な検査が 11 段になり docs-site の型検査を含む）は、skill の手順 6 に足す文案として個票の対応結果に書く。skill は保護された設定のため executor は変えない。2 つ目: 型の誤りで止まる確かめは、2026-11-30 にオーケストレーターがこの worktree で行った。config.mts の themeConfig に型にないキーを足して node tools/run-checks-parallel.mjs を流すと、FAILED docs-site:typecheck と TS2353 で止まり、戻すと型検査が通った。この結果を確認結果に書き、requires_human を外す。3 つ目: npm run docs:build と docs-site の typecheck は executor の検証に挙げない。挙げる場合は status を passed とし、summary にオーケストレーターが実行した結果であることを書く。not_run とは書かない。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
