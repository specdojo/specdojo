---
specdojo:
  id: prj-0001:pjr-av74-split-test-and-check-targets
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
  registered_at: "2026-12-06T22:16:43Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-06T23:48:09Z"
  conclusion: 実文書を読むテストを fixture へ、拡張のソースを読むテストを外し、横断テストを tests/repo/ へ移した。2 回目で grade の project の解決を root の設定に直し、テストがリポジトリに残すディレクトリを無くした。移すときの設定の案（index-config・specdojo.config・remarkrc・parent_validations・post_integration・切り替え表）は個票にある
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

8. 2 回目: 2026-12-07 の試し（`tmp/orchestrator/staging-trial-v2.sh`、`specdojo-cli` に `tests/fixtures/project-docs/specdojo-cli.config.json` を `projects: {}` の設定として当てた状態）で、`tests/src/grade/grade.test.ts` の 5 件と `tests/src/grade/triggers.test.ts` の 14 件が `Unknown project: prj-0001`（または空の project ID）で落ちた。どちらのテストも、作業ディレクトリ（リポジトリ）の `.specdojo/specdojo.config.json` に project が定義されていることに頼らず、一時ディレクトリの設定だけで通るようにする。ログは `tmp/orchestrator/logs/staging2/cli-test-unit.log` にある。
9. 2 回目: 同じ試しで、単体テストの後に `specdojo-cli` の `docs/ja/projects/prj-0001/`（`controls/project-register`・`execution/grade/generated` など）に空のディレクトリが残り、`docs:build` の `index build` が「Generated project register index is missing」で止まった。テストがリポジトリの中にファイルやディレクトリを作らないように直す（vitest の記述ルール「実リポジトリのファイルをテスト中に上書きする」の禁止）。直したことを、テストの後にリポジトリの中に新しいディレクトリが無いことで確かめる。
10. 2 回目: `npm run test:unit` が通る。統合の後、オーケストレーターが試しを流し直し、`specdojo-cli` の `test:unit`・`test:docs`・`docs:build` が通ることを確かめる。

## 4. 作業内容

| No  | 作業                                                                                            | 担当               | 状態 | メモ                                                                                                                         |
| --- | ----------------------------------------------------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------------------------------------------------------- |
| 1   | `sch-strategy-schema.test.ts` と `grade.test.ts` を実文書から切り離す（BRK-01）                 | DEV                | done | strategy は `tests/fixtures/project-docs/prj-0001/schedule/` を読む。grade apply の 2 件は一時ディレクトリの最小設定で動かす |
| 2   | `project-docs-boundary.test.ts` の検出を複数引数の `join` と任意の root 変数名に広げる          | DEV                | done | 検出・許可のテストケースを追加。意図的な読み取りは許可の目印で除外                                                           |
| 3   | docs-site の `chat.test.ts`・`doc-index-schema.test.ts` から拡張のソースの import を外す        | DEV                | done | 共有 helper と fixture へ寄せ、拡張側のテストは `tests/packages/vscode-specdojo/` に分けた                                   |
| 4   | 横断テスト 4 件を `tests/repo/` へ移し、置き場を規則に書く（NAM-09）                            | DEV                | done | `.github/instructions/vitest.instructions.md` のファイル配置と命名に追記                                                     |
| 5   | 移すときに要る設定の案をまとめる（BRK-02・03・04・07）                                          | DEV                | done | 対応結果の「設定の案」。保護された設定は変えていない                                                                         |
| 6   | `typecheck`・`lint:ts`・`test:unit` の確認                                                      | DEV                | done | 親の検証で流す。executor では変えたテストの対象分と `tsc -p tsconfig.test.json` を確認                                       |
| 7   | 統合の後に 3 つのリポジトリの試しを流し直す                                                     | オーケストレーター | open | 統合の後にオーケストレーターが行う（executor は試しを流せない）                                                              |
| 8   | 2 回目: `grade.test.ts` の 5 件と `triggers.test.ts` の 14 件を一時ディレクトリの設定だけで通す | DEV                | done | grade の project 解決を渡された root の設定で行うよう直し、plan の 3 件は型の文書を写した一時ディレクトリで動かす            |
| 9   | 2 回目: テストがリポジトリの中にディレクトリを残さないようにする                                | DEV                | done | docs-lint の remark テストと grade の `logs/` を、作ったディレクトリごと消す helper で直した                                 |
| 10  | 2 回目: 統合の後に試しを流し直し、`test:unit`・`test:docs`・`docs:build` を確かめる             | オーケストレーター | open | 統合の後にオーケストレーターが行う（executor は試しを流せない）。`test:unit` は親の検証で流す                                |

