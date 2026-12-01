---
specdojo:
  id: prj-0001:pjr-bmyx-shorten-task-id-path-limit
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
  registered_at: "2026-12-01T03:21:47Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-ZXC8
  depends_on:
    - PJR-ZXC8
---

# PJR-BMYX 長い schedule のタスク ID を短くし、パスの長さの目安を検査に入れる

## 1. 概要

Windows のパスの上限に、clone した作業ツリーと exec の worktree の両方で収まるように、長い schedule のタスク ID を短くし、パスの長さの目安を検査に入れる。導入のガイドに Windows の長いパスの設定を書く。

## 2. 入力

- PJR-ZXC8 の移し替えの後も、exec の worktree（`<app>-workspace`/worktrees/ の下）では最長のパスが 268 文字前後になり、Windows の上限を超える（2026-12-01 の計算）。
- 利用者の配置は `C:\Users\<name>\workspaces\<app>-workspace\<app>` である（利用者の申告）。
- LongPathsEnabled は管理者の権限が要るため、管理者の権限が無い環境でも効く対策とする。UTC と rand を短くする案は、効果が小さく run ID の互換の手間が要るため採らない（2026-12-01 の会話）。

## 3. 完了条件

- schedule のタスク ID を短くする方法を決めて実装する。今の最長のタスク ID（`T-KATA-WAVE-6-PROJECT-prj-success-criteria-and-acceptance-criteria-sample-090`、89 文字）が、実行記録の置き場、exec のイベントのファイル名、exec の worktree の名前のどれにも入り、パスを長くしている。付け方（strategy の `task_suffix` や track の名前など）と、既にあるタスク ID の扱い（そのまま読めるようにするか）を executor が決め、理由を個票の対応結果に書く。
- パスの長さの目安を決め直す。clone した作業ツリー（例 `C:\Users\<name>\workspaces\<app>-workspace\<app>\`）に加え、exec の worktree（`<app>-workspace\worktrees\<project>-<項目 ID またはタスク ID>\`、リポジトリの根より長い）でも、Windows の上限（終端を除き 259 文字）に収まる長さを目安にする。目安の数字と、その根拠の計算を個票の対応結果に書く。
- 目安を `exec validate --records-only`（または同じ用途の検査）に入れ、超えたパスを誤りとして示す。対象は実行記録と exec のイベントとする。
- prj-0001 の今の記録が、新しい目安で何件超えるかを `--dry-run` などで示す。超えるものが残る場合の扱い（移し替えるか、目安の対象から外すか）を書く。
- 導入のガイドに、Windows で使うときの注意として、clone 先を浅くすること、利用者の権限でできる `git config --global core.longpaths true`、管理者の権限が要る OS の LongPathsEnabled の設定とその限界（git 以外の道具が長いパスを開けないことがある）を書く。
- 単体テストで、新しいタスク ID の付け方と、目安を超えるパスの検出を確かめる。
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
