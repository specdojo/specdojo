---
specdojo:
  id: prj-0001:pjr-00ek-register-commit-fewer-status
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T05:31:02Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-4EFH
---

# PJR-00EK 記帳の commit で git の status を取り直す回数を減らす

## 1. 概要

register の記帳の --commit で、作業ツリーの全体の走査（status）の回数を減らす

## 2. 入力

- indie の承認（2026-11-29）: PJR-4EFH の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-4EFH の案 3 として、`register ... --commit` の 1 件の記帳�
- 行う作業ツリーの全体の走査（status にあたる処理、約 7 回）を、結果の使い回しか範囲の絞り込み�
- 減らす。
-
- 直す前と後の回数を、個票の対応結果に書く。
-
- 走査を減らしても、専用ブランチの未 commit の変更を見落とさないことを、単体テストまたは統合テスト�
- 確かめる。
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
