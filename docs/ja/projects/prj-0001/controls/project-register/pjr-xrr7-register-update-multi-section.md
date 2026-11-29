---
specdojo:
  id: prj-0001:pjr-xrr7-register-update-multi-section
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
  registered_at: "2026-11-29T05:29:41Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-4EFH
---

# PJR-XRR7 register update の --section と --section-file を繰り返し指定できるようにする

## 1. 概要

register update で複数の章を 1 回の記帳・1 回の commit で書けるようにする

## 2. 入力

- indie の承認（2026-11-29）: PJR-4EFH の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- `register update` の `--section` と `--section-file` を繰り返し指定�
- き、指定した順に組にして複数の章を 1 回の記帳と 1 回の commit �
- 書けるようにする（PJR-4EFH の案 4）。
-
- `--section` と `--section-file` の数が合わないときは、記帳の前にエラー�
- 止まる。1 つだけ指定する今の使い方は変えない。
-
- 単体テストまたは統合テスト�
- 、2 つの章を 1 回�
- 書けること、数が合わないときに止まること、1 つだけの指定が今ま�
- どおり動くことを確かめる。
-
- コマンドリファレンスの `register update` の記述を直す。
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
