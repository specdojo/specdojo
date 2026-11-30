---
specdojo:
  id: prj-0001:pjr-qj33-sync-branch-refresh-from-develop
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
  registered_at: "2026-11-30T11:17:55Z"
  due_on: "2026-12-10"
---

# PJR-QJ33 登録簿の専用ブランチへ統合ブランチの新しい内容を取り込めるようにする

## 1. 概要

専用ブランチは develop へ取り込むだけで develop の変更が入らず、workflow や設定のファイルが古いままになる。2026-11-30 の CI の変更も専用ブランチに届かず、記帳の push で CI が動き続けている。develop を専用ブランチへ取り込む手順を足す

## 2. 入力

- オーケストレーターの観測（2026-11-30）: CI の変更（d8092a54e0）を develop へ push した後も、project/prj-0001/sync/register は古い workflow のままで、記帳の push で workflow が動いた。専用ブランチに develop を取り込む決まった手順がない
- indie の選択（2026-11-30）: 案 A（取り込みの手順をコマンドに足し、取り込んだ merge を検査で許す）。担当 DEV・期限 2026-12-10 は提案どおり

## 3. 完了条件

- 登録簿の専用ブランチ（`sync` の register・exec-events、互換の `register_sync`）へ、統合ブランチ（develop）の新しい内容を取り込む手順を specdojo のコマンドに足す。コマンドの形（`register branch-push` に指定を足す、新しいサブコマンドにするなど）は executor が決め、理由を書く。取り込みと push は、専用ブランチのロックの中で行う。
- 取り込んだ merge の commit は、専用ブランチの検査（`register branch-check`・pre-commit の `register-branch-guard`・pre-push）で、範囲の外の変更として止めないようにする。統合ブランチにある commit の取り込みだけを許し、専用ブランチの上で登録簿の外のファイルを変える commit は今までどおり止める。
- 取り込みの後に `register branch-merge` で develop へ戻したとき、余計な差が出ないことを確かめる。
- 単体テストまたは統合テストで、取り込み・検査の許し方・止める場合・`branch-merge` の往復を確かめる。
- prj-0001 で、取り込みの後に専用ブランチの workflow のファイルが develop と同じになり、記帳の push で CI が動かないことを、統合の後にオーケストレーターが確かめる手順を書く。
- 登録簿運用ガイドとコマンドリファレンスの記述を直す。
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