## 5. 対応結果

### 5.1. 実施内容

- BRK-01: `tests/docs/specdojo/schemas/sch-strategy-schema.test.ts` は、`sch-strategy-launch.yaml` を小さくした写し（`tests/fixtures/project-docs/prj-0001/schedule/`）を読む。`tests/src/grade/grade.test.ts` の試しで落ちた 2 件は、作業ディレクトリの `.specdojo` 設定と成果物カタログを読んでいたため、カタログを持たない最小の設定を置いた一時ディレクトリへ `chdir` して動かす（リポジトリの `logs/` へ書かなくなった）。
- 境界の検査（`tests/repo/project-docs-boundary.test.ts`）: 値が `import.meta` か `process.cwd()` から来る変数と、それを `join`・`resolve`・`dirname` した変数を実リポジトリの root とみなし、そこから `"projects"`・`".specdojo"` へ届く複数引数・複数行の `join` を検出する。検出 3 件・許可 4 件のテストケースを足した。prj-0001 の実際の記録を意図して読み、無ければ飛ばす `tests/src/exec/event-records.test.ts` は、`project-docs-boundary: allow` の目印と理由で除外する。
- 拡張との結合: chat の振る舞いのテストを `tests/helpers/chat-renderer-suite.ts` に置き、docs-site と拡張の一致は両者が `tests/fixtures/chat/renderer-parity.json` の期待出力と一致することで確かめる。`doc-index.schema.yaml` の確認は、拡張が読むキーを `tests/fixtures/doc-index/extension-read-keys.json` に置き、CLI 側は schema と、拡張側（`tests/packages/vscode-specdojo/doc-index-contract.test.ts`）は拡張のソースと突き合わせる。拡張のソースは変えていない。
- NAM-09: 4 件を `tests/repo/` へ移して相対パスを直し、置き場の規則を vitest の記述ルールに書いた。`vitest.unit.config.ts` の Windows で外す一覧に、docs-site の依存を読む `tests/packages/vscode-specdojo/chat.test.ts` を足した。
- 2 回目（完了条件 8）: `src/grade/targets.ts` の `resolveProject` が root を受けず作業ディレクトリの設定を読んでいたため、`discoverGradeTargets` に渡した root の設定ではなくリポジトリの設定で project を引いていた。`resolveProject` に root を足し、`loadDeliverableCatalog`・`loadViewpointsIfConfigured`・`createGradeSourceContext` と `src/grade/target-discovery.ts` の `--unreviewed` から渡す。`triggers.test.ts` の一時の設定には、これまでリポジトリの設定から借りていた `members_path`・`viewpoints_path` を足した。`grade.test.ts` の `writeGradePlans` の 3 件は、使う型の文書だけを写した一時ディレクトリへ `chdir` して動かす（plan の出力先はリポジトリの中に限られるため）。
- 2 回目（完了条件 9）: リポジトリの中に空のディレクトリを残していたのは、`tests/packages/docs-lint/specdojo-docs-lint-remark.test.ts`（`docs/ja/projects/prj-0001/controls/project-register`・`execution/grade/generated/runs`）と `grade.test.ts` の `logs/grade-apply-criteria-test`（`logs/`）だった。`.remarkignore` の照合のためリポジトリの中に置く必要があるため、作る前に無かったいちばん上のディレクトリごと後片付けで消す `tests/helpers/repository-directory.ts` を足して使う。
- 2 回目の確かめ: `projects: {}` の `specdojo-cli.config.json` を当て、`docs/ja/projects` を持たない一時の root へ `chdir` する一時の vitest 設定（`tmp/` に置き、commit しない）で単体テスト全件を流した。19 件はすべて通り、328 のテストファイルのどれも root に新しいファイルやディレクトリを残さなかった（直す前は remark テストの `docs/ja/projects` と grade の `logs/` が残った）。同じ設定で落ちる他のテストは、`docs/ja/specdojo` をシンボリックリンクで置いた再現の都合（リポジトリの外と判定される）によるもので、試しのログ（`tmp/orchestrator/logs/staging2/cli-test-unit.log`）では落ちていない。

