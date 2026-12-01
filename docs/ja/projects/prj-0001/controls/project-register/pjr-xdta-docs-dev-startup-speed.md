---
specdojo:
  id: prj-0001:pjr-xdta-docs-dev-startup-speed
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
  registered_at: "2026-12-01T21:37:33Z"
  due_on: "2026-12-10"
  commit_type: perf
  commit_scope: docs-site
---

# PJR-XDTA npm run docs:dev の起動を速くする

## 1. 概要

docs:dev の起動の段ごとの時間を測り、変わっていない図の SVG を作り直さないなど、遅い段を直す

## 2. 入力

- npm run docs:dev は、生成物の再生成（docs:generate:fresh）の後に docs-site の dev を起動する。以前の調べでは、起動時の Mermaid の SVG の作り直しが主な待ち時間とみられた（2026-12-02 は測り直していない）
- 2026-12-02 に利用者が推奨の案（まず段ごとに測り、遅い段を直す）で進めることを決めた

## 3. 完了条件

- このリポジトリで `npm run docs:dev` の起動を、変更が無い 2 回目の起動と、文書を 1 つ変えた後の起動について、段ごと（生成物の再生成、Mermaid、D2、VitePress の起動）に測り、個票の対応結果に表で書く。
- いちばん遅い段を直す。例: 図の元の中身が変わっていない SVG は作り直さず前回のものを使う、変えた図だけ作り直す。`docs:build` の出力（SVG と HTML）は直す前と同じになることを確かめる。
- 直しの前後の起動の秒数を個票の対応結果に書く。
- 単体テストで、変わっていない図を作り直さないことと、変えた図だけ作り直すことを確かめる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。`package.json` の script の変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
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
