---
specdojo:
  id: prj-0001:pjr-ar0n-vscode-repo-path-and-package-hygiene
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
  registered_at: "2026-12-06T22:17:05Z"
  due_on: "2026-12-08"
  derived_from:
    - PJR-R2R4
---

# PJR-AR0N 拡張が repo 付きのパスを解釈するようにし、拡張のリポジトリの体裁を整える

## 1. 概要

PJR-R2R4 の監査 STR-02・POL-02・OTH-03（拡張の分）への対応。VS Code の拡張が `.specdojo/doc-index.json` の `<repo>:<path>` 形式を解釈できるようにし、`packages/vscode-specdojo/` を単独のリポジトリとして置ける体裁にそろえる。

## 2. 入力

- 利用者が 2026-12-07 に、R2R4 の仕分けの B3 として起票を承認した（担当 DEV・期限 12/8）

## 3. 完了条件

1. 拡張（`entryToUri`・`openById`・`extendMarkdownIt` など）が、`<repo>:<path>[:<line>]` の項目を `.specdojo/specdojo.config.json` と `.specdojo/specdojo.local.config.json` の `repos[].path` から実パスへ解決して開く。接頭辞の無い従来の項目はこれまでどおり開く。
2. 解決できない repo 名や、パスの無い repo の場合は、開こうとして失敗するのではなく、原因（repo 名と設定ファイル）を示すメッセージを出す。
3. 解決の処理は、拡張の中の純粋な関数として切り出し、その単体テストが拡張のパッケージの中にある（root の `tests/` から拡張のソースを import しない）。
4. `packages/vscode-specdojo/` に `.gitignore`（`node_modules/`・`out/`・`*.vsix`）・`CHANGELOG.md`・`.editorconfig`・整形と lint の設定を置く。`package.json` に `license: "MIT"` を入れ、`typescript` と `@types/node` の版を root にそろえる（OTH-03）。
5. 新しいリポジトリの `.github/` に置く `dependabot.yml`・`CODEOWNERS`・CI の workflow の案を、個票の対応結果と報告の `handoff` に書く（今の root の `.github/` は変えない）。
6. 拡張の中で `npm run compile` と `npx vsce package` が通る。root の `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。
7. 統合の後、オーケストレーターが 3 つのリポジトリの試し（`tmp/orchestrator/staging-trial.sh`）を流し直し、`specdojo-vscode` の npm ci・compile・package が通ることを確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
