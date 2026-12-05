---
specdojo:
  id: prj-0001:xer-pjr-03ec-20261202t112325z-4d100173
  type: exec-result
  task_id: PJR-03EC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-03EC/20261202T112325Z-4d100173/plan.md
  started_at: "2026-12-02T11:23:32.899Z"
  completed_at: "2026-12-02T11:40:58.688Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Windows で落ちた 49 ファイルのうち 46 件を分類して直し、3 件は原因を特定できず個票に残した。製品の修正は docs-lint の起動（tsx を file URL で渡す、remark・markdownlint の bin を Node で直接起動）、--target-path が Windows で `\` を受け付けるようにしたこと、`base_path` との結合を posix.join にしたこと、ドライブをまたぐ plan の規約の参照、Claude の編集の許可の Windows の形（`claudeRulePath`）、利用上限の通知の IANA のタイムゾーン名、resume の ref・viewpoints の出力先・dist の案内・tools の報告のパスの区切り。POSIX のパスを決め打ちしたテストは書き方を直し、symlink・実行ビット・POSIX の sh に頼るテストは理由を付けて Windows で外し、EBUSY 2 件は後片付けの順序を直した。Linux では変更したテストと関連するテスト（46 ファイル・1031 件）が通る。Windows では確かめていない。個票に分類の表・補足・CHANGELOG の文案を書いた。

## 2. 変更ファイル

- `packages/docs-lint/bin/specdojo-docs-lint.js`: 変更、+23 / -3 行
- `src/commands/orchestrator.ts`: 変更、+9 / -2 行
- `src/exec/limit.ts`: 変更、+23 / -3 行
- `src/exec/register-resume.ts`: 変更、+7 / -1 行
- `src/exec/task-repos.ts`: 変更、+13 / -1 行
- `src/register/deliverable-target.ts`: 変更、+13 / -4 行
- `src/review/plan.ts`: 変更、+3 / -1 行
- `src/shared/dist-freshness.ts`: 変更、+2 / -1 行
- `src/shared/plan-conventions.ts`: 変更、+7 / -2 行
- `src/shared/specdojo-config.ts`: 変更、+2 / -1 行
- `tests/helpers/parent-validation-reporter.ts`: 変更、+2 / -1 行
- `tests/packages/docs-lint/rulebook-schema-enums.test.ts`: 変更、+3 / -2 行
- `tests/src/commands/build-command.test.ts`: 変更、+2 / -1 行
- `tests/src/commands/orchestrator.test.ts`: 変更、+19 / -14 行
- `tests/src/devcontainer/host-script-docker.test.ts`: 変更、+2 / -1 行
- `tests/src/devcontainer/host-script.test.ts`: 変更、+4 / -3 行
- `tests/src/devcontainer/scaffold.test.ts`: 変更、+99 / -94 行
- `tests/src/docs/template-resolution.test.ts`: 変更、+3 / -4 行
- `tests/src/exec/agent-config-allow-commands.test.ts`: 変更、+4 / -1 行
- `tests/src/exec/deliverable.test.ts`: 変更、+2 / -1 行
- `tests/src/exec/opencode-permissions.test.ts`: 変更、+4 / -1 行
- `tests/src/exec/plan-conventions.test.ts`: 変更、+2 / -1 行
- `tests/src/exec/run/inplace.test.ts`: 変更、+79 / -75 行
- `tests/src/exec/task-repos.test.ts`: 変更、+57 / -36 行
- `tests/src/exec/validate-records.test.ts`: 変更、+27 / -17 行
- `tests/src/exec/watch-control.test.ts`: 変更、+8 / -1 行
- `tests/src/exec/worktree.test.ts`: 変更、+6 / -8 行
- `tests/src/grade/grade.test.ts`: 変更、+4 / -1 行
- `tests/src/init/environment.test.ts`: 変更、+2 / -1 行
- `tests/src/job/job.test.ts`: 変更、+2 / -1 行
- `tests/src/register/catalogless-target.test.ts`: 変更、+18 / -13 行
- `tests/src/register/external-project.test.ts`: 変更、+17 / -3 行
- `tests/src/shared/reference-directories.test.ts`: 変更、+2 / -1 行
- `tests/src/shared/specdojo-config-command.test.ts`: 変更、+11 / -0 行
- `tests/src/shared/workspace-scaffold.test.ts`: 変更、+10 / -0 行
- `tests/tools/grade-per-document.test.ts`: 変更、+2 / -1 行
- `tools/check-src-imports-in-dependencies.mjs`: 変更、+2 / -1 行
- `tests/helpers/platform-path.ts`: 追加、+11 / -0 行

## 3. 申し送り

- Windows で通ったかは確かめていない。統合と push の後に、onboarding の windows-git-bash ジョブで npm run test:unit の結果を確かめる。CI のログは読めず、原因は個票の表の最初のエラーから推定したため、同じファイルの中に別の失敗が残っていることはありうる。
- 原因を特定できなかった 3 件: tests/src/catalog/plan-command.test.ts、tests/src/exec/review-kata.test.ts、tests/src/exec/run/track-filter.test.ts（EBUSY）。上の修正で直っている可能性もあり、次の Windows の CI のログで残っていれば別の項目で調べる。
- 保護された設定の変更の案: .github/workflows/onboarding.yml の windows-git-bash ジョブで、npm ci の後に `npm --prefix packages/docs-site ci` を足す（deploy.yml と同じ手順）。必要ならその段に `PUPPETEER_SKIP_DOWNLOAD:` "true" を付ける。docs-site の chat・gen-mermaid-svg と tools の lint-mermaid の 3 件が対象。
- src/exec/limit.ts の修正で、`(Asia/Tokyo)` のように IANA の名前の付いた解除時刻は、Linux でも host のタイムゾーンによらずその名前の時差で読むようになる。host が JST ならこれまでと同じ結果になる。
- CHANGELOG.md は変えていない。区分（不具合修正）と行の文案は個票の「CHANGELOG に書く事項」にある。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
