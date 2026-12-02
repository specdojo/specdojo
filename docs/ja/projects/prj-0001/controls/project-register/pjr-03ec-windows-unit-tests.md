---
specdojo:
  id: prj-0001:pjr-03ec-windows-unit-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-02T11:17:33Z"
  derived_from:
    - PJR-4RG8
---

# PJR-03EC Windows の単体テストの失敗を直すか、POSIX に頼るものを外す

## 1. 概要

windows-latest と Git Bash の CI で単体テスト 292 ファイル中 49 ファイルが落ちた。子プロセスの終了コードが null、--target-path が区切りの \ を受け付けない、パスの比較の違いなど。製品の不具合は直し、POSIX の挙動に頼るテストは理由を付けて Windows で外す

## 2. 入力

- 2026-12-02 の push（4dd90bf7bd）の onboarding の windows-git-bash ジョブ（Actions の run 46868080353）で、npm run test:unit が 49 ファイル失敗した
- 多い失敗は、子プロセスの終了コードが null（48 件）、--target-path must be a repository-relative path: docs\ja\product\note.md（10 件）、パスの比較の違い、packages/docs-site の `MODULE_NOT_FOUND`

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
