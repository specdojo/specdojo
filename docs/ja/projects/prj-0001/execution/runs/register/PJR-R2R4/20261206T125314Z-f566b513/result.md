---
specdojo:
  id: prj-0001:xer-pjr-r2r4-20261206t125314z-f566b513
  type: exec-result
  task_id: PJR-R2R4
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R2R4/20261206T125314Z-f566b513/plan.md
  started_at: "2026-12-06T12:53:20.994Z"
  completed_at: "2026-12-06T13:26:22.124Z"
  agent: carbon-executor
---

# Edit Result

## 1. 実施内容

- `git ls-files` 全 28,490 件の振り分け表と、構造・命名・URL・体裁・混入禁止物・分割後の破損箇所・その他の計 46 件（`STR-01`〜`06`・`NAM-01`〜`10`・`URL-01`〜`06`・`POL-01`〜`07`・`SEC-01`〜`05`・`BRK-01`〜`07`・`OTH-01`〜`05`）の重さ・対応時期・既存項目との対応を `pjr-r2r4-pre-split-audit.md` に記録し、整形と静的検査を完了しました。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 振り分け方針の確認事項: (1) `docs/ja/product/030-architecture/020-infrastructure/` の自宅開発環境・ローカル LLM 系 6 文書（`tsd-home-mac-dev-server*.md`・`tsd-ollama*.md`・`tsd-omlx*.md` と `tsd-index.md` 該当行）を `specdojo-cli` に残すか `specdojo-specdojo` 側へ移すか、(2) `.devcontainer/`（12 件）および `tools/worktree/`・`tools/exec/watch-claude-log.sh` の主置き場、(3) 文書サイトの公開 URL をサブドメイン（例: `docs.specdojo.org`）にするか `specdojo.github.io/specdojo-cli/`（base `/specdojo-cli/`）へ一括更新するか（`specdojo.org` は現在 `specdojo-lp` が使用中）。
- 移行前（元リポジトリ側）に解消すべき未対応・競合事項: (1) `STR-02`: `packages/vscode-specdojo/src/extension.ts` が `.specdojo/doc-index.json` の `&lt;repo&gt;:&lt;path&gt;` を解釈できないため `PJR-3EYP` で対応してから分割する、(2) `STR-03`・`STR-05`: `PJR-CVP6` の `tests/vscode-markdown-table.test.ts` 移動先が `PJR-3EYP` と競合するため統合順を調整し、`eslint.config.js` の `srcFeatureDirectories` 漏れ 6 件も補う、(3) `BRK-01`: `tests/docs/specdojo/schemas/sch-strategy-schema.test.ts` が `docs/ja/projects/prj-0001/schedule` を直接読んでおり `specdojo-cli` で落ちるため `tests/fixtures/` 参照へ直し `project-docs-boundary.test.ts` の検知範囲を広げる、(4) `SEC-01`・`SEC-04`・`NAM-02`・`NAM-07`: `.vscode/settings.json` の個人用 `chat.tools.terminal.autoApprove` 削除、保護設定であるルート `package.json` の `files` への `!docs/ja/specdojo/trash/**`・`!docs/en/specdojo/trash/**` 追加、`docs/en/specdojo/.gitkeep` と `docs/ja/projects/prj-0001/execution/README.md` の削除、取りこぼし 1 件への `exec shorten-run-dirs` 実行。
- 移行時（`PJR-S3PZ`・`PJR-WW5X`・`PJR-W008`）の手順へ組み込むべき見落とし: (1) `STR-01`: `prj-0001` の成果物カタログ 21 件の `base_path`・`evidence_refs` の `cli:` / `vscode:` 化と、`execution/grade/results/` 427 件の `execution/grade/results/cli/` への移動・`$schema=` 相対階層更新、(2) `STR-04`: `tools/release/publish.mjs` の `develop` / `projects` 前提の緩和と `prj-0001-release` skill の 2 リポジトリ対応、(3) `URL-01`・`URL-02`・`URL-04`・`URL-06`: `GITHUB_SOURCE`（`PJR-4N8Z` の `trash/` 移設で旧 `main` が 404 になる）、4 つの `package.json` の `repository` 等、`README*.md` 3 行目の言語切替 URL、3 パッケージの npm Trusted Publishing 先の更新、(4) `POL-01`・`POL-07`・`SEC-02`・`SEC-03`: `specdojo-cli` への `onboarding.yml` 移設と全件テスト CI 追加、3 リポジトリのブランチ保護、`ops/local/`・`vscode-workspaces/` の除外、下書き作成時の `git archive` 使用（`cp -R` 禁止）、(5) `BRK-02`〜`BRK-06`: `specdojo-cli` への `.specdojo/index-config.yaml` 配置、`specdojo-specdojo` の `.remarkrc.yaml`（`@specdojo/docs-lint/remark/*` 化）、`exec-defaults.yaml` の `parent_validations`（文書 lint・`validate-schema` の `repo: 'cli'` 化）と `post_integration` 整理、`jobs/*.yaml` 4 件の修正と checkpoint 引き継ぎ、`.devcontainer/` の 3 リポジトリ対応。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
