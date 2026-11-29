---
specdojo:
  id: prj-0001:pjr-8tpf-smoke-merge-register-branch-after-reopen
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T00:36:03Z"
  derived_from:
    - PJR-0FBB
---

# PJR-8TPF exec smoke で、reopen の後に登録簿の専用ブランチを取り込んでから exec run を始める

## 1. 概要

register_sync が有効な project で、exec smoke が reopen の記帳を統合先へ取り込んでから exec run を始めるようにする

## 2. 入力

- PJR-0FBB の対応として起票した。原因と観測は PJR-0FBB の入力にある
- indie の留守の間にオーケストレーターが流す（2026-11-29、自立的に進める指示）。担当 DEV は種類から入れた。期限は未定

## 3. 完了条件

- `exec smoke` は、`register_sync` が有効な project では、確認用の個票への対象の記帳と reopen の後、`exec run` を始める前に、登録簿の専用ブランチを統合先へ取り込む（`register branch-merge` と同じ処理）。`register_sync` が無効な project では、今までどおりの手順で動く。
- `--dry-run` の出力に、取り込みの段（`[smoke:...]` の形）を表示する。
- 取り込みに失敗したら `exec run` を始めず、段の名前と原因を示して終了コード 1 で止まる。
- 単体テストまたは統合テストで、次を確かめている。
  - `register_sync` が有効な project で、done の確認用の個票を reopen した後の `exec run` が、open の個票を読んで始まる。
  - `register_sync` が無効な project では取り込みの段が動かない。
  - 取り込みに失敗したときは `exec run` を始めない。
- [[specdojo:command-reference|コマンドリファレンス]] の「統合後の runner 動作確認」に、取り込みの段を書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                   | 担当         | 状態 | メモ |
| --- | ------------------------------------------------------ | ------------ | ---- | ---- |
| 1   | 実装を直す                                             | DEV          | open | -    |
| 2   | テストを書き、型検査・lint・単体テストと親の検証を通す | DEV          | open | -    |
| 3   | 統合の後に JSEY で runner の動きを確かめる             | orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
