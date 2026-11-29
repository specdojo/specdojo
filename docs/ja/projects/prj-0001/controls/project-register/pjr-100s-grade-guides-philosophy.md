---
specdojo:
  id: prj-0001:pjr-100s-grade-guides-philosophy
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
  registered_at: "2026-11-29T09:42:53Z"
  due_on: "2026-12-31"
---

# PJR-100S guide・philosophy などを書き方の標準で grade し、改善の周期を回せるようにする

## 1. 概要

kata と同じく、guide・philosophy・standard・reference をそれぞれの書き方の標準で grade し、改善の todo につなげる周期を回せるようにする。grade の対象に足りない点があれば実装する

## 2. 入力

- indie の提起（2026-11-29）: guide や philosophy も kata と同様、grade で評価して改善するサイクルを入れたほうがよい
- オーケストレーターの確認（2026-11-29）: guide-authoring-standard と philosophy-authoring-standard はある。grade の --target は kata と deliverable で、guide は --path で選べるが、評価の物差しの対応は未確認
- 担当 ARC・期限 2026-12-31 は indie の指定

## 3. 完了条件

- guide・philosophy・standard・reference を、それぞれの書き方の標準（guide-authoring-standard・philosophy-authoring-standard・standard-authoring-standard・reference-authoring-standard）を物差しにして `grade` で評価できるかを調べ、結果を個票の対応結果に書く。調べることは、選び方（`--target`・`--path`）、評価の物差しの解決、結果の保存先、`--changed-only` などの選び方が働くかとする。
- 足りない点があれば、`grade` の対象の種類に足す実装を行う。実装する場合は、単体テストまたは統合テストで、guide を 1 本選んで評価の計画を作れることと、物差しに対応する書き方の標準が使われることを確かめる。実装の範囲が大きい場合は、実装を別の todo に分ける案を個票の対応結果に書いて止めてよい。
- kata の grade の周期（評価 → 改善の todo → 型の手直し）と同じ形で、guide などの評価を回す運用の案を、運用メモに足す文案として個票の対応結果に書く。運用メモへの反映はオーケストレーターが行う。
- コマンドリファレンスの `grade` の記述を、実装に合わせて直す。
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
