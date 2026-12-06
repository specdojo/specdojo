---
specdojo:
  id: prj-0001:xer-pjr-av74-20261206t221834z-a5f8870c
  type: exec-result
  task_id: PJR-AV74
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AV74/20261206T221834Z-a5f8870c/plan.md
  started_at: "2026-12-06T22:18:42.938Z"
  completed_at: "2026-12-06T22:31:33.229Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 完了条件 1〜6 の作業を終えた。BRK-01 の 2 テストを fixture と一時ディレクトリへ切り離し、境界の検査を複数引数の join と任意の root 変数名に広げて検出・許可のテストケースを足した。docs-site の chat・doc-index テストから拡張の import を共有 helper と fixture へ寄せ、横断テスト 4 件を tests/repo/ へ移して vitest の記述ルールに置き場を書いた。設定の案（BRK-02・03・04・07）は個票の対応結果に書いた。完了条件 7 の試しの流し直しは、統合の後にオーケストレーターが行う。

## 2. 変更ファイル

- `.github/instructions/vitest.instructions.md`: 変更、+2 / -0 行
- `tests/docs/specdojo/schemas/sch-strategy-schema.test.ts`: 変更、+3 / -2 行
- `tests/packages/docs-site/chat.test.ts`: 変更、+12 / -302 行
- `tests/project-docs-boundary.test.ts`: 削除、+0 / -70 行
- `tests/repo/package-distribution.integration.test.ts`: 名前の変更（tests/package-distribution.integration.test.ts から）、+1 / -1 行
- `tests/repo/test-environment.integration.test.ts`: 名前の変更（tests/test-environment.integration.test.ts から）、+5 / -5 行
- `tests/repo/vitest-config.test.ts`: 名前の変更（tests/vitest-config.test.ts から）、+6 / -6 行
- `tests/src/docs/doc-index-schema.test.ts`: 変更、+8 / -5 行
- `tests/src/exec/event-records.test.ts`: 変更、+1 / -0 行
- `tests/src/grade/grade.test.ts`: 変更、+36 / -8 行
- `vitest.unit.config.ts`: 変更、+1 / -0 行
- `tests/fixtures/chat/renderer-parity.json`: 追加、+80 / -0 行
- `tests/fixtures/doc-index/extension-read-keys.json`: 追加、+5 / -0 行
- `tests/fixtures/project-docs/prj-0001/schedule/sch-strategy-launch.yaml`: 追加、+142 / -0 行
- `tests/helpers/chat-renderer-suite.ts`: 追加、+291 / -0 行
- `tests/packages/vscode-specdojo/chat.test.ts`: 追加、+10 / -0 行
- `tests/packages/vscode-specdojo/doc-index-contract.test.ts`: 追加、+24 / -0 行
- `tests/repo/project-docs-boundary.test.ts`: 追加、+195 / -0 行

## 3. 申し送り

- 完了条件 7: 統合の後にオーケストレーターが tmp/orchestrator/staging-trial.sh を流し直す。specdojo-cli の振り分けから packages/vscode-specdojo に加えて tests/packages/vscode-specdojo/（拡張のテスト 3 件。PJR-3EYP で拡張へ移る）も外し、root の tsconfig.json から拡張の参照を外し、.specdojo/index-config.yaml を `locales: [ja, en]` だけに、specdojo.config.json を tests/fixtures/project-docs/specdojo-cli.config.json（`projects: {}`）にして流す。
- specdojo-cli の設定の案（BRK-02）: .specdojo/index-config.yaml は `locales: [ja, en]` だけにする（`nested_id_files` の pm-review-viewpoints は specdojo-specdojo に残す）。specdojo.config.json は tests/fixtures/project-docs/specdojo-cli.config.json を使う。projects が空なら specdojo build は yaml-pages build と index build だけを流す（src/build/build.ts の `isStepApplicable`）ため、試しの docs:build を止めた exec refresh の失敗は起きない。コードを読んで判断しただけで、実行はしていない。
- specdojo-specdojo の .remarkrc.yaml の案（BRK-02）: plugins を @specdojo/docs-lint/remark/no-unescaped-angle-placeholder と @specdojo/docs-lint/remark/frontmatter-ajv2020 に替える。`schemaRules` は `docs/ja/projects/**` を対象にする規則だけを残す。schema は入れた specdojo パッケージから解決される（`resolveSpecdojoAssetPath`）ため、specdojo と @specdojo/docs-lint を devDependencies に入れる。remark-md-content は入れない。
- `parent_validations` の案（BRK-03）: specdojo-specdojo の exec-defaults.yaml で、project には lint-md-changed・lint-fm-changed・lint-md・lint-fm・validate-schema を置く。repo: cli には lint-ts・typecheck・test-unit・test-integration・test-docs に加えて lint-md-changed・lint-fm-changed・lint-mermaid・lint-d2・validate-schema を置く（paths は cli 側のパスとして使い、`docs/*/projects/*/0*/**/*.md` は外す）。PJR-WW5X の案の repo: core は cli に読み替える。
- `tools/lint-*.mjs` の代わり（BRK-03）: @specdojo/docs-lint に lint-changed・mermaid・d2 のサブコマンドを足す項目を起こすのを推す。起こすかは利用者の判断が要る。入るまでは project の lint:md:changed・lint:fm:changed を `node_modules` の specdojo-docs-lint へ変えたファイルを渡す script で代え、project 文書の lint-mermaid・lint-d2 は割り当てない。
- `post_integration` と trace touched の案（BRK-04）: specdojo-specdojo の exec-defaults.yaml から `post_integration` を外し、dist は specdojo-cli の post-merge hook（tools/build-if-stale.mjs）と `repos[].setup.build` で保つ。trace touched は日次の rtn-trace-stale-report を主にし、trace-touched.yml と hook の検査は両方のリポジトリから外す。
- BRK-07 の切り替え表は個票の対応結果（設定の案）にある。catalog-validate-if-configured.mjs・`check-*-push.mjs`・check-evidence-secrets.yml・`orch:*` と `vscode:*` の scripts・運用メモの `npm start --`（6 か所）と `node dist/specdojo.js`（1 か所）・.claude/settings.json の許可が対象。.github/workflows/ と .claude/settings.json は読めない設定だったため、監査の記載をもとに書いた。
- PJR-3EYP への申し送り: tests/packages/vscode-specdojo/ の 3 件を拡張へ移すとき、tests/helpers/chat-renderer-suite.ts と tests/fixtures/chat/・tests/fixtures/doc-index/ の写しも持っていく。tests/src/exec/worktree.integration.test.ts の拡張との結合は本項目では扱っていない。
- 完了条件に無い追加: prj-0001 の実際の記録を意図して読み、記録が無ければ飛ぶ tests/src/exec/event-records.test.ts が新しい検出に引っかかったため、`project-docs-boundary: allow` の目印と理由で除外できるようにした。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