### 5.2. 設定の案

試しの中でだけ当てる。実際の反映は [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]] の移行の段で行う。

- `specdojo-cli` の `.specdojo/index-config.yaml` は `locales: [ja, en]` だけにする（`nested_id_files` の `pm-review-viewpoints.yaml` は project 側の文書のため `specdojo-specdojo` に残す）。`specdojo.config.json` は `tests/fixtures/project-docs/specdojo-cli.config.json`（`projects: {}`、`external_projects` の `prj-0001`・`prj-0002` は `../specdojo-specdojo`）をそのまま使う。`projects` が空なら `specdojo build` は `yaml-pages build` と `index build` だけを流すため（`src/build/build.ts` の `isStepApplicable`）、試しの `docs:build` を止めた `exec refresh` の「Register remote origin is not configured」は起きない。
- `specdojo-specdojo` の `.remarkrc.yaml` は、plugins の相対パスを公開 export に替える。`./packages/docs-lint/src/remark-no-unescaped-angle-placeholder.cjs` は `@specdojo/docs-lint/remark/no-unescaped-angle-placeholder`、`./packages/docs-lint/src/remark-frontmatter-ajv2020.cjs` は `@specdojo/docs-lint/remark/frontmatter-ajv2020` にする。`schemaRules` は `docs/ja/projects/**` を対象にする規則（run と旧 `exec/` の plan・result、個票、`docs/ja/projects/**/*.md`）だけを残す。`docs/specdojo/schemas/v1/*.yaml` は入れた `specdojo` パッケージから解決される（`resolveSpecdojoAssetPath`）ため、`specdojo` と `@specdojo/docs-lint` を devDependencies に入れる。kata 文書だけを対象にする `remark-md-content` は入れない。
- `parent_validations`（BRK-03）: `specdojo-specdojo` の `exec-defaults.yaml` で、project には `lint-md-changed`・`lint-fm-changed`・`lint-md`・`lint-fm`・`validate-schema` を置く。`cli` には `{ id, repo: cli }` で `lint-ts`・`typecheck`・`test-unit`・`test-integration`・`test-docs` に加えて、`lint-md-changed`・`lint-fm-changed`・`lint-mermaid`・`lint-d2`・`validate-schema` も置く（`paths` は今の値を `cli` 側のパスとして使い、`docs/*/projects/*/0*/**/*.md` を外す）。PJR-WW5X の案の `repo: core` は `cli` に読み替える。
- `specdojo-specdojo` 側の `tools/lint-*.mjs` の代わり: `lint-changed.mjs` は `packages/docs-lint/bin` を、`lint-mermaid.mjs`・`lint-d2.mjs` は `packages/docs-site` を相対パスで読むため動かない。`@specdojo/docs-lint` に `lint-changed`・`mermaid`・`d2` のサブコマンドを足す項目を起こすのを推す。入るまでは project の `lint:md:changed`・`lint:fm:changed` を `node_modules/.bin/specdojo-docs-lint` の `markdownlint`・`remark` へ変えたファイルを渡す script で代え、project 文書の `lint-mermaid`・`lint-d2` は割り当てない。
- `post_integration`（BRK-04）: `specdojo-specdojo` の `exec-defaults.yaml` から外す（`repo` を指定できず、`cli:src/**` の統合で `dist` を作り直せない）。`dist` は `specdojo-cli` の `post-merge` hook（`tools/build-if-stale.mjs`）と `repos[].setup.build` で保つ。`trace touched` は、コードとカタログが別のリポジトリになり単独では検知できないため、日次の `rtn-trace-stale-report` を主にし、`trace-touched.yml` と hook の検査は両方のリポジトリから外す。
- 切り替え表（BRK-07）:

