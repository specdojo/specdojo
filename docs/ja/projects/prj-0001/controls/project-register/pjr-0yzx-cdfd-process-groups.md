---
specdojo:
  id: prj-0001:pjr-0yzx-cdfd-process-groups
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: cdfd-process-groups
  domains:
    - data-flow
  item_status: open
  priority: high
  owner: BA
  registered_at: "2026-12-01T14:26:36Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-T1D1
---

# PJR-0YZX プロセスグループ別の CDFD を作る

## 1. 概要

全体概要の CDFD の 7 つのプロセスグループについて、プロセスグループ別の CDFD を schedule で作る。BPS の CDFD のプロセス ID の仮定を解く土台にする。

## 2. 入力

- T1D1 の grade で、実行サイクルなどの内部の受け渡しを示すプロセスグループ別の詳細の CDFD がどこにも無いと指摘された（2026-12-01）。
- プロセスグループ別の CDFD を epic の track で作り、正規の手順（epic → カタログ → strategy → schedule）を本物の環境で確かめる。push はこの track で確かめてから行う（2026-12-01 の利用者の判断）。

## 3. 範囲（track と domain）

_TODO_: Frontmatter の `track` が担う範囲と対象 domain、対象外の境界を記載する。

## 4. 完了の判断の基準

- 全体概要の CDFD（`cdfd-overview`）の 7 つのプロセスグループ（プロジェクト構成の構築・管理、register 系、schedule 系、routine 系、実行サイクル、文書の廃棄、Orchestrator）について、プロセスグループ別の CDFD を 1 グループ 1 文書で作る。
- 子 todo でカタログ（catalog-planning）と strategy（strategy-planning）を作り、track `cdfd-process-groups` の schedule で文書を作る。
- 作った文書で、業務プロセス仕様（BPS）の CDFD のプロセス ID の `_ASSUMPTION_` を解ける状態にする（BPS の直しは別の項目で行う）。
- track のタスクがすべて終わり、grade で文書の品質を確かめたうえで、人が close を判断する。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

_TODO_: 完了を判断した根拠と残課題を記載する。未完了の場合は `-` とする。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
