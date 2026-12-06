---
specdojo:
  id: prj-0001:pjr-3eyp-vscode-extension-split-prep
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T12:51:28Z"
  due_on: "2026-12-17"
  block_reason: "integrate failed: uncommitted=1; log=docs/ja/projects/prj-0001/execution/runs/register/PJR-3EYP/20261206T132708Z-67e9c297/integrate.log; files=docs/ja/projects/prj-0001/execution/runs/register/PJR-3EYP/20261206T132708Z-67e9c297/plan.md"
  derived_from:
    - PJR-DK3Q
    - PJR-S3PZ
---

# PJR-3EYP VS Code の拡張を specdojo-vscode へ分ける準備をする

## 1. 概要

移行と一緒に拡張を別のリポジトリへ分けるため、拡張に結びついたテストと root の設定を切り離し、拡張だけで build・test・vsce package が通るようにし、リポジトリの体裁の案を作る

## 2. 入力

- 拡張は移行と一緒に分ける（2026-12-06、利用者）。doc-index.json の schema は PJR-19VW でできた。リポジトリ specdojo/specdojo-vscode は利用者が作り、repos の名前は vscode

## 3. 完了条件

- `packages/vscode-specdojo` に結びついたテスト（`tests/vscode-markdown-table.test.ts`、docs-site の chat のテストのうち拡張に関わる部分、`doc-index.json` の schema のテストのうち拡張が読むキーの部分、worktree の統合テストの拡張の扱い）を、拡張のパッケージの中で流せる形へ移すか、拡張と CLI のどちらのテストかを分ける。分け方と理由を個票の対応結果に書く。
- 拡張だけで依存の導入・build・test・`vsce package` が通ることを確かめる（`packages/vscode-specdojo` で流す）。root の `tsconfig.json`・`package.json`・dependabot の拡張への参照を外せる形にし、外した後も root の `npm test` 相当が通ることを確かめる。保護された設定（root の `package.json`・`.github/dependabot.yml` など）は書き換えず、変更の案を個票の対応結果に書く。
- 拡張が読む `.specdojo/doc-index.json` の形（PJR-19VW の `doc-index.schema.yaml`）への依存と、対応する CLI の版を、拡張の README に書く。
- `specdojo-vscode` リポジトリの README・LICENSE・CI（build・test・`vsce package`）の案を個票の対応結果に書く。
- ドキュメント構成ガイドの拡張の扱いを、別のリポジトリにする前提に直す。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
