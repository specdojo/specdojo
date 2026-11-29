---
specdojo:
  id: prj-0001:pjr-vrwk-resume-note-escape-placeholders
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
  registered_at: "2026-11-29T13:07:26Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-XFCT
---

# PJR-VRWK 再開の指示の山括弧が plan に素のまま入り、lint で親の検証が落ちないようにする

## 1. 概要

exec run の --resume-note の文を plan に書くとき、山括弧のプレースホルダが素のまま入り lint-fm-changed で親の検証が落ちるため、plan に書く前に安全な形にする

## 2. 入力

- オーケストレーターの観測（2026-11-29）: PJR-XFCT の再開で、指示文の reporter-attempt と山括弧の n が plan の 72 行目に素のまま入り、lint-fm-changed で止まった。plan の行を手で直して流し直した
- 担当 DEV・期限 2026-12-10 は indie の承認（推奨どおり）

## 3. 完了条件

- runner が `--resume-note` の文を plan に書くとき、山括弧のプレースホルダ（`<n>` など）が素のまま入り、frontmatter の lint（`lint-fm-changed`）で親の検証が落ちる（2026-11-29 の PJR-XFCT で起きた）。plan に書く前に、山括弧を含む語をコードの書式で囲むか、別の安全な形にする。
- 直し方は executor が決め、理由を個票の対応結果に書く。すでにコードの書式で書かれた部分は二重に囲まない。
- 山括弧を含む再開の指示で plan を作り、lint が通ることを単体テストまたは統合テストで確かめる。
- コマンドリファレンスの `--resume-note` の記述に、書き方の注意が要れば足す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えず、変更が要る場合は案を個票の対応結果と報告の `handoff` に書く。作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
