---
specdojo:
  id: prj-0001:pjr-nv08-cdfd-process-groups-catalog
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-01T14:26:47Z"
  due_on: "2026-12-10"
  block_reason: "parent validation failed: validate-schema"
  derived_from:
    - PJR-0YZX
  approach: catalog-planning
  targets:
    - domain:data-flow
---

# PJR-NV08 プロセスグループ別の CDFD をカタログに定める

## 1. 概要

dct-data-flow に、全体概要の 7 つのプロセスグループに対応するプロセスグループ別の CDFD を定め、古いグループ分けのアーカイブの項目を整理する。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 成果物カタログ `dct-data-flow` に、全体概要の CDFD（`cdfd-overview`）の 7 つのプロセスグループに対応するプロセスグループ別の CDFD を、1 グループ 1 項目で定める。`local_id`・名前・置き場（カタログの `base_path` の下）・rulebook（`specdojo:cdfd-rulebook`）・実装の根拠（`evidence_refs`）を書く。`local_id` は短く分かりやすい名前にし、`T-CDFD-PROCESS-GROUPS-<local_id>-<段>` が長くなりすぎないかは気にしなくてよい（長い ID は schedule が短くする）。
- 古いグループ分けの項目（置き場が `/archive/ja/product/trash/` のもの）の扱いを決める。新しい 7 項目と対応するものは置き換え、対応しないものはカタログから外すか、アーカイブのまま残すかを executor が決め、理由を個票の対応結果に書く。ユースケース別の CDFD（`cdfd-uc-*`）と全体概要は変えない。
- 全体概要の CDFD の「詳細 CDFD 一覧」の章を、新しい 7 項目に合わせる（文書の中身はまだ作らない）。
- `npm run validate:catalog`（または `catalog validate`）・`npm run -s lint:md`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の計画のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
