---
specdojo:
  id: prj-0001:pjr-jh69-cdfd-lane-shape-compare
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-30T12:37:19Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-HTYM
---

# PJR-JH69 CDFD の担当のレーンを、囲みの形と帯の形で描き比べる

## 1. 概要

PJR-756E でレーンを帯（grid）にせず囲みにした判断を、indie が 2 つの形を見比べて確かめる

## 2. 入力

- indie の指示（2026-11-30、HTYM の 2）: レーンも確認したいので別途 todo を起票する。担当 BA・期限 2026-12-10

## 3. 完了条件

- CDFD のプロセスグループ別の図（`cdfd-sample`）の担当のレーンを、今の囲みの形（ELK の囲みを上から並べる）と、帯の形（`grid-rows` などで横に通した帯）の 2 つで描き比べる。帯の形で線がノードを横切るかなど、PJR-756E で囲みの形を選んだ理由も確かめる。
- 2 つの D2 のコードを個票の対応結果に載せ、indie が見比べられるようにする（描画した画像は統合の後にオーケストレーターが作って示す）。どちらを採るかは indie が決め、採ると決まった形を rulebook と sample に反映するのは次の回で行う。
- この回では rulebook と sample を変えない。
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
