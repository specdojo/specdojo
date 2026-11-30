---
specdojo:
  id: prj-0001:pjr-jh69-cdfd-lane-shape-compare
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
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

- CDFD の 3 つの sample（`cdfd-overview-sample`・`cdfd-sample`・`cdfd-uc-sample`）について、担当のレーンを帯の形（`grid-rows` などで横に通した帯）で描いた版を、それぞれ別のファイルとして作る（indie の指示、2026-11-30）。今の sample は変えず、見比べられるようにする。
- 置き場は今の sample と同じ `docs/ja/specdojo/samples/` とし、ファイル名と id は今の sample の名前の `-sample` の前に `-lanes` を付ける（例: `cdfd-lanes-sample`）。frontmatter の `status` は `draft` とし、正の sample ではないこと、どちらを採るかは indie が決めることを冒頭の 1 文に書く。
- 図の中身（プロセス・データストア・受け渡し・参加者）は今の sample と同じにし、レーンの描き方だけを変える。全体概要（`cdfd-overview`）とユースケース別（`cdfd-uc`、シーケンス図）でのレーンの表し方は、それぞれの図の種類に合う形を executor が決め、理由を個票の対応結果に書く。
- 帯の形にしたときに線がノードを横切るかなど、PJR-756E で囲みの形を選んだ理由に当たる点を、3 つの図ごとに個票の対応結果に書く。
- この回では rulebook と今の sample を変えない。採ると決まった形の反映と、採らない方のファイルの削除は次の回で行う。
- `npm run -s lint:md`・`npm run lint:d2`・`npm run lint:mermaid` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（draft の比較の版は利用者向けの事項にしない）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
