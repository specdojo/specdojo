---
specdojo:
  id: prj-0001:xer-pjr-w008-20261206t090307z-18bdc651
  type: exec-result
  task_id: PJR-W008
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-W008/20261206T090307Z-18bdc651/plan.md
  started_at: "2026-12-06T09:03:15.081Z"
  completed_at: "2026-12-06T09:19:09.297Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 前回の変更（project-nav.ts による文書サイトの入口・リンク境界と配布物のテスト・ガイドと設定リファレンス）を作り直さず完了とした。今回は個票の「据え置き・申し送り」に 2 点を足した。1 つは確かめる場所で、stable・next の実際の組み立ては PJR-S3PZ、今のリポジトリでの `npm run docs:build` は統合の後にオーケストレーター、`npm test` は親 runner で確かめる。もう 1 つは利用者が PJR-S3PZ で決める事項（`docs/ja/product` の置き場と `deploy.yml` の変更案）。作業内容の 8・9 は理由を書いて `open` のまま残した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+16 / -6 行
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 変更、+2 / -0 行
- `packages/docs-site/.vitepress/config.mts`: 変更、+16 / -19 行
- `tests/fixtures/project-docs/specdojo-cli.config.json`: 変更、+13 / -1 行
- `vitest.docs.config.ts`: 変更、+1 / -0 行
- `packages/docs-site/.vitepress/project-nav.ts`: 追加、+61 / -0 行
- `tests/docs/specdojo/shipped-doc-links.test.ts`: 追加、+118 / -0 行
- `tests/package-distribution.integration.test.ts`: 追加、+160 / -0 行
- `tests/packages/docs-site/project-nav.test.ts`: 追加、+240 / -0 行

## 3. 申し送り

- 個票の作業内容の 8（`npm test`）は、親 runner の `test:unit`・`test:integration`・`test:docs` の結果で確かめる。
- 個票の作業内容の 9（stable・next の実際の組み立てと `[external-links]`・`[project-nav]` の警告が無いことの確認）は、2 つのリポジトリができる PJR-S3PZ（移行）で確かめる。今のリポジトリでの `npm run docs:build` は、統合の後にオーケストレーターが流して確かめる。
- 利用者が PJR-S3PZ で決める事項: `docs/ja/product` を `specdojo-cli` に置く前提（`_ASSUMPTION_`）と、`deploy.yml` の変更案（個票の「公開の workflow の案」）。`deploy.yml` は保護された設定のため変えていない。
- `config.mts` の `GITHUB_SOURCE` は変えていない。`archive/` を `specdojo-cli` へ移す場合は合わせる。`projects: {}` と `external_projects` だけの設定で `specdojo index build` が通るかは、移行のときに実リポジトリで確かめる。
- CHANGELOG に書く事項は、個票の対応結果の「CHANGELOG に書く事項」にある。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
