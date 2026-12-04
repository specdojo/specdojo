---
specdojo:
  id: prj-0001:pjr-917v-agy-command-write-bypass
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-04T13:23:59Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: Added edit-role deny rules for in-place rewrites (`sed -i` / `sed --in-place` / `sed -Ei` and similar, `sort -o` / `sort --output`) and for git subcommands that write Git…"
  derived_from:
    - PJR-X0TD
---

# PJR-917V agy の edit の許可の sed などで、保護された設定への書き込みの禁止をすり抜けられる

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- PJR-X0TD の 4 回目（2026-12-04）で、agy の edit の許可（templates/antigravity/settings.edit.json と src/exec/antigravity-session.ts）に、headless で plan の作業ができるよう読み取りのコマンド（pwd・ls・cat・sed・head・tail・rg・grep・find・wc・sort・uniq・cut・diff）と npm -s run などを足した
- オーケストレーターの指摘: sed は -i でファイルを書き換えられる。保護された設定と .git への書き込みは `write_file` の deny で止めているが、command の経路では `write_file` の deny が効かないおそれがある。find -exec・-delete、sort -o、npm run の中のスクリプトなども同じ経路になりうる
- 利用者の判断（2026-12-04）: todo を起票する。担当 DEV、期限 2026-12-17

## 3. 完了条件

- agy の許可の決まり（deny > ask > allow、`command(...)` の単語単位の前方一致。公式の Permissions の CLI 節 <https://antigravity.google/docs/permissions/?tab=cli>）で、edit の役割に許したコマンドのうち、ファイルを書き換えうる使い方（`sed -i`・`find -exec`・`find -delete`・`sort -o` など）を洗い出し、表にして個票の対応結果に書く。
- 書き換えうる使い方を deny で止める（例: `command(sed -i)`）か、許可から外して代わりの手段にするかを決め、理由を書く。前方一致で止めきれない書き方（オプションの順序や結合など）が残る場合は、その範囲と、agy の `--sandbox` で書き込める範囲がどこまでかを、手元の agy 1.5.19 で試して書く。
- 保護された設定・`.git` への書き込みが、runner の統合の前の検査（保護された設定の変更の検出）で止まることも確かめ、command の経路で書かれた場合でも統合されないことを書く。
- 単体テストで、書き換えうる使い方が deny に入ることを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
