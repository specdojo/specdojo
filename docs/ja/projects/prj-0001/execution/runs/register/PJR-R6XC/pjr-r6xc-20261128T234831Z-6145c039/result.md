---
specdojo:
  id: prj-0001:xer-pjr-r6xc-20261128t234831z-6145c039
  type: exec-result
  task_id: PJR-R6XC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R6XC/pjr-r6xc-20261128T234831Z-6145c039/plan.md
  started_at: "2026-11-28T23:48:37.809Z"
  completed_at: "2026-11-28T23:55:16.536Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- specdojo-overview-guide の「SpecDojo Unitと二種類の文書」「プロジェクトの基本的な流れ」を今の仕組みに合わせ（Unit に型を含め、図を別リポジトリ構成の配置で描き直し、epic・catalog-planning・strategy-planning・exec run --auto の流れへ改めた）、全章を philosophy の 2 文書と突き合わせて 3 か所を直した。個票の作業内容と対応結果（洗い出し表・突き合わせ表・philosophy の修正案・CHANGELOG の文案）を記入した。作業内容 4 の indie の確認は open のまま。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更、+39 / -34 行

## 3. 申し送り

- 作業内容 4（文面を indie が確かめる）は人の確認のため open のまま残した。
- 判断: 「成果物から実行管理への展開」の表の `exec run --track` / `--auto` は担当の 2 章の外だが、`--track` は `--auto` と組み合わせて使う絞り込みのため `exec run --auto`（`--track` で絞る）/ `--task` に直した。
- 判断: `catalog_status` は catalog-planning の todo から導く互換用 timeline・dashboard の表示の値で、strategy-planning の前提ではないため、入口の文書では触れないことにした。
- 判断: 型の種別数は型の構成ガイドに合わせて 8 種のまま残し、philosophy が Kata の実体とする実践の型 4 種との関係を本文に明記した（philosophy は変えない完了条件のため）。
- philosophy の修正案: specdojo-philosophy の「三つの概念と役割」の表の下に、philosophy / standard / guide / reference は実践の型を支える文書で型の構成ガイドでは型の 8 種別に含める旨を 1 文足す（個票の対応結果に記載。本タスクでは未変更）。
- CHANGELOG に書く事項（区分 Changed）: 全体概要ガイドの「SpecDojo Unitと二種類の文書」と「プロジェクトの基本的な流れ」を今の仕組みに合わせました。Unit に型を含め、図を別リポジトリ構成の配置で描き直し、epic・`catalog-planning`・`strategy-planning`・`exec run --auto` による流れに改めました。あわせて流（Ryu）の導出と型の 4 種・8 種の関係を SpecDojo の考え方とそろえました（PJR-R6XC）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
