---
specdojo:
  id: prj-0001:pjr-3eyp-vscode-extension-split-prep
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T12:51:28Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T14:19:06Z"
  conclusion: 拡張のテストを 1 本にまとめて tsconfig と .vscodeignore で出力と vsix から外し、拡張の README に依存する doc-index.schema.yaml と CLI の版を書き、構成のガイドを別リポジトリの前提に直した。拡張・root の package.json、root の tsconfig、dependabot、vitest の設定の変更と specdojo-vscode の README・LICENSE・CI は案として個票に書き、移すとき（PJR-S3PZ）に承認を得て反映する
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
- 2 回目（2026-12-06）: 1 回目で拡張のテストを `packages/vscode-specdojo/src/markdown-table.test.ts` へ移したところ、`npm run compile` が TS1259（`node:assert/strict` の default import）で失敗し、テストが拡張の出力（`out/`）にも入った。テストの import を名前空間の import などの形に直し、拡張の `tsconfig.json` でテスト（`*.test.ts`）を compile の対象から外し、`.vscodeignore` でも vsix から外す。PJR-CVP6 が `tests/packages/vscode-specdojo/` へ移した同じテストとの重なりを整理する。拡張の `package.json` は保護された設定のため変えず、テストを流す script と devDependencies の案を対応結果に書く。`npm`・`npx`・`vsce` の実行は、統合の前にオーケストレーターが流して確かめる。

## 4. 作業内容

| No  | 作業                                                                        | 担当 | 状態 | メモ                                                                          |
| --- | --------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 拡張のテストの置き場を整理する                                              | DEV  | done | `src/` に test は無く、PJR-CVP6 の `tests/packages/vscode-specdojo/` に一本化 |
| 2   | 拡張の `tsconfig.json`・`.vscodeignore` でテストを compile と vsix から外す | DEV  | done | `src/**/*.test.ts` を exclude、`out/**/*.test.js` を vsix から除外            |
| 3   | 拡張の README に doc-index schema と CLI の版を書く                         | DEV  | done | schema `version` 1、CLI 0.14.0 以降                                           |
| 4   | ドキュメント構成ガイドを別リポジトリ前提に直す                              | DEV  | done | 10.3.1 の拡張の段落を更新                                                     |
| 5   | `npm`・`npx`・`vsce` の実行確認                                             | DEV  | open | executor の sandbox では流さない。統合前にオーケストレーターが確かめる        |

## 5. 対応結果

実施内容:

- テストの分け方: 拡張の `markdown-table.ts` の純粋関数のテストは、PJR-CVP6 が root に置いた `tests/packages/vscode-specdojo/markdown-table.test.ts` に一本化した。`packages/vscode-specdojo/src/` には `*.test.ts` が無く、1 回目の移動先との重なりは無い。拡張は vscode API に依存する `extension.ts` を含むため、拡張の `out/` に test を入れない方針とした。分離後は同テストを `specdojo-vscode` の `src/markdown-table.test.ts` へ移し、import を `import * as assert from "node:assert/strict"` の名前空間形にして TS1259 を避ける。
- 他のテスト: docs-site の chat のテストは CLI 側の文書サイト実装を検証するため CLI に残す。`doc-index.json` の schema のテスト（`tests/src/docs/doc-index-schema.test.ts`）は schema と拡張が読むキーの契約を確かめるため CLI に残す。worktree の統合テストは拡張を対象にしないため変更なし。
- `packages/vscode-specdojo/tsconfig.json` の `exclude` に `src/**/*.test.ts` を足し、`.vscodeignore` に `out/**/*.test.js` を足した。
- 拡張の README に、依存する `doc-index.schema.yaml`（`version` 1）と対応する CLI（`specdojo` 0.14.0 以降）を書いた。
- `docs-structure-guide.md` の 10.3.1 を、拡張を `specdojo/specdojo-vscode` で管理する前提に直した。

保護された設定の変更案（書き換えていない）:

- 拡張の `package.json`: `scripts.test` に `vitest run`、`devDependencies` に `vitest` を足し、テストは `src/markdown-table.test.ts` に置く。
- root の `package.json`: `packages/vscode-specdojo` への参照（workspaces や script）を削除する。
- root の `tsconfig.json`: 拡張への `references` を削除する。
- `.github/dependabot.yml`: `/packages/vscode-specdojo` の npm エントリを削除し、`specdojo-vscode` 側に同じ設定を置く。
- root の vitest 設定: `tests/packages/vscode-specdojo/` を対象から外す（分離後）。

`specdojo-vscode` の体裁の案:

- README: 概要、導入（`npm ci` → `npm run package` → `code --install-extension`）、依存する CLI と schema の版、対話記法。
- LICENSE: specdojo 本体と同じライセンスを置く。
- CI（GitHub Actions）: `npm ci`、`npm run compile`、`npm test`、`npx vsce package --no-dependencies` を Node 20 で実行し、vsix を artifact に保存する。

CHANGELOG に書く事項:

- VS Code の拡張を `specdojo/specdojo-vscode` へ分離する。
- 拡張は `.specdojo/doc-index.json`（schema `version` 1）を読み、`specdojo` 0.14.0 以降に対応する。

残課題: `npm`・`npx`・`vsce` の実行確認（作業 5）は、統合前にオーケストレーターが流す。`npm test` 相当は親の検証で確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index]]
- [[specdojo:docs-structure-guide]]
