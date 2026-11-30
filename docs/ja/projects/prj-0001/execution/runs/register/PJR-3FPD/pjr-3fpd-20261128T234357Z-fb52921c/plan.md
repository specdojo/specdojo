---
specdojo:
  id: prj-0001:xep-pjr-3fpd-20261128t234357z-fb52921c
  type: exec-plan
  rulebook: none
  task_id: PJR-3FPD
  name: "README と package.json の紹介文を Continuous Specification Engineering の位置付けに合わせる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
---

# Edit Plan: PJR-3FPD README と package.json の紹介文を Continuous Specification Engineering の位置付けに合わせる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-3FPD「README と package.json の紹介文を Continuous Specification Engineering の位置付けに合わせる」に対応する。

README 冒頭と package.json の description を、specdojo-philosophy の分野の定義（Continuous Specification Engineering）に合わせて直す。prj-0002 の PJR-P8G7 から移した

## 2. 対象項目

- `id`: PJR-3FPD
- `type`: todo
- `priority`: medium
- `owner`: BA
- `due`: _TODO_
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-3fpd-readme-cspe-positioning.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-3FPD/pjr-3fpd-20261128T234357Z-fb52921c/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- prj-0002 の PJR-P8G7 から移した。specdojo 本体の修正は prj-0001 の責務にすると indie が決めた（2026-11-29）。prj-0001 の同期ブランチの設定は prj-0002 を知らないため --from で指せず、ここに書く。
- 正本は specdojo-philosophy の「分野: Continuous Specification Engineering」の章（定義の文・近い概念との関係・略称の扱い）。2026-11-29 の時点で、この章は prj-0002 の develop（commit 58d39fc6e3、prj-0002 の PJR-PW1Y）にだけあり、prj-0001 の develop にはない。章が prj-0001 に入るまで着手しない。
- README 冒頭の「SpecDojo は、Spec道（仕様道）の道場です。」を「SpecDojo は、Continuous Specification Engineering（愛称 Spec道）を実践する道場です。」の趣旨に直し、続く文の「仕様駆動開発のツールに対しては、その上流で…」は残す。定義の文と関係の表は再掲せず、正本の章を参照する一文を置く。参照の表示名は正本の H1 の「SpecDojo の考え方」に合わせる。
- 略称は CSpE（正本の「略称の扱い」）。使う場合は初出を「Continuous Specification Engineering（CSpE）」とする。CSE などの別の略称を書かない。
- package.json は保護された設定のため、executor は変えない。prj-0002 の P8G7 で作った description の案: A dojo for Continuous Specification Engineering (CSpE), the discipline of keeping specifications and designs current: record decisions with a register, author specs with kata, verify them through grading, and keep sharpening them with AI.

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
