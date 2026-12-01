---
specdojo:
  id: prj-0001:pjr-d57f-cdfd-process-groups-strategy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-01T14:27:00Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-0YZX
  depends_on:
    - PJR-NV08
  approach: strategy-planning
  targets:
    - track:cdfd-process-groups
---

# PJR-D57F プロセスグループ別の CDFD の strategy と track を作る

## 1. 概要

track cdfd-process-groups の strategy を作り、schedule build で track を作る。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- track `cdfd-process-groups` の strategy（`sch-strategy-cdfd-process-groups.yaml`）を作る。範囲は `dct-data-flow` のプロセスグループ別の CDFD の 7 項目とする。`approach_rules` の intent は、今の SpecDojo のコマンドと runner の動きから復元するため `reflect-implementation` を基本とし、違う intent が要る項目があれば理由を書く。
- `schedule strategy generate --track cdfd-process-groups` で strategy を生成し、`schedule build --track cdfd-process-groups` で track を作る。担当のロールは BA を基本とし、確定（finalize）は人のタスクにする。
- 作った track で、タスク ID が 28 文字を超えるものは `T-CDFD-PROCESS-GROUPS-<4 桁>` の形になることと、成果物と段の対応を、個票の対応結果に表で書く。
- `exec validate`・`npm run -s lint:md`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
