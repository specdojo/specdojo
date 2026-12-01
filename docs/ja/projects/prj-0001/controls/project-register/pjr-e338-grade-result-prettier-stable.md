---
specdojo:
  id: prj-0001:pjr-e338-grade-result-prettier-stable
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
  registered_at: "2026-12-01T22:57:44Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-G09A
  commit_type: fix
  commit_scope: grade
---

# PJR-E338 grade の結果の YAML を prettier と同じ書式で書き、review の統合が止まらないようにする

## 1. 概要

値に二重引用符を含む finding の grade の結果が hook の前後で書式が変わり、review タスクの統合が非対象の変更で止まる不具合を直す（PJR-G09A の対応）

## 2. 入力

- 原因と観測は PJR-G09A の課題内容と入力にある（2026-12-02 の CDFD の track で review のタスク 3 件が止まった）
- 2026-12-02 に利用者が、しばらく指示できない間に実行できる todo を続けて流すことを求めた。オーケストレーターが G09A の対応方針から起票した

## 3. 完了条件

- grade の結果（と done_criteria）の YAML を書く処理を、prettier の書式で整えた後と同じ中身になるように直す（書き出しの設定を合わせる、または書いた後に整える）。どちらにしたかと理由を個票の対応結果に書く。
- schedule の review の段で、checkpoint の後に主の作業ツリーへ grade の結果の未 commit の版が残らないことを確かめる。残る場合は残らないように直す。
- 回帰のテストで、値に `"` を含む finding（anchor など）の grade の結果が、prettier で整えても変わらないことを確かめる。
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
