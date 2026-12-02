---
specdojo:
  id: prj-0001:pjr-03ec-windows-unit-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-02T11:17:33Z"
  derived_from:
    - PJR-4RG8
---

# PJR-03EC Windows の単体テストの失敗を直すか、POSIX に頼るものを外す

## 1. 概要

windows-latest と Git Bash の CI（Actions の run 46868080353、2026-12-02、commit 4dd90bf7bd）で、`npm run test:unit` が 292 ファイル中 49 ファイル落ちた。製品の不具合は直し、POSIX の挙動に頼るテストは Windows でも通る書き方に直すか、理由を付けて Windows で外す。

落ちたファイルと、最初に出たエラー（オーケストレーターが CI のログから抜き出したもの）:

| テストのファイル                                             | 最初のエラー                                                                                                                                                               |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/packages/docs-lint/history-links.test.ts`             | AssertionError: expected 1 to be +0 // Object.is equality                                                                                                                  |
| `tests/packages/docs-lint/rulebook-schema-enums.test.ts`     | AssertionError: expected [ { …(2) } ] to deeply equal [ { …(2) } ]                                                                                                         |
| `tests/packages/docs-lint/specdojo-docs-lint-remark.test.ts` | AssertionError: expected 1 to be +0 // Object.is equality                                                                                                                  |
| `tests/packages/docs-lint/yaml-deliverable-type.test.ts`     | AssertionError: expected 'node:internal/modules/esm/load:203\r\…' to contain 'Set type to "api"'                                                                           |
| `tests/packages/docs-site/chat.test.ts`                      | Error: Cannot find module '@vue/compiler-dom'                                                                                                                              |
| `tests/packages/docs-site/gen-mermaid-svg.test.ts`           | Error: Cannot find module '@mermaid-js/mermaid-cli'                                                                                                                        |
| `tests/src/catalog/plan-command.test.ts`                     | AssertionError: expected false to be true // Object.is equality                                                                                                            |
| `tests/src/commands/build-command.test.ts`                   | AssertionError: expected [ [ '/d', '/s', '/c', …(1) ] ] to deeply equal [ [ 'index', 'build' ] ]                                                                           |
| `tests/src/commands/orchestrator.test.ts`                    | AssertionError: expected [ '--add-dir', …(7) ] to deeply equal [ Array(8) ]                                                                                                |
| `tests/src/devcontainer/host-script-docker.test.ts`          | AssertionError: expected null to be +0 // Object.is equality                                                                                                               |
| `tests/src/devcontainer/host-script.test.ts`                 | AssertionError: expected +0 to be 73 // Object.is equality                                                                                                                 |
| `tests/src/devcontainer/scaffold.test.ts`                    | AssertionError: empty home should be a symbolic link: expected false to be true // Object.is equality                                                                      |
| `tests/src/docs/template-resolution.test.ts`                 | AssertionError: expected [Function] to throw error matching /Searched repository template: C:\User…/ but got 'Template not found: missing-template.…'                      |
| `tests/src/exec/agent-config-allow-commands.test.ts`         | AssertionError: expected undefined to be 'allow' // Object.is equality                                                                                                     |
| `tests/src/exec/deliverable.test.ts`                         | AssertionError: expected 'C:\Users\RUNNER~1\AppData\Local\Temp\…' to match /\/runs\/schedule\/only-a\/[^/]+\…/runs\                                                        |
| `tests/src/exec/draft-plan.test.ts`                          | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-draft-plan-O26IKE/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3 |
| `tests/src/exec/limit.test.ts`                               | AssertionError: expected { availability_state: 'limited', …(8) } to match object { kind: 'session_limit', …(2) }                                                           |
| `tests/src/exec/opencode-permissions.test.ts`                | AssertionError: expected 'D:/work/task/app1/**' to be '/work/task/app1/**' // Object.is equality                                                                           |
| `tests/src/exec/plan-conventions.test.ts`                    | AssertionError: expected [ …(2) ] to include 'C:\Users\RUNNER~1\AppData\Local\Temp\…'                                                                                      |
| `tests/src/exec/plan-implementation-evidence.test.ts`        | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-plan-evidence-gbCb7c/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f |
| `tests/src/exec/plans-generated-kata.test.ts`                | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-generated-kata-5VklQW/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6 |
| `tests/src/exec/plans.test.ts`                               | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-exec-plans-9qecdQ/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3 |
| `tests/src/exec/register-plan-escape.test.ts`                | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-register-plan-OqnmTs/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f |
| `tests/src/exec/register-resume.test.ts`                     | AssertionError: expected { …(3) } to deeply equal { …(3) }                                                                                                                 |
| `tests/src/exec/review-kata.test.ts`                         | AssertionError: expected [ [ '', 'kata' ], [ '', 'kata' ] ] to deeply equal [ [ 'docs/overview.md', …(1) ], …(2) ]                                                         |
| `tests/src/exec/run/inplace.test.ts`                         | Error: ENOENT: no such file or directory, open 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-run-inplace-868HEP\command-artifact.txt'                                     |
| `tests/src/exec/run/track-filter.test.ts`                    | Error: EBUSY: resource busy or locked, rmdir 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-auto-track-79vxjY'                                                             |
| `tests/src/exec/scaffold-viewpoints.test.ts`                 | Error: ENOENT: no such file or directory, open 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-scaffold-viewpoints-oL7Gmc\project\review.yaml'                              |
| `tests/src/exec/task-repos.test.ts`                          | AssertionError: expected 'D:\work\task\project' to be '/work/task/project' // Object.is equality                                                                           |
| `tests/src/exec/validate-records.test.ts`                    | AssertionError: expected [ [ …(2) ], [ …(2) ] ] to deeply equal [ [ …(2) ], [ …(2) ] ]                                                                                     |
| `tests/src/exec/validation-metrics.test.ts`                  | AssertionError: expected [ 'tests\active.test.ts' ] to deeply equal [ 'tests/active.test.ts' ]                                                                             |
| `tests/src/exec/watch-control.test.ts`                       | AssertionError: expected undefined to be 12 // Object.is equality                                                                                                          |
| `tests/src/exec/worktree.test.ts`                            | AssertionError: expected { …(2) } to deeply equal { …(2) }                                                                                                                 |
| `tests/src/grade/grade.test.ts`                              | AssertionError: expected [ …(350) ] to deep equally contain StringContaining{…}                                                                                            |
| `tests/src/init/environment.test.ts`                         | AssertionError: expected +0 not to be +0 // Object.is equality                                                                                                             |
| `tests/src/job/job.test.ts`                                  | AssertionError: expected +0 not to be +0 // Object.is equality                                                                                                             |
| `tests/src/job/noop.test.ts`                                 | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-job-noop-U3Dkaq/repo/execution/conventions/c24e4bdb0ed7b384ec30cc8890c1a156f87bd7 |
| `tests/src/register/approach.test.ts`                        | AssertionError: expected [Function] to throw error matching /is a kata, not a deliverable/ but got '--target-path must be a repository-re…'                                |
| `tests/src/register/catalogless-target.test.ts`              | Error: --target-path must be a repository-relative path: docs\ja\product\note.md                                                                                           |
| `tests/src/register/external-project.test.ts`                | AssertionError: expected [ 'C:\Windows\system32\cmd.exe', …(2) ] to deeply equal [ …(3) ]                                                                                  |
| `tests/src/review/plan.test.ts`                              | Error: ENOENT: no such file or directory, open 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-test-h82FTf\nested\pm-review-viewpoints.yaml'                                |
| `tests/src/shared/dist-freshness.test.ts`                    | AssertionError: expected 'specdojo: 中断: dist ビルドが古い: src が dist…' to contain 'src/exec/run/run.ts'                                                                |
| `tests/src/shared/reference-directories.test.ts`             | AssertionError: expected [ '--add-dir', …(3) ] to deeply equal [ '--add-dir', …(3) ]                                                                                       |
| `tests/src/shared/specdojo-config-command.test.ts`           | Error: EBUSY: resource busy or locked, rmdir 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-config-existing-markdownlint-uayzks'                                           |
| `tests/src/shared/specdojo-config.test.ts`                   | AssertionError: expected 'docs\ja\projects\prj-x\schedule' to be 'docs/ja/projects/prj-x/schedule' // Object.is equality                                                   |
| `tests/src/shared/workspace-scaffold.test.ts`                | Error: EBUSY: resource busy or locked, rmdir 'C:\Users\RUNNER~1\AppData\Local\Temp\ws-scaffold-cli-DJQR2Y'                                                                 |
| `tests/tools/check-src-imports-in-dependencies.test.ts`      | AssertionError: expected [ { …(4) }, { …(4) }, { …(4) } ] to deeply equal [ { …(4) }, { …(4) }, { …(4) } ]                                                                 |
| `tests/tools/grade-per-document.test.ts`                     | AssertionError: expected undefined to be defined                                                                                                                           |
| `tests/tools/lint-mermaid.test.ts`                           | Error: Cannot find module '@mermaid-js/mermaid-cli'                                                                                                                        |

## 2. 入力

- 2026-12-02 の push（4dd90bf7bd）の onboarding の windows-git-bash ジョブ（Actions の run 46868080353）で、npm run test:unit が 49 ファイル失敗した
- 多い失敗は、子プロセスの終了コードが null（48 件）、--target-path must be a repository-relative path: docs\ja\product\note.md（10 件）、パスの比較の違い、packages/docs-site の `MODULE_NOT_FOUND`

## 3. 完了条件

- 概要の表の 49 ファイルについて、落ちた原因を 1 件ずつ調べ、次のどれかに分けて直す。分けた結果と直した内容を、個票の対応結果に表で書く（テストのファイル・原因・分類・直した内容）。
  - 製品の不具合: 利用者の Windows の環境でも起きるもの（`--target-path` が区切りの `\` を受け付けない、設定のパスが `\` で返る、plan の規約の参照の検証が Windows のパスで落ちる、など）。`src/` を直し、パスは `node:path` と repo 相対の `/` 区切りへの正規化で扱う。
  - テストの書き方: 期待値に POSIX のパスや `/bin/sh` を前提にしているもの。Windows でも通る書き方に直す。
  - Windows では意味の無いもの: symlink・process group・権限のビットなど。`describe.skipIf(process.platform === "win32")` などで外し、理由をコメントに書く。
  - CI の環境: `packages/docs-site` の依存が入っていない（`@vue/compiler-dom`・`@mermaid-js/mermaid-cli`）など。テストで外すか、CI の変更の案を対応結果に書く（`.github/workflows/` は保護された設定のため変えない）。
- 一時ディレクトリの削除の `EBUSY` は、テストの後片付けの順序（子プロセスやファイルを閉じる前に消している）を直す。
- Linux での振る舞いを変えない。作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- executor の環境では Windows で流せないため、Windows で通ったとは報告しない。確かめは、統合と push の後にオーケストレーターが CI の Windows のジョブで行う。
- 全部を直しきれない場合は、製品の不具合を先に直し、残りのファイルと理由を対応結果に書いて完了として報告してよい。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
