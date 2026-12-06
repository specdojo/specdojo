---
specdojo:
  id: prj-0001:xer-pjr-t9zs-20261206t225701z-58024b8a
  type: exec-result
  task_id: PJR-T9ZS
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-T9ZS/20261206T225701Z-58024b8a/plan.md
  started_at: "2026-12-06T22:58:06.368Z"
  completed_at: "2026-12-06T23:11:44.017Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: lint-mermaid, test-integration, test-unit"
---

# Edit Result

## 1. 実施内容

- 変わった文書の検査（changed）・mermaid・d2 を `packages/docs-lint` のサブコマンドとして呼べるようにし、`tools/lint-*.mjs` を `packages/docs-lint` の実装を呼ぶ薄い入口に変えた。
- 実装・型宣言・補助スクリプトを `packages/docs-lint/src` へ移し、テストと README を更新した。
- executor の検証では typecheck、対象の単体テスト 10 件、`npm pack` の内容確認が通った。
- 親 runner の検証では `npm run lint:mermaid`、`npm run test:unit`、`npm run test:integration` が失敗した。原因は、sandbox の `npm install` が拒否され、`packages/docs-lint/node_modules` に `mermaid` が無いことである（`Cannot find module 'mermaid'`）。そのため mermaid を実行する検査は未確認のままである。

## 2. 変更ファイル

- `packages/docs-lint/README.md`: 追加したサブコマンド（changed・mermaid・d2）の使い方を追記した。
- `packages/docs-lint/bin/specdojo-docs-lint.js`: changed・mermaid・d2 のサブコマンドを bin に登録した。
- `tests/packages/docs-site/d2.test.ts`: D2 関連の参照先を新しい配置に合わせた。
- `tests/tools/d2-cli.integration.test.ts`: d2 の入口の変更に合わせてテストを更新した。
- `tests/tools/hook-tool.integration.test.ts`: コピー対象に `packages/docs-lint` の bin・src・package.json を足し、`docs-lint/node_modules` へのリンクを足した。
- `tests/tools/lint-changed.test.ts`: changed の移動後の実装を対象にテストを更新した。
- `tests/tools/lint-mermaid.test.ts`: mermaid の移動後の実装を対象にテストを更新した。
- `tools/glob-markdown-files.mjs`: `packages/docs-lint/src` へ移したため削除した。
- `tools/lint-changed.mjs`: docs-lint のサブコマンドを呼ぶ薄い入口に変えた。
- `tools/lint-d2.mjs`: docs-lint のサブコマンドを呼ぶ薄い入口に変えた。
- `tools/lint-mermaid.mjs`: docs-lint のサブコマンドを呼ぶ薄い入口に変えた。
- `tools/mermaid-parse-loader.mjs`: `packages/docs-lint/src` へ移したため削除した。
- `tools/mermaid-parse-worker.mjs`: `packages/docs-lint/src` へ移したため削除した。
- `packages/docs-lint/src/d2-version.d.mts`: `D2_VERSION` の型宣言を追加した。
- `packages/docs-lint/src/d2-version.mjs`: `D2_VERSION` を docs-lint 側にも置いた。docs-site とは依存させず、版の一致はテストで確かめる。
- `packages/docs-lint/src/glob-markdown-files.mjs`: Markdown ファイルの列挙処理を `tools` から移した。
- `packages/docs-lint/src/lint-changed.d.mts`: changed の型宣言を追加した。
- `packages/docs-lint/src/lint-changed.mjs`: 変わった文書の検査を移した。
- `packages/docs-lint/src/lint-d2.d.mts`: d2 検査の型宣言を追加した。
- `packages/docs-lint/src/lint-d2.mjs`: d2 図の検査を移した。
- `packages/docs-lint/src/lint-mermaid.d.mts`: mermaid 検査の型宣言を追加した。
- `packages/docs-lint/src/lint-mermaid.mjs`: mermaid 図の検査を移した。パッケージ自身の `mermaid` 依存を解決して使う。
- `packages/docs-lint/src/mermaid-config.json`: `{}` の仮置きファイルである。コードからは参照されておらず、削除が拒否されたため残っている。
- `packages/docs-lint/src/mermaid-parse-loader.mjs`: mermaid 解析ローダーを移した。
- `packages/docs-lint/src/mermaid-parse-worker.mjs`: mermaid 解析ワーカーを移した。
- `tests/packages/docs-lint/docs-lint-subcommands.test.ts`: docs-lint の新しいサブコマンドを検証するテストを追加した。

## 3. 申し送り

- 親 runner の検証で `lint:mermaid`、`test:unit`、`test:integration` が失敗している。`packages/docs-lint` で `npm install` を流して `mermaid` を入れたうえで再実行し、結果を確かめること。
- `packages/docs-lint/src/mermaid-config.json` は不要な仮置きなので、手で削除すること。
- packages/docs-lint/src/mermaid-config.json（{} の仮置き）は削除コマンドが拒否され残っている。コードからは未参照なので手で消すこと。
- sandbox の npm install が拒否され `packages/docs-lint/node_modules` に mermaid が無い。mermaid を実行するテスト（lint-mermaid.test.ts・hook-tool.integration.test.ts）と mermaid の版の一致テストは親の検証で確かめること。
- root の package.json の scripts は、specdojo-docs-lint changed md|fm・mermaid・d2 を直接呼ぶ案（直接は変えていない）。`parent_validations` も同じサブコマンドに対応づける案を個票の対応結果に書いた。
- docs-lint の exports には何も足していない（サブコマンドは bin 経由）。`D2_VERSION` は docs-lint と docs-site の両方に置き、一致をテストで確かめる。
- tests/tools/hook-tool.integration.test.ts のコピー対象に packages/docs-lint の bin・src・package.json を足し、`docs-lint/node_modules` へのリンクを足した。

## 4. 進め方

`tools/lint-changed.mjs`・`tools/lint-mermaid.mjs`・`tools/lint-d2.mjs` が `packages/docs-lint` と `packages/docs-site` を相対パスで読んでいた。これを `packages/docs-lint` のサブコマンドへ移した。`docs-lint` の exports は増やさず、bin 経由で呼ぶ。`D2_VERSION` は docs-lint と docs-site の両方に置く。
