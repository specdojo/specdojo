---
specdojo:
  id: prj-0001:pjr-25tb-register-branch-skip-heavy-hooks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T05:28:19Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-4EFH
---

# PJR-25TB 登録簿の専用ブランチの commit で、全体を作り直す hook を飛ばす

## 1. 概要

専用ブランチの commit では index-build・register-build・catalog-validate を飛ばし、記帳 1 件の時間を減らす

## 2. 入力

- indie の承認（2026-11-29）: PJR-4EFH の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-4EFH の案 1 の `lefthook.yml` の変更の全文の案を、個票の対応結果と報告の `handoff` に書く。`lefthook.yml` は保護された設定のため executor は変えない。反映は indie の承認のもとオーケストレーターが行う。
-
- 飛ばす条件（専用ブランチの名前、または個票とイベントだけの commit）と、飛ばしても検査が抜けない理由（CLI が commit の前に作り直しと検査を済ませていること）を書く。
-
- 反映した後に、記帳 1 件の時間をオーケストレーターが測り直す手順を書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
