---
specdojo:
  id: prj-0002:xep-pjr-9gb9-20261128t140911z-27c677d1
  type: exec-plan
  rulebook: none
  task_id: PJR-9GB9
  name: "specdojo-lp を、理解の負債を中心の課題とするメッセージに書き直す"
  mode: edit
  status: ready
  project_id: prj-0002
  origin: register
  owner: BA
---

# Edit Plan: PJR-9GB9 specdojo-lp を、理解の負債を中心の課題とするメッセージに書き直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-9GB9「specdojo-lp を、理解の負債を中心の課題とするメッセージに書き直す」に対応する。

indie の文案（ヒーロー「人類最大の借金、理解の負債。」と「記して、形にして、磨き続ける。」）をもとに、specdojo-lp の日本語の各節を組み直し、Continuous Specification Engineering（CSpE）の名称と位置づけも載せる（PJR-T1TH を含む）

## 2. 対象項目

- `id`: PJR-9GB9
- `type`: todo
- `priority`: medium
- `owner`: BA
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0002/controls/project-register/pjr-9gb9-lp-comprehension-debt-message.md`
- `result`: `docs/ja/projects/prj-0002/execution/runs/register/PJR-9GB9/pjr-9gb9-20261128T140911Z-27c677d1/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 担当 BA・期限 2026-12-31 は indie の指示（2026-11-28）。
- 起票の元: prj-0001 の PJR-6V26（理解の負債を中心の課題として、概要・ガイド・philosophy の記述を見直す）。定義の正本は prj-0001 の `specdojo-philosophy` に置くため、LP の用語・定義はそれと食い違わないようにする。
- PJR-Y5RD（prj-0001）の位置づけ: kata による理解の負債の解消で、シビックテックを持続可能にする。
- PJR-T1TH（Continuous Specification Engineering の名称と位置付けを LP に載せる）は、この todo に含める（indie の指示、2026-11-28）。T1TH の完了条件は下の完了条件に移した。
- Continuous Specification Engineering の略称は CSpE とする。CSE などの別の略称は使わない。
- 文案は indie が作成した（2026-11-28）。次がその全文で、末尾の「実装メモ」は公開する本文に含めない。英語版は英語話者による自然さの確認を経てから出す。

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

## 再開の指示（2026-11-28T14:21:15.260Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- LP の本文の変更は完了条件を満たしているため、specdojo-lp の src と CHANGELOG.md は変えない。specdojo-orchestrator が 2026-11-28 に sandbox の外で specdojo-lp の npm run typecheck（0 errors）と npm run build（成功）を流して確かめた。evidence ではこの 2 つを passed とし、確かめた主体が specdojo-orchestrator であることを summary に書く。npm run validate:history-links の失敗は、統合先の develop に既にある PJR-9TSG の plan の違反で、この項目の範囲の外である。変えた個票が valid であることを記録し、完了の妨げにしない。個票の作業内容の 4 を done にし、対応結果の検証結果を更新して、完了として報告する。

## 再開の指示（2026-11-28T14:25:58.235Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 履歴のリンクの検査は、全体ではなく、この項目で変えた履歴のファイルに絞って流す: node packages/docs-lint/bin/specdojo-docs-lint.js history-links docs/ja/projects/prj-0002/controls/project-register/pjr-9gb9-lp-comprehension-debt-message.md 。全体の npm run validate:history-links は、統合先にもともとある PJR-9TSG の plan の違反で失敗し、この項目の範囲の外のため流さない。PJR-9TSG の plan は直さない。このことを個票の対応結果と報告の handoff に書く。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0002/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
