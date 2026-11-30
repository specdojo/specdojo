---
specdojo:
  id: prj-0001:pjr-zxc8-run-record-short-paths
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
  registered_at: "2026-11-30T12:22:59Z"
  due_on: "2026-12-10"
---

# PJR-ZXC8 実行記録のパスを短くし、Windows でも clone できるようにする

## 1. 概要

run のディレクトリ名がタスクの ID を 2 回繰り返し、実行記録のパスが最長 263 文字になって Windows の既定の上限（260 文字）を超え、clone で展開できない。利用者のリポジトリでも同じことが起きるため、置き場を短くする

## 2. 入力

- indie の報告（2026-11-30）: specdojo を Windows で clone すると、ファイル名が長くて展開できないものがいくつかあった
- オーケストレーターの確認（2026-11-30）: 26,433 件のうち 230 文字を超えるパスが 96 件、240 文字を超えるものが 59 件、最長 263 文字。すべて docs/ja/projects/prj-0001/execution/runs/ の下で、runs/schedule/`<タスク ID>`/`<タスク ID>-<日時>-<識別子>`/ のようにタスクの ID を繰り返している
- 当面の回避は、Windows の長いパスの設定と core.longpaths、WSL2 への clone、sparse-checkout で runs を外すこと。担当 DEV・期限 2026-12-10 は indie の指定

## 3. 完了条件

- 実行記録のパスを短くし、Windows の既定のパスの長さの上限（260 文字）でも clone できるようにする。新しい run の置き場は、タスクの ID を繰り返さない形（例: `runs/<種類>/<タスク ID>/<日時>-<識別子>/`）にする。形と識別子の長さは executor が決め、理由を書く。
- run の中の長いファイル名（`parent-validation-attempt-<n>-<検証>.attempt-<n>.log`・`parent-validation-metrics.jsonl` など）を短くするかを決め、短くする場合は読む側（runner・`exec validate --records-only`・pre-push と CI の検査・ガイドの配置の木・テスト）をすべて合わせる。
- 既にある実行記録の扱いを決める。古い置き場も読めるようにするか、移し替えのコマンドを用意するかを executor が決め、理由を書く。移し替える場合は、prj-0001 の既存の記録で何件・何文字まで縮むかを `--dry-run` で示す手順を書く。
- 置き場の長さの目安（リポジトリの根からの最長のパス）を決め、prj-0001 の今の実行記録の最長 263 文字が、その目安で何文字になるかを個票の対応結果に書く。
- 単体テストまたは統合テストで、新しい置き場への記録の書き出し、古い置き場の読み込み（または移し替え）、記録の配置の検査を確かめる。
- 実行記録の配置を書いたガイド（plan と result のライフサイクルのガイド、ドキュメント構造ガイドなど）とディレクトリ構成リファレンス、コマンドリファレンスを直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。置き場が変わる場合は、利用者向けの「移行の注意」の文案も書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
