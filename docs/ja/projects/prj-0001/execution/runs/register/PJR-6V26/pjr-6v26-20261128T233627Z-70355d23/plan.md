---
specdojo:
  id: prj-0001:xep-pjr-6v26-20261128t233627z-70355d23
  type: exec-plan
  rulebook: none
  task_id: PJR-6V26
  name: "理解の負債を中心の課題として、概要・ガイド・philosophy の記述を見直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
---

# Edit Plan: PJR-6V26 理解の負債を中心の課題として、概要・ガイド・philosophy の記述を見直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-6V26「理解の負債を中心の課題として、概要・ガイド・philosophy の記述を見直す」に対応する。

理解の負債が SpecDojo の解くべき中心の課題であることが、prj-0001 の概要・specdojo-overview-guide・philosophy に書かれていない。PJR-Y5RD の決定に沿って記述を見直す

## 2. 対象項目

- `id`: PJR-6V26
- `type`: todo
- `priority`: medium
- `owner`: BA
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-6v26-comprehension-debt-core-message.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-6V26/pjr-6v26-20261128T233627Z-70355d23/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 「理解の負債」が出てくるのは civic-tech-starter-guide（PJR-BXYM）と pm-comprehension-debt-trial-plan だけで、prj-0001 の prj-overview.md・specdojo-overview-guide.md・specdojo-philosophy.md・needs-to-implementation-philosophy.md には出てこない（2026-11-28 の確認）
- 位置づけは PJR-Y5RD で決めた（kata による理解の負債の解消で、シビックテックを持続可能にする）。測り方は PJR-Q5YP、Gas Town との対比は PJR-Q3W9 で扱う
- 全体的に記述の見直しが要る。まずは忘れないように起票し、見直しの範囲（README・英語版を含めるかなど）と完了条件は後で決める。それまで exec に流さない（indie の指示、2026-11-28）
- 担当 BA・期限 2026-12-31 は indie の指示（2026-11-28）
- 範囲は日本語の 4 文書（prj-0001 の `prj-overview`、`specdojo-overview-guide`、`specdojo-philosophy`、`needs-to-implementation-philosophy`）とする。README と英語版（`docs/en/`）は含めず、英語版は翻訳の古さの検査で追う（indie の決定、2026-11-28）。
- indie が作った LP の文案（2026-11-28）を参考にする。理解の負債の定義、「記して・形にして・磨き続ける」の 3 段、既存の道具と「競うよりつなぐ」関係を使う。「人類最大の借金」はブランドの比喩のため、文書には持ち込まない。文案の全文は次のとおり（末尾の「実装メモ」は LP 向けで、この todo では使わない）。prj-0002 の PJR-9GB9 の入力にも同じ全文を載せた。
- Continuous Specification Engineering の略称は CSpE とする。CSE などの別の略称は使わない（indie の指示、2026-11-28）。
- exec に流す前に、この完了条件を indie が確かめる。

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
