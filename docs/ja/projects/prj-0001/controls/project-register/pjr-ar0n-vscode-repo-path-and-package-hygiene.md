---
specdojo:
  id: prj-0001:pjr-ar0n-vscode-repo-path-and-package-hygiene
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T22:17:05Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-06T23:06:21Z"
  conclusion: 拡張が `<repo>`:`<path>`[:`<line>`] を repos[].path で解決して開くようにし、解決できないときは repo 名と設定ファイルを示す。拡張のディレクトリに .gitignore・CHANGELOG・LICENSE・整形と lint の設定を置き、package.json（license・test・lint・format・依存の版）はオーケストレーターが承認を得て反映した。.github の案は個票にある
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

| No  | 作業                                                                                                 | 担当               | 状態 | メモ                                                                                                                            |
| --- | ---------------------------------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `<repo>:<path>[:<line>]` の解決を純粋関数に切り出し、拡張の 3 か所を切り替える                       | DEV                | done | `src/repo-path.ts`（純粋）・`src/repo-config.ts`（設定と Git の配置の読み取り）。完了条件 1・2                                  |
| 2   | 解決の単体テストを拡張のパッケージの中に置く                                                         | DEV                | done | `test/repo-path.test.ts`（16 件、Node の test runner）。root の `tests/` から新しく import しない。完了条件 3                   |
| 3   | `.gitignore`・`.gitattributes`・`CHANGELOG.md`・`.editorconfig`・`LICENSE`・整形と lint の設定を置く | DEV                | done | 完了条件 4 のうち `package.json` 以外                                                                                           |
| 4   | 拡張の `package.json` と `package-lock.json` を更新する（`license`・版・scripts・devDependencies）   | オーケストレーター | open | executor の権限設定で `packages/vscode-specdojo/package.json` の編集が拒否された。変更案は対応結果の「`package.json` の変更案」 |
| 5   | 新しいリポジトリの `.github/` の案を書く                                                             | DEV                | done | 対応結果の「新しいリポジトリの `.github/` の案」。root の `.github/` は変えていない。完了条件 5                                 |
| 6   | 拡張の compile・package と、拡張のテスト・lint・整形を確かめる                                       | DEV                | done | root の `typecheck`・`lint:ts`・`test:unit` と `npm test` の全件は親の検証で確かめる。完了条件 6                                |
| 7   | 統合の後に 3 つのリポジトリの試し（`tmp/orchestrator/staging-trial.sh`）を流し直す                   | オーケストレーター | open | 統合の後にオーケストレーターが行う。完了条件 7。行 4 の反映が前提                                                               |

## 5. 対応結果

### 5.1. 実施内容

- 拡張に `src/repo-path.ts` を足した。`parseIndexLocation` が `<path>`・`<path>:<line>`・`<repo>:<path>[:<line>]` を分け、`collectDeclaredRepos` が `.specdojo/specdojo.config.json` と `.specdojo/specdojo.local.config.json`（後が優先）の `projects.<id>.repos[]` を集め、`resolveIndexLocation` が実パスを返す。接頭辞の無い項目は従来どおりワークスペースからのパスとして開く。
- `repos[].path` は CLI と同じくメインの作業ツリーのルートから解決し、複数リポジトリの exec タスクの `project/` worktree では隣の `<repo>/` を使う（`src/repo-config.ts`）。
- 宣言の無い repo、`path` の無い repo、repo の外へ出るパス、手元に無い repo は、開かずに repo 名と設定ファイルを示すメッセージを返す。編集画面のリンクはそのメッセージを出すコマンドへ、`openById` は警告を出し、プレビューは `title` に理由を付けた `span` で表示する。
- 設定ファイルの変更でも索引と repo の宣言を読み直す。
- README の「依存する CLI と schema」に解決の規則を、「開発」にテスト・lint・整形の手順を足した。

### 5.2. `package.json` の変更案

executor では編集できないため、オーケストレーターが `packages/vscode-specdojo/package.json` に次を反映し、拡張のディレクトリで `npm install` して `package-lock.json` を更新する。

- `"license": "MIT"` を足す。
- `devDependencies` の `typescript` を `^6.0.3`、`@types/node` を `^25.9.12` にする（root にそろえる）。`eslint` `^10.15.0`・`typescript-eslint` `^8.74.0`・`eslint-config-prettier` `^10.1.8`・`prettier` `^3.10.1` を足す。
- `scripts` に `"test": "tsc -p tsconfig.test.json && node --test \"out-test/test/**/*.test.js\""`・`"lint": "eslint \"src/**/*.ts\" \"test/**/*.ts\""`・`"format": "prettier --write ."`・`"format:check": "prettier --check ."` を足す。
- 新しいリポジトリの URL が決まったら `repository` を足し、`package` の `--allow-missing-repository` を外す。`repository` が無いと `npx vsce package` は確認を求めて止まる。

### 5.3. 新しいリポジトリの `.github/` の案

- `dependabot.yml`: `npm`（`/`）と `github-actions`（`/`）を週 1 回。今の root の設定から拡張の分の `ignore`（`typescript` と `@types/node` の major、`@types/vscode` の minor と major、`@vscode/vsce` の major）と、devDependencies の group、`commit-message.prefix: build` を引き継ぐ。
- `CODEOWNERS`: `* @naoji3x`（今の root と同じ。独立した担当者が決まったら足す）。
- CI の workflow（`ci.yml`）: `push` と `pull_request` で、`actions/setup-node`（Node 22、`cache: npm`）の後に `npm ci`・`npm run compile`・`npm test`・`npm run lint`・`npm run format:check`・`npx vsce package` を流し、`*.vsix` を artifact に残す。`permissions: contents: read` に絞る。

### 5.4. 検証

- 拡張の compile（`npm run vscode:build`）と VSIX の作成（`npm run vscode:package`、`--allow-missing-repository` 付き）が通った。VSIX には `out/repo-path.js`・`out/repo-config.js`・`LICENSE`・`CHANGELOG.md` が入り、テストと設定ファイルは入らない。
- 拡張のテスト（`tsc -p tsconfig.test.json` の後に `node --test`）は 16 件すべて通った。root の TypeScript 6 で拡張の `tsc --noEmit` も通った。
- 拡張の ESLint 設定と Prettier の検査は、差分なしで通った（`package.json` 未反映のため root の依存を使って確かめた）。

### 5.5. 残課題

- 行 4 の `package.json` と `package-lock.json` の反映（オーケストレーター）。
- 行 7 の 3 つのリポジトリの試し（オーケストレーター）。
- root の `tests/packages/vscode-specdojo/` にある既存のテスト（`chat`・`markdown-table`・`doc-index-contract`）の拡張への移動は `PJR-3EYP` の範囲として残した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2r4-pre-split-audit]]: 根拠の監査（STR-02・POL-02・OTH-03）。
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]]: 拡張が解釈する doc-index の場所の形。
- [[prj-0001:pjr-3eyp-vscode-extension-split-prep]]: 拡張を分ける準備（追跡先）。
