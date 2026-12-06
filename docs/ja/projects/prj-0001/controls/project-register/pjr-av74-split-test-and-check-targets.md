---
specdojo:
  id: prj-0001:pjr-av74-split-test-and-check-targets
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
  registered_at: "2026-12-06T22:16:43Z"
  due_on: "2026-12-08"
  derived_from:
    - PJR-R2R4
---

# PJR-AV74 分けた後の検査とテストの実行先を整える（試しで残った 4 件を含む）

## 1. 概要

PJR-R2R4 の監査（BRK-01・BRK-02・BRK-03・BRK-04・BRK-07・NAM-09）と、2026-12-07 の 3 つのリポジトリの試し（手元だけ）で残った 4 件を、移す前に直す。`specdojo-cli` だけで単体テスト・文書のテスト・文書サイトの組み立てが通る状態にし、移すときに要る設定の案をそろえる。

## 2. 入力

- 利用者が 2026-12-07 に、R2R4 の仕分けの B1 として起票を承認した（担当 DEV・期限 12/8）

## 3. 完了条件

1. `tests/docs/specdojo/schemas/sch-strategy-schema.test.ts` と `grade.test.ts` が、`docs/ja/projects/` の実文書ではなく `tests/` 配下の fixture を読む（BRK-01）。
2. `tests/project-docs-boundary.test.ts` が、複数引数の `join(..., "projects", ...)` と任意の root 変数名の参照も検出し、その検出を確かめるテストケースがある。
3. docs-site の `chat.test.ts` と `doc-index-schema.test.ts` が、`packages/vscode-specdojo/src/` を import しない（共有のモジュールか fixture へ寄せる）。拡張のソースそのものは変えない。
4. `tests/` 直下の横断テスト 4 件（`package-distribution.integration.test.ts`・`project-docs-boundary.test.ts`・`test-environment.integration.test.ts`・`vitest-config.test.ts`）を `tests/repo/` へ移し、置き場を vitest の記述ルールか該当ガイドに明記する（NAM-09）。`vscode-markdown-table.test.ts` は扱わない。
5. 次の設定の案を、個票の対応結果と報告の `handoff` に書く。保護された設定（`.specdojo/`・`exec-defaults.yaml`・`package.json`・`.claude/settings.json` など）は直接書き換えない。
   - `specdojo-cli` の `.specdojo/index-config.yaml`（`locales: [ja, en]`）と、`projects: {}` にした `specdojo.config.json`（BRK-02、試しの `docs:build` の失敗）。
   - `specdojo-specdojo` の `.remarkrc.yaml` を `@specdojo/docs-lint/remark/*` の公開 export で書く案（BRK-02）。
   - `parent_validations` の各検査をどのリポジトリで流すか（`lint-md-changed`・`lint-fm-changed`・`lint-mermaid`・`lint-d2`・`validate-schema` を `cli` に）と、`specdojo-specdojo` 側の `tools/lint-*.mjs` の代わり（BRK-03）。
   - `post_integration` を `specdojo-specdojo` から外す案と、`trace touched` の扱い（BRK-04）。
   - `../src/` を読む `tools/*.mjs`・`check-evidence-secrets.yml`・`orch:*` などの scripts・運用メモの `node dist/specdojo.js` 前提の切り替え表（BRK-07）。
6. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。
7. 統合の後、オーケストレーターが 3 つのリポジトリの試し（`tmp/orchestrator/staging-trial.sh`、root の `tsconfig.json` から拡張の参照を外した状態）を流し直し、`specdojo-cli` の `test:unit`・`test:docs` が通ることを確かめる。案 5 の設定は試しの中でだけ当てる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
