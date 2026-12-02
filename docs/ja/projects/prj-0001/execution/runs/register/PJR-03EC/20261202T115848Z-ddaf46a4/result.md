---
specdojo:
  id: prj-0001:xer-pjr-03ec-20261202t115848z-ddaf46a4
  type: exec-result
  task_id: PJR-03EC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-03EC/20261202T115848Z-ddaf46a4/plan.md
  started_at: "2026-12-02T11:59:07.325Z"
  completed_at: "2026-12-02T12:09:42.719Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の 20 ファイルを分類して直した。製品の不具合は 3 つ（plans-core のカタログのファイル名の切り出しで成果物の情報が `_MISSING_` になる、deriveProjectId が `\` 区切りのパスで照合できない、lock の heartbeat がリポジトリを cwd にして EBUSY を起こす）。テストの書き方の 6 ファイルを直し、POSIX の sh に頼る inplace の 4 テストを Windows で外し、docs-site の依存の無い Windows では 3 ファイルを vitest の設定で除外した。Linux では関係する 47 ファイルが通った。Windows では確かめていない。

## 2. 変更ファイル

- `src/catalog/scaffold.ts`: 変更、+4 / -2 行
- `src/exec/plans-core.ts`: 変更、+1 / -1 行
- `src/shared/cross-process-lock.ts`: 変更、+6 / -3 行
- `tests/src/devcontainer/scaffold.test.ts`: 変更、+3 / -2 行
- `tests/src/exec/plan-conventions.test.ts`: 変更、+3 / -3 行
- `tests/src/exec/run/inplace.test.ts`: 変更、+282 / -264 行
- `tests/src/grade/grade.test.ts`: 変更、+3 / -2 行
- `tests/src/job/noop.test.ts`: 変更、+2 / -1 行
- `tests/src/project/playbook.test.ts`: 変更、+2 / -2 行
- `tests/tools/grade-per-document.test.ts`: 変更、+4 / -1 行
- `vitest.unit.config.ts`: 変更、+18 / -1 行

## 3. 申し送り

- Windows で通るかは executor では確かめていない。統合と push の後に、onboarding の windows-git-bash ジョブで 2 回目の 20 ファイルが通るかを確かめる（個票の作業内容の 5 行目は open のまま）。
- docs-site の 3 ファイル（chat・gen-mermaid-svg・lint-mermaid）は、Windows で `packages/docs-site/node_modules` が無いときだけ `vitest.unit.config.ts` で除外した。CI の変更の案（windows-git-bash ジョブで `npm ci` の後に `npm --prefix packages/docs-site ci` を足す）は個票の 5.1 の B のとおり。`.github/workflows/` は保護された設定のため変えていない。
- CHANGELOG.md は変えていない。個票の「CHANGELOG に書く事項」（5.3）に不具合修正の行の文案を 1 行足した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
