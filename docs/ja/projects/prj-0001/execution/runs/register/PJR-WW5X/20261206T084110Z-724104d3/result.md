---
specdojo:
  id: prj-0001:xer-pjr-ww5x-20261206t084110z-724104d3
  type: exec-result
  task_id: PJR-WW5X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WW5X/20261206T084110Z-724104d3/plan.md
  started_at: "2026-12-06T08:41:19.084Z"
  completed_at: "2026-12-06T08:58:22.584Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- guarded-push の統合ブランチを `projects.&lt;id&gt;.integration_branch`（develop か project/&lt;id&gt;/develop に限る）に合わせ、--repo で宣言したプロダクトリポジトリの統合ブランチ・`feature/&lt;id&gt;/*`・`hotfix/*` を送れるようにした。2 つのリポジトリの形（develop 1 本、sync 有効、プロダクト core）で、片側だけ統合した後の再開、記帳だけの run、親の検証の実行先、外部と同じ develop の別の project からの起票を統合テストで確かめた。実文書を読むテスト 5 つを tests/fixtures の写しに替え、検出のテストを足した。Git ブランチ運用標準・コマンドリファレンス・構成のガイド・ブランチ運用ガイド・オーケストレーター運用ガイドを直し、個票に設定の案と CHANGELOG に書く事項を書いた。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更、+28 / -1 行
- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+16 / -0 行
- `docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更、+2 / -2 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+6 / -2 行
- `docs/ja/specdojo/standards/git-branching-standard.md`: 変更、+35 / -7 行
- `src/commands/guarded-push.ts`: 変更、+91 / -9 行
- `tests/docs/specdojo/schemas/job-schema.test.ts`: 変更、+3 / -2 行
- `tests/docs/specdojo/schemas/specdojo-config-schema.test.ts`: 変更、+12 / -7 行
- `tests/src/commands/guarded-push.integration.test.ts`: 変更、+123 / -0 行
- `tests/src/commands/guarded-push.test.ts`: 変更、+29 / -0 行
- `tests/src/docs/yaml-tables.test.ts`: 変更、+2 / -1 行
- `tests/src/job/job-repository.integration.test.ts`: 変更、+2 / -1 行
- `tests/src/register/external-project.integration.test.ts`: 変更、+92 / -0 行
- `tests/src/schedule/strategy-generate.test.ts`: 変更、+5 / -1 行
- `tests/fixtures/project-docs/prj-0001/jobs/job-grade-deliverable.yaml`: 追加、+206 / -0 行
- `tests/fixtures/project-docs/prj-0001/jobs/job-grade-kata.yaml`: 追加、+217 / -0 行
- `tests/fixtures/project-docs/prj-0001/schedule/sch-strategy-kata-wave-1.yaml`: 追加、+363 / -0 行
- `tests/fixtures/project-docs/specdojo-cli.config.json`: 追加、+5 / -0 行
- `tests/fixtures/project-docs/specdojo-specdojo.config.json`: 追加、+41 / -0 行
- `tests/fixtures/yaml-pages/excluded-pm-roles-57aedddaed-done-criteria.yaml`: 追加、+18 / -0 行
- `tests/fixtures/yaml-pages/excluded-rtn-dashboard-refresh.yaml`: 追加、+14 / -0 行
- `tests/fixtures/yaml-pages/excluded-sch-defaults.yaml`: 追加、+18 / -0 行
- `tests/fixtures/yaml-pages/excluded-sch-strategy-launch.yaml`: 追加、+25 / -0 行
- `tests/fixtures/yaml-pages/excluded-sch-track-launch.yaml`: 追加、+21 / -0 行
- `tests/project-docs-boundary.test.ts`: 追加、+71 / -0 行
- `tests/src/exec/register-pipeline-e2e-two-repos.integration.test.ts`: 追加、+312 / -0 行

## 3. 申し送り

- `npm test`（作業内容の 8）は親 runner の `test:unit`・`test:integration`・`test:docs` の結果で確かめる。手元では変えたテストのファイル 8 本（149 件）と schema のテスト 2 本（63 件）を通した。
- 保護された設定の変更案: `CLAUDE.md`・`AGENTS.md`・`.github/copilot-instructions.md`・`.opencode/AGENTS.md`・`.agents/specdojo-orchestrator.agent.md` とそのラッパー・`templates/*/agents/specdojo-orchestrator.*` の「`project/&lt;project-id&gt;/develop` と `feature/&lt;project-id&gt;/*`」を「project の統合ブランチ（`develop` または `project/&lt;project-id&gt;/develop`）と `feature/&lt;project-id&gt;/*`。`--repo` で宣言したプロダクトリポジトリの統合ブランチ・`feature/&lt;project-id&gt;/*`・`hotfix/*`」に直す。利用者の承認の後に feature ブランチで反映する。
- 2 つのリポジトリの設定（`specdojo.config.json`・agent の名簿・`exec-defaults.yaml`・lefthook・workflow）の案は個票の「設定の案」に書いた。プロジェクトリポジトリの設定の案は `tests/fixtures/project-docs/specdojo-specdojo.config.json` にあり、schema を通る。反映は承認の後に行う。
- `_ASSUMPTION_:` `repos` の名前を PEZN R09 の `core` とした。`specdojo-cli` にするかは反映の承認のときに決める。
- 今のリポジトリにはテストを全件流す workflow が無い。`specdojo-cli` に足すかを E の反映のときに決める。
- CHANGELOG に書く事項は個票の「CHANGELOG に書く事項」を参照（Added: `guarded-push --repo`。Changed: `guarded-push` の統合ブランチを設定から決める、ブランチの標準に develop 1 本・`hotfix/&lt;topic&gt;`・`release/*` を使わないことを足した）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