| 今のもの                                                                                 | `specdojo-cli`               | `specdojo-specdojo`                                                                                             |
| ---------------------------------------------------------------------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `tools/catalog-validate-if-configured.mjs`（`../src/` を読む）                           | 残す                         | lefthook を `config scaffold --lefthook` の `tools/specdojo-pre-commit.mjs` に替える                            |
| `tools/check-register-push.mjs`・`check-run-record-layout-push.mjs`・`push-projects.mjs` | 外す（project の記録が無い） | `tools/specdojo-pre-push.mjs` に替える                                                                          |
| `tools/check-evidence-secrets.mjs` と `check-evidence-secrets.yml`                       | workflow を外す              | workflow の呼び先を `tools/specdojo-evidence-scan.mjs` に替える                                                 |
| `orch:*` の scripts（`tsx src/specdojo.ts orchestrator launch`）                         | 外す                         | `npx specdojo orchestrator launch` に替える。`*:work` の `tools/worktree/` の置き場は R2R4 の「迷うもの」のまま |
| `vscode:*` の scripts                                                                    | 外す                         | 置かない（`specdojo-vscode` の `compile`・`package` に替える）                                                  |
| 運用メモの `npm start -- <cmd>`（6 か所）と `node dist/specdojo.js exec`（1 か所）       | -                            | `specdojo <cmd>`（npm link した cli）か `npx specdojo <cmd>` に替える                                           |
| `.claude/settings.json` の `npm start --`・`node dist/specdojo.js` の許可                | 開発用に残す                 | `specdojo`・`npx specdojo` の許可に替える                                                                       |

### 5.3. 残課題

- 完了条件 7: 統合の後にオーケストレーターが試し（`tmp/orchestrator/staging-trial.sh`）を流し直す。`specdojo-cli` の振り分けから `packages/vscode-specdojo` に加えて `tests/packages/vscode-specdojo/`（拡張のテスト。PJR-3EYP で拡張へ移る）も外し、root の `tsconfig.json` から拡張の参照を外し、上の `index-config.yaml`・`specdojo.config.json` を当てる。
- `tests/packages/vscode-specdojo/` の 3 件を拡張へ移すとき、`tests/helpers/chat-renderer-suite.ts` と `tests/fixtures/chat/`・`tests/fixtures/doc-index/` の写しも持っていく（[[prj-0001:pjr-3eyp-vscode-extension-split-prep|PJR-3EYP]]）。`tests/src/exec/worktree.integration.test.ts` の拡張との結合は本項目では扱っていない。
- `@specdojo/docs-lint` に `lint-changed`・`mermaid`・`d2` を足す項目を起こすか、利用者の判断が要る。
- 完了条件 10: 統合の後にオーケストレーターが `tmp/orchestrator/staging-trial-v2.sh` を流し直し、`specdojo-cli` の `test:unit`・`test:docs`・`docs:build` が通ること、単体テストの後に `docs/ja/projects/` が残らないことを確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2r4-pre-split-audit|PJR-R2R4]]: BRK-01〜04・BRK-07・NAM-09 の出どころ。
- [[prj-0001:pjr-ww5x-split-config-sync-ci|PJR-WW5X]]: 設定の案と境界の検査の元。
- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]: 設定の案を反映する移行の項目。
- [[prj-0001:pjr-3eyp-vscode-extension-split-prep|PJR-3EYP]]: 拡張のテストを移す先の項目。
- [[prj-0001:pm-orchestrator-playbook|運用メモ]]: 切り替え表の対象。
