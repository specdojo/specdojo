---
specdojo:
  id: prj-0001:pjr-rczk-document-history-command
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
  registered_at: "2026-12-01T13:53:10Z"
  due_on: "2026-12-10"
---

# PJR-RCZK 文書ごとの変更の履歴を出すコマンドを足す

## 1. 概要

記帳の commit に埋もれる文書の改変の履歴を、doc id から取り出せるようにする。commit の文の Refs から登録簿の項目へたどれるようにし、文書サイトでの表示も検討する。

## 2. 入力

- プロジェクトドキュメントをプロジェクトリポジトリへ分けると prj-overview などの改変の履歴が記帳に埋もれるため、文書ごとの履歴を出すコマンドで解く（2026-12-01 の利用者の判断）。

## 3. 完了条件

- doc id を渡すと、その文書の変更の履歴を出すコマンドを足す（例 `specdojo index history <doc-id>`）。commit の日付、subject、commit の文の `Refs:` にある登録簿の項目 ID、ファイルの名前の変更をたどった結果を出す。登録簿の記帳の commit（専用ブランチからの merge を含む）は既定で除く。
- 文書サイトの各ページに、最終更新の日付と、変更の履歴（関係した登録簿の項目へのリンク付き）を出せるようにするかを executor が決め、出す場合は既定で有効にするかも決める。決めた内容と理由を個票の対応結果に書く。
- 文書の履歴は、リポジトリの履歴を書き換えないかぎり git から作る。生成物は git 管理に入れない。
- 単体テストまたは統合テストで、記帳の commit が除かれること、名前の変更をたどること、`Refs:` の項目 ID を拾うことを確かめる。
- コマンドリファレンスと、文書の運用を書いたガイドを直す。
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
