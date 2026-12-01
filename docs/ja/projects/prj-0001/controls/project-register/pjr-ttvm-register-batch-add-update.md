---
specdojo:
  id: prj-0001:pjr-ttvm-register-batch-add-update
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T13:57:33Z"
  due_on: "2026-12-10"
---

# PJR-TTVM register add と update で、複数の項目を 1 回の commit で記帳する

## 1. 概要

起票と更新が 1 件ごとに 1 commit になり、履歴が記帳で埋まる。複数の項目をまとめて 1 回の記帳と 1 件の commit で起票・更新できるようにする。

## 2. 入力

- 起票のたびに 1 commit、取り込みでさらに merge の commit が増える（2026-12-01 の確認）。v0.12.0 に入れる（2026-12-01 の利用者の判断）。

## 3. 完了条件

- `register add` に、複数の項目をまとめて起票する入口を足す（例 `--batch <file>`）。ファイルには項目ごとに、type・タイトル・説明・topic・優先度・担当・期限・difficulty・`--from`・`--depends-on`・入力・章（完了条件など）を書ける。書式（YAML など）と項目の書き方は executor が決め、schema で検査する。
- まとめた起票は、1 回の記帳（ロック・`register build`）と 1 件の commit で行う。commit の文の subject と `Refs:` には、起票したすべての項目 ID が入るようにする（`{id}` の扱いを、複数の項目に広げる）。
- 1 件でも検査に落ちた場合は、どの項目も書かずに止める。`--dry-run` では、振る ID（仮）と生成する個票を示す。
- `register update` も、複数の `--id` を 1 回の記帳と 1 件の commit で更新できるようにする。章の置き換えを項目ごとに指定する方法（ファイルでの指定など）は executor が決める。
- 登録簿の専用ブランチを有効にした project でも、同じく 1 件の commit になることを確かめる。
- 単体テストまたは統合テストで、まとめた起票の commit が 1 件であること、検査に落ちたときに何も書かないこと、`update` の複数の項目を確かめる。
- コマンドリファレンス、登録簿の運用のガイド、オーケストレーターの skill（完了条件の書き方など、起票の手順を書いたもの）を直す。オーケストレーターの本文（指示）を変える必要があれば、保護された設定として案を個票の対応結果に書く。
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
