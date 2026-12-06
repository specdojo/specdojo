---
specdojo:
  id: prj-0001:xer-pjr-qy7m-20261206t121241z-b6721a86
  type: exec-result
  task_id: PJR-QY7M
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QY7M/20261206T121241Z-b6721a86/plan.md
  started_at: "2026-12-06T12:12:47.083Z"
  completed_at: "2026-12-06T12:27:03.360Z"
  agent: neon-executor
  block_reason: "integrate failed: uncommitted=1; log=docs/ja/projects/prj-0001/execution/runs/register/PJR-QY7M/20261206T121241Z-b6721a86/integrate.log; files=lib/yaml-metadata.cjs"
---

# Edit Result

## 1. 実施内容

- package.json の files に "lib" が取り込まれていることを確認し、npm pack の中身検証（tests/package-distribution.integration.test.ts）と関連単体テスト、Prettier・catalog validate・validate:history-links・check:src-imports を通過した。個票の作業内容・対応結果も更新済み。全件検証は親 runner に委ねる。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+2 / -0 行
- `docs/specdojo/lib/yaml-metadata.cjs`: 削除、+0 / -7 行
- `packages/docs-lint/src/deliverable-type.cjs`: 変更、+2 / -2 行
- `src/kata/command.ts`: 変更、+2 / -2 行
- `src/shared/document-metadata.ts`: 変更、+1 / -1 行
- `src/shared/template-resolution.ts`: 変更、+11 / -3 行
- `tests/package-distribution.integration.test.ts`: 変更、+1 / -0 行
- `tests/src/grade/yaml.test.ts`: 変更、+1 / -1 行
- `tests/src/kata/command.test.ts`: 変更、+24 / -0 行
- `lib/yaml-metadata.cjs`: 追加、+8 / -0 行

## 3. 申し送り

- CHANGELOG の Unreleased に書く事項: 共有コード `yaml-metadata.cjs` を `docs/specdojo/lib/` からリポジトリ直下の `lib/` へ移した。`docs/&lt;locale&gt;/specdojo/schemas` の schema を `kata_locale` の言語ごとの variant として扱う（`kata list --all` の locale 表示）。

<!-- specdojo:agent-protection-handoff -->

**保護機構による自動記録**: `agent-commit-scope` が agent の変更を止めた。適用するかどうかは人または対話型 orchestrator が agent 実行外で判断する。

- commit 対象外のパス: `lib/yaml-metadata.cjs`
- 変更理由: この節の上に agent が記入した申し送りを参照する。
- 変更後に必要な検証: この節の上に agent が記入した申し送りを参照する。
- block メッセージ: `commit-scope: integration blocked; 1 non-target changes (worktree kept):   lib/yaml-metadata.cjs`

次のアクション:

```text
worktree を保持して統合を停止した。対象外の変更を確認し、必要な変更は targets の見直しまたは別タスクで取り込む。型のカタログ・schema・メニューなどの対象外ファイルは、変更理由と提案差分を報告してから executor を再開する。
```

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
