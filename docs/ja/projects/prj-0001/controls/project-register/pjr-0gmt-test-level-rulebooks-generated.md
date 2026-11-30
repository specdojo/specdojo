---
specdojo:
  id: prj-0001:pjr-0gmt-test-level-rulebooks-generated
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T22:58:53Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-N8ZH
---

# PJR-0GMT テストの段の rulebook と sample を、対象別の文書を生成する方針に改める

## 1. 概要

utc・itc・etc・stc・atc と tsp-index の rulebook と sample を、対象別の文書はテストコードとレポートから生成し、手で書くのは自動化しないテストだけにする方針に改める。単体テストに画面の部品のテストを含める

## 2. 入力

- PJR-N8ZH の決定（案 B、indie の承認 2026-11-30）から分けた後続の作業
- 担当 ARC・期限 2026-12-31 はオーケストレーターの推奨で、indie が承認した

## 3. 完了条件

- PJR-N8ZH の決定内容に従い、テストの段（utc・itc・etc・stc・atc）の概要（`<level>c-index`）と対象別（`<level>c-<term>`）の rulebook と sample、tsp-index の rulebook と sample を改訂する。
- 対象別の文書は、テストコードとテストのレポートから生成するビューとし、手で書くのは自動化しないテストのケースだけにする。生成の手順は、PJR-N8ZH の生成のコマンドの todo の実装に合わせて書く。実装の前に書く部分は `_UNDECIDED_` で残し、理由を書く。
- 単体テストの rulebook と sample に、画面の部品のテスト（1 つの部品を描画し、依存を差し替える）を含め、除外の表を直す。テストの単位を部品ごとに切らない決まりは残す。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが opus の評価者で流し、pass でなければ同じ項目の次の回として直す。
- 作業を終える前に `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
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
