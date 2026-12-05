---
specdojo:
  id: prj-0001:pjr-03ec-windows-unit-tests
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
  registered_at: "2026-12-02T11:17:33Z"
  completed_at: "2026-12-03T14:38:57Z"
  conclusion: Windows の単体テストの失敗を 49 ファイルから 1 ファイルに減らした。この項目で直した 48 ファイルは run 47118301959 で通った。製品の不具合（docs-lint・markdownlint の起動、--target-path の区切り、設定のパス、plan の規約の参照など）を直し、POSIX に頼るテストは Windows でも通る書き方にした。同じ run で落ちた generated-drift の準備の時間切れ（前の run では通っていた）は PJR-TZB4 で扱い、continue-on-error は Windows が安定して通るまで残す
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
| `tests/src/exec/limit.test.ts`                               | `AssertionError: expected { availability_state: 'limited', …(8) } to match object { kind: 'session_limit', …(2) }`                                                         |
| `tests/src/exec/opencode-permissions.test.ts`                | AssertionError: expected 'D:/work/task/app1/**' to be '/work/task/app1/**' // Object.is equality                                                                           |
| `tests/src/exec/plan-conventions.test.ts`                    | AssertionError: expected [ …(2) ] to include 'C:\Users\RUNNER~1\AppData\Local\Temp\…'                                                                                      |
| `tests/src/exec/plan-implementation-evidence.test.ts`        | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-plan-evidence-gbCb7c/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f |
| `tests/src/exec/plans-generated-kata.test.ts`                | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-generated-kata-5VklQW/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6 |
| `tests/src/exec/plans.test.ts`                               | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-exec-plans-9qecdQ/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3 |
| `tests/src/exec/register-plan-escape.test.ts`                | Error: Invalid plan conventions reference: C:/Users/RUNNER~1/AppData/Local/Temp/specdojo-register-plan-OqnmTs/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f |
| `tests/src/exec/register-resume.test.ts`                     | `AssertionError: expected { …(3) } to deeply equal { …(3) }`                                                                                                               |
| `tests/src/exec/review-kata.test.ts`                         | AssertionError: expected [ [ '', 'kata' ], [ '', 'kata' ] ] to deeply equal [ [ 'docs/overview.md', …(1) ], …(2) ]                                                         |
| `tests/src/exec/run/inplace.test.ts`                         | Error: ENOENT: no such file or directory, open 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-run-inplace-868HEP\command-artifact.txt'                                     |
| `tests/src/exec/run/track-filter.test.ts`                    | Error: EBUSY: resource busy or locked, rmdir 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-auto-track-79vxjY'                                                             |
| `tests/src/exec/scaffold-viewpoints.test.ts`                 | Error: ENOENT: no such file or directory, open 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-scaffold-viewpoints-oL7Gmc\project\review.yaml'                              |
| `tests/src/exec/task-repos.test.ts`                          | AssertionError: expected 'D:\work\task\project' to be '/work/task/project' // Object.is equality                                                                           |
| `tests/src/exec/validate-records.test.ts`                    | AssertionError: expected [ [ …(2) ], [ …(2) ] ] to deeply equal [ [ …(2) ], [ …(2) ] ]                                                                                     |
| `tests/src/exec/validation-metrics.test.ts`                  | AssertionError: expected [ 'tests\active.test.ts' ] to deeply equal [ 'tests/active.test.ts' ]                                                                             |
| `tests/src/exec/watch-control.test.ts`                       | AssertionError: expected undefined to be 12 // Object.is equality                                                                                                          |
| `tests/src/exec/worktree.test.ts`                            | `AssertionError: expected { …(2) } to deeply equal { …(2) }`                                                                                                               |
| `tests/src/grade/grade.test.ts`                              | `AssertionError: expected [ …(350) ] to deep equally contain StringContaining{…}`                                                                                          |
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
- 2 回目の実行（2026-12-02）: 1 回目の後の CI（push 636e48077e、Actions の run 46875382545）で、Windows の単体テストは 49 ファイルから 20 ファイル（80 件）の失敗に減った。次の 20 ファイルを 1 回目と同じ分け方で直し、対応結果に 2 回目の表を足す。docs-site の依存が入っていない 3 ファイル（`chat.test.ts`・`gen-mermaid-svg.test.ts`・`lint-mermaid.test.ts`）は、CI の環境として Windows で外すか、CI の変更の案を書く。各ファイルの最初のエラー:
  - `tests/packages/docs-site/chat.test.ts`: Error: Cannot find module '@vue/compiler-dom'
  - `tests/packages/docs-site/gen-mermaid-svg.test.ts`: Error: Cannot find module '@mermaid-js/mermaid-cli'
  - `tests/src/catalog/plan-command.test.ts`: AssertionError: expected false to be true // Object.is equality
  - `tests/src/devcontainer/scaffold.test.ts`: AssertionError: expected 'mhutchie.git-graph' to be 'existing.extension' // Object.is equality
  - `tests/src/exec/deliverable.test.ts`: AssertionError: expected '---\nspecdojo:\n id: prj-test:xep-de…' to contain '- 'depends_on':\n - [[base-doc]]'
  - `tests/src/exec/draft-plan.test.ts`: AssertionError: expected '---\nspecdojo:\n id: test:xep-t-test…' to contain 'docs/ja/specdojo/rulebooks/prj-overvi…'
  - `tests/src/exec/plan-conventions.test.ts`: Error: Invalid plan conventions reference: ..%5C..%5C..%5C..%5C..%5Cexecution%20with%20space%20%28copy%29%5Cconventions%5Ce0a2214421bb23a2239380f3dc9365f420b6b1
  - `tests/src/exec/plan-implementation-evidence.test.ts`: AssertionError: expected '---\nspecdojo:\n id: test:xep-t-test…' to contain ''src/exec/plans-generation.ts'（implem…'
  - `tests/src/exec/plans-generated-kata.test.ts`: AssertionError: expected '---\nspecdojo:\n id: test:xep-t-test…' to contain '- 'path': 'docs/ja/specdojo/rulebooks…'
  - `tests/src/exec/plans.test.ts`: AssertionError: expected '---\nspecdojo:\n id: test:xep-t-test…' to contain ''path': 'docs/test/overview.md''
  - `tests/src/exec/review-kata.test.ts`: AssertionError: expected [ [ '', 'kata' ], [ '', 'kata' ] ] to deeply equal [ [ 'docs/overview.md', …(1) ], …(2) ]
  - `tests/src/exec/run/inplace.test.ts`: AssertionError: expected true to be false // Object.is equality
  - `tests/src/exec/run/register-scope.test.ts`: Error: EBUSY: resource busy or locked, rmdir 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-register-scope-czKP8L'
  - `tests/src/exec/run/track-filter.test.ts`: Error: EBUSY: resource busy or locked, rmdir 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-auto-track-feL74q'
  - `tests/src/grade/grade.test.ts`: AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]
  - `tests/src/grade/run.test.ts`: Error: EBUSY: resource busy or locked, rmdir 'C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-grade-run-UKLgsc'
  - `tests/src/job/noop.test.ts`: AssertionError: expected true to be false // Object.is equality
  - `tests/src/project/playbook.test.ts`: AssertionError: expected 'docs/p/030-project-management/pm-orch…' to be 'docs\p\030-project-management\pm-orch…' // Object.is equality
  - `tests/tools/grade-per-document.test.ts`: `AssertionError: expected [ …(23) ] to deep equally contain StringMatching{…}`
  - `tests/tools/lint-mermaid.test.ts`: Error: Cannot find module '@mermaid-js/mermaid-cli'
- 3 回目の実行（2026-12-03）: 2 回目の後の CI（commit 68efc49e2e、Actions の run 46970605196）で、Windows の単体テストは 5 ファイル（11 件）の失敗に減った。次の 5 ファイルを 1 回目と同じ分け方で直し、対応結果に 3 回目の表を足す。製品の不具合（Windows の利用者にも起きるもの）かテストの書き方かを、ファイルごとに見分けて書く。各ファイルの最初のエラー:
  - `tests/src/devcontainer/scaffold.test.ts`（2 件）: 期待値が `Installed Emacs init: C:\Users\...` なのに、出力は `/tmp/...` の POSIX のパスになっている（Vim も同じ）。
  - `tests/src/exec/plan-conventions.test.ts`（1 件）: `Invalid plan conventions reference: ..\..\..\..\conventions\<hash>.txt`。規約の参照の検証（`src/shared/plan-conventions.ts` の `planConventionsFiles`）が `\` 区切りの相対パスを受け付けない。
  - `tests/src/exec/plans.test.ts`（1 件）: plan のパスが `C:\...` の `\` 区切りで、`/runs/schedule/<task>/<run>/plan.md` の正規表現に合わない。
  - `tests/src/exec/run/inplace.test.ts`（5 件）: 同じく plan のパスが `\` 区切りで、`/runs/schedule/...` の正規表現に合わない。
  - `tests/src/grade/grade.test.ts`（2 件）: 参照の例のパス（`.../rulebooks/cdfd-overview-...`）と criteria のパス（`.../criteria/example-doc-...`）が `\` 区切りで、正規表現に合わない。
- 3 回目で、上の 5 ファイルのほかに Windows で落ちるテストが無くなったら、`.github/workflows/onboarding.yml` の Windows のジョブの `npm run test:unit` から `continue-on-error: true` を外す変更の案を、個票の対応結果に書く（保護された設定のため、executor は変えない）。

## 4. 作業内容

| No  | 作業                                                          | 担当               | 状態 | メモ                                                                                     |
| --- | ------------------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------------------- |
| 1   | 49 ファイルの最初のエラーから原因を調べて分類する             | DEV                | done | 46 件は分類して修正。3 件は未特定                                                        |
| 2   | 製品の不具合を `src/`・`packages/docs-lint/`・`tools/` で直す | DEV                | done | 下記の表と A・D                                                                          |
| 3   | POSIX に頼るテストを直すか、理由を付けて Windows で外す       | DEV                | done | 下記の表                                                                                 |
| 4   | CI の環境の 3 件の変更の案を書く                              | DEV                | done | 下記 B。`.github/workflows/` は変えていない                                              |
| 5   | Windows の CI で通ることを確かめる                            | オーケストレーター | open | executor では Windows を流せない。統合と push の後に windows-git-bash のジョブで確かめる |
| 6   | 2 回目: 残った 20 ファイルを分類して直す                      | DEV                | done | 下記「2 回目の対応結果」                                                                 |
| 7   | 3 回目: 残った 5 ファイルを分類して直す                       | DEV                | done | 下記「3 回目の対応結果」。Windows での確認は No 5 に申し送る                             |

## 5. 対応結果

CI のログは読めないため、概要の表の最初のエラーとコードから原因を推定した。最初のエラーの後ろに別の失敗が隠れているファイルもありうる。Linux では、変更したテストを流して通ることを確かめた。Windows で通ったかは確かめていない。

| テストのファイル                                             | 原因                                                                                                                                  | 分類                                       | 直した内容                                                                                |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `tests/packages/docs-lint/history-links.test.ts`             | docs-lint の入口が `--import` に tsx の Windows の絶対パスを渡し、`c:` を URL の scheme と読まれて子が起動しない                      | 製品の不具合                               | `packages/docs-lint/bin/specdojo-docs-lint.js` で file URL にして渡す                     |
| `tests/packages/docs-lint/rulebook-schema-enums.test.ts`     | 製品は `/` 区切りを返すが、期待値を `join()`（`\`）で組んでいた                                                                       | テストの書き方                             | 期待値を `/` に揃える                                                                     |
| `tests/packages/docs-lint/specdojo-docs-lint-remark.test.ts` | `remark`・`markdownlint` を `node_modules/.bin` の shim のまま shell なしで起動し、Windows の `.cmd` が起動できない                   | 製品の不具合                               | パッケージの `bin` の JS を `process.execPath` で起動する                                 |
| `tests/packages/docs-lint/yaml-deliverable-type.test.ts`     | history-links と同じ（tsx の `--import`）                                                                                             | 製品の不具合                               | 同上                                                                                      |
| `tests/packages/docs-site/chat.test.ts`                      | `packages/docs-site` の依存（`@vue/compiler-dom`）が CI で入っていない                                                                | CI の環境                                  | テストは変えない。CI の変更の案（下記 B）                                                 |
| `tests/packages/docs-site/gen-mermaid-svg.test.ts`           | `@mermaid-js/mermaid-cli` が CI で入っていない                                                                                        | CI の環境                                  | 同上                                                                                      |
| `tests/src/catalog/plan-command.test.ts`                     | `catalog plan scaffold` が plan を作らない。最初のエラーだけでは原因を絞れなかった                                                    | 未特定                                     | 未対応（下記 C）                                                                          |
| `tests/src/commands/build-command.test.ts`                   | mock の `selfRunArgs` が shim 名 `specdojo` を返し、Windows では `cmd.exe` で包まれる                                                 | テストの書き方                             | mock を shim でない実行ファイル名にする                                                   |
| `tests/src/commands/orchestrator.test.ts`                    | 期待値が POSIX の絶対パス。製品側も Claude の `Edit(...)` 規則を Windows の生のパスで組んでいた                                       | 製品の不具合・テストの書き方               | `claudeRulePath` を足し `Edit(//d/...)` の形にする。期待値を `resolve()` で組む           |
| `tests/src/devcontainer/host-script-docker.test.ts`          | 偽の docker を実行ビットと shebang で PATH に置き `/bin/sh` で起動する                                                                | Windows では意味の無いもの                 | `describe.skipIf` で外し、理由をコメントに書く                                            |
| `tests/src/devcontainer/host-script.test.ts`                 | 実行ビット（`0o111`）の確認と、偽のコマンドで host script を流すテスト                                                                | Windows では意味の無いもの                 | 実行ビットの確認を Windows で飛ばし、script の振る舞いの `describe` を外す                |
| `tests/src/devcontainer/scaffold.test.ts`                    | post-create.sh の symlink の確認（Dev Container の中の処理）                                                                          | Windows では意味の無いもの                 | その `it` を外す                                                                          |
| `tests/src/docs/template-resolution.test.ts`                 | Windows のパスを `RegExp` に入れ、`\` が escape として読まれた                                                                        | テストの書き方                             | 文字列の部分一致で確かめる                                                                |
| `tests/src/exec/agent-config-allow-commands.test.ts`         | 期待値が POSIX の絶対パス（製品は `resolve()` して `D:/...` を返す）                                                                  | テストの書き方                             | `tests/helpers/platform-path.ts` の `resolvedSlashPath` で期待値を組む                    |
| `tests/src/exec/deliverable.test.ts`                         | native のパスを `/` の正規表現で照合していた                                                                                          | テストの書き方                             | `/` に直してから照合する                                                                  |
| `tests/src/exec/draft-plan.test.ts`                          | ドライブをまたぐ plan の規約の参照（下記 A）                                                                                          | 製品の不具合                               | `src/shared/plan-conventions.ts` を直す                                                   |
| `tests/src/exec/limit.test.ts`                               | `resets 2:20am (Asia/Tokyo)` の IANA のタイムゾーン名を読めず、ローカルの時差で代用していた。JST の手元では通り、UTC の CI で落ちる   | 製品の不具合                               | `src/exec/limit.ts` で IANA 名を `Intl` で時差にする（`TZ=UTC` で再現と解消を確認）       |
| `tests/src/exec/opencode-permissions.test.ts`                | 期待値が POSIX の絶対パス                                                                                                             | テストの書き方                             | `resolvedSlashPath` で期待値を組む                                                        |
| `tests/src/exec/plan-conventions.test.ts`                    | `taskRecordPrefixes` は `/` を返すが、期待値が native だった                                                                          | テストの書き方                             | 期待値を `/` に揃える                                                                     |
| `tests/src/exec/plan-implementation-evidence.test.ts`        | ドライブをまたぐ plan の規約の参照（下記 A）                                                                                          | 製品の不具合                               | 同上（A）                                                                                 |
| `tests/src/exec/plans-generated-kata.test.ts`                | ドライブをまたぐ plan の規約の参照（下記 A）                                                                                          | 製品の不具合                               | 同上（A）                                                                                 |
| `tests/src/exec/plans.test.ts`                               | ドライブをまたぐ plan の規約の参照（下記 A）                                                                                          | 製品の不具合                               | 同上（A）                                                                                 |
| `tests/src/exec/register-plan-escape.test.ts`                | ドライブをまたぐ plan の規約の参照（下記 A）                                                                                          | 製品の不具合                               | 同上（A）                                                                                 |
| `tests/src/exec/register-resume.test.ts`                     | artifacts の無い run から復元した plan・result の ref が `\` 区切りになる                                                             | 製品の不具合                               | `src/exec/register-resume.ts` で ref を `/` 区切りにする                                  |
| `tests/src/exec/review-kata.test.ts`                         | 型の参照（rulebook・sample）が `_MISSING_` に解決され、成果物の評価も呼ばれない。経路が深く特定できなかった                           | 未特定                                     | 未対応（下記 C）                                                                          |
| `tests/src/exec/run/inplace.test.ts`                         | command Job の手順が POSIX の sh の構文。Windows の job の手順は `cmd.exe` で動く                                                     | Windows では意味の無いもの                 | その `it` を外す                                                                          |
| `tests/src/exec/run/track-filter.test.ts`                    | `EBUSY`。`afterEach` は先に `chdir` で戻っており、開いたままのファイルか子プロセスが残っているとみられるが、特定できなかった          | 未特定                                     | 未対応（下記 C）                                                                          |
| `tests/src/exec/scaffold-viewpoints.test.ts`                 | `scaffoldViewpoints` が出力先のディレクトリを `/` だけで切り出し、Windows では作らない                                                | 製品の不具合                               | `src/review/plan.ts` で `dirname()` を使う                                                |
| `tests/src/exec/task-repos.test.ts`                          | 期待値が POSIX の絶対パス。製品の Claude の `Edit(...)` 規則も Windows の形でなかった                                                 | 製品の不具合・テストの書き方               | `claudeRulePath` を足す。期待値を `resolve()` で組み、`claudeRulePath` の単体テストを足す |
| `tests/src/exec/validate-records.test.ts`                    | 製品は `/` 区切りを報告するが、期待値が native だった。symlink の作成も含む                                                           | テストの書き方・Windows では意味の無いもの | 期待値を `/` に揃え、symlink のテストを外す                                               |
| `tests/src/exec/validation-metrics.test.ts`                  | 親の検証の reporter（`tests/helpers/parent-validation-reporter.ts`）が native の区切りで報告していた                                  | テストの書き方                             | reporter で `/` に揃える                                                                  |
| `tests/src/exec/watch-control.test.ts`                       | プロセスの cwd を POSIX のパスで与えていたが、製品は native の区切りで分ける                                                          | テストの書き方                             | `path.join()` で cwd を組む                                                               |
| `tests/src/exec/worktree.test.ts`                            | fixture が POSIX の `node_modules/.bin/tsx`・`specdojo` を置いていた（製品は Windows では `tsx/dist/cli.mjs`・`specdojo.cmd` を見る） | テストの書き方                             | `tsxCliPath`・`binShimName` で fixture と期待値を組む                                     |
| `tests/src/grade/grade.test.ts`                              | native のパスを `/` を含む文字列で照合していた                                                                                        | テストの書き方                             | `/` に直してから照合する                                                                  |
| `tests/src/init/environment.test.ts`                         | 実行ビットの確認                                                                                                                      | Windows では意味の無いもの                 | Windows では飛ばす                                                                        |
| `tests/src/job/job.test.ts`                                  | 手順が POSIX の sh の構文。Windows の job の手順は `cmd.exe` で動く                                                                   | Windows では意味の無いもの                 | `describe.skipIf` で外す                                                                  |
| `tests/src/job/noop.test.ts`                                 | ドライブをまたぐ plan の規約の参照（下記 A）                                                                                          | 製品の不具合                               | 同上（A）                                                                                 |
| `tests/src/register/approach.test.ts`                        | 索引から得た対象のパスが `\` 区切りになり、`--target-path` の検査で落ちた                                                             | 製品の不具合                               | `src/register/deliverable-target.ts` を直す（下記 D）                                     |
| `tests/src/register/catalogless-target.test.ts`              | `--target-path` が `\` を区切りとして受け付けない。symlink の作成も含む                                                               | 製品の不具合・Windows では意味の無いもの   | D の修正。`docs\outside.md` を拒む例を POSIX だけにし、symlink のテストを外す             |
| `tests/src/register/external-project.test.ts`                | 製品は Windows で `specdojo.cmd` を `cmd.exe` で起動するが、期待値は shim を直接起動していた                                          | テストの書き方                             | 期待値を `platformSpawn` で組む                                                           |
| `tests/src/review/plan.test.ts`                              | scaffold-viewpoints と同じ                                                                                                            | 製品の不具合                               | 同上                                                                                      |
| `tests/src/shared/dist-freshness.test.ts`                    | 中断の案内のパスが `\` 区切りになる                                                                                                   | 製品の不具合                               | `src/shared/dist-freshness.ts` で表示を `/` にする                                        |
| `tests/src/shared/reference-directories.test.ts`             | Claude の `Edit(...)` 規則が Windows の生のパスだった                                                                                 | 製品の不具合・テストの書き方               | `claudeRulePath` で期待値を組む                                                           |
| `tests/src/shared/specdojo-config-command.test.ts`           | 一時ディレクトリへ `chdir` したまま `finally` で消していた（`EBUSY`）                                                                 | テストの書き方                             | `finally` で先に元のディレクトリへ戻す                                                    |
| `tests/src/shared/specdojo-config.test.ts`                   | `base_path` との結合に `join()` を使い、設定のパスが `\` で返る                                                                       | 製品の不具合                               | `src/shared/specdojo-config.ts` で `posix.join()` にする                                  |
| `tests/src/shared/workspace-scaffold.test.ts`                | specdojo-config-command と同じ（`EBUSY`）                                                                                             | テストの書き方                             | 同上                                                                                      |
| `tests/tools/check-src-imports-in-dependencies.test.ts`      | 違反の報告のパスが `\` 区切りになる                                                                                                   | 製品の不具合                               | `tools/check-src-imports-in-dependencies.mjs` で `/` にする                               |
| `tests/tools/grade-per-document.test.ts`                     | `readdirSync` の native のパスを `/` で照合していた                                                                                   | テストの書き方                             | `/` に直してから照合する                                                                  |
| `tests/tools/lint-mermaid.test.ts`                           | `@mermaid-js/mermaid-cli` が CI で入っていない                                                                                        | CI の環境                                  | CI の変更の案（下記 B）                                                                   |

### 5.1. 補足

- A（plan の規約の参照）: CI ではリポジトリが `D:`、一時ディレクトリが `C:` にある。リポジトリの印（`.git`・`.specdojo/specdojo.config.json`）の無い一時ディレクトリの plan は、起点が SpecDojo の root（`D:`）になる。ドライブをまたぐと相対パスにできず、絶対パスの参照になって検証で落ちていた。印が見つからず、SpecDojo の root が別のドライブにあるときは、plan のドライブの直下を起点にした。POSIX では root が常に `/` なので、動きは変わらない。
- B（CI の変更の案）: `.github/workflows/onboarding.yml` の `windows-git-bash` ジョブで、`npm ci` の後に `npm --prefix packages/docs-site ci` を足す。`deploy.yml` と同じ手順。Chromium の download が重ければ、その段に `PUPPETEER_SKIP_DOWNLOAD: "true"` を付けて、3 件が通るかを確かめる。
- C（未特定の 3 件）: `tests/src/catalog/plan-command.test.ts`・`tests/src/exec/review-kata.test.ts`・`tests/src/exec/run/track-filter.test.ts` は、上の修正（`base_path` の結合・`--target-path`・パスの区切り）で直る可能性がある。次の Windows の CI のログで、残っていれば失敗の全文から別の項目で調べる。
- D（`--target-path`）: Windows に限り `\` を区切りとして受け付ける。POSIX では `\` がファイル名の文字なので、これまでどおり拒む。索引から得た対象のパスと、symlink の検査の相対パスも `/` に揃えた。
- `limit` の修正で、`(Asia/Tokyo)` のように IANA の名前の付いた解除時刻は、Linux でも host のタイムゾーンによらず、その名前の時差で読むようになる。host が JST なら、これまでと同じ結果になる。

### 5.2. 2 回目の対応結果

1 回目と同じく、完了条件に書かれた最初のエラーとコードから原因を推定した。Linux では、対象の 20 ファイルのうち除外した 3 件を除く 17 件と、lock を使う周辺のテストを含む 47 ファイルが通ることを確かめた。Windows で通ったかは確かめていない。

| テストのファイル                                      | 原因                                                                                                                                                                         | 分類                       | 直した内容                                                                                           |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------- |
| `tests/packages/docs-site/chat.test.ts`               | `packages/docs-site` の依存（`@vue/compiler-dom`）が CI で入っていない。依存を静的に import するため、テストの中では外せない                                                 | CI の環境                  | `vitest.unit.config.ts` で、docs-site の依存の無い Windows に限り除外する。CI の変更の案は 5.1 の B  |
| `tests/packages/docs-site/gen-mermaid-svg.test.ts`    | `@mermaid-js/mermaid-cli` が CI で入っていない                                                                                                                               | CI の環境                  | 同上                                                                                                 |
| `tests/src/catalog/plan-command.test.ts`              | `deriveProjectId` がカタログのパスを `/projects/` の `/` 区切りでだけ照合し、Windows で `project_id` を得られず `catalog plan scaffold` が止まる                             | 製品の不具合               | `src/catalog/scaffold.ts` で、Windows に限り `\` を `/` に揃えてから照合する                         |
| `tests/src/devcontainer/scaffold.test.ts`             | mock の `existsSync`・`readFile` が `.vscode/extensions.json` を `/` 区切りで照合し、製品の渡す `\` 区切りのパスに当たらない                                                 | テストの書き方             | mock の中で `/` に揃えてから照合する                                                                 |
| `tests/src/exec/deliverable.test.ts`                  | `findDeliverableInfo` がカタログのファイル名を `split("/")` で切り出し、Windows では `dct-*.yaml` を 1 件も拾わない。成果物の情報が `_MISSING_` になり `depends_on` も出ない | 製品の不具合               | `src/exec/plans-core.ts` で `basename()` を使う                                                      |
| `tests/src/exec/draft-plan.test.ts`                   | 同上（rulebook の参照が出ない）                                                                                                                                              | 製品の不具合               | 同上                                                                                                 |
| `tests/src/exec/plan-conventions.test.ts`             | テストが native の相対パスを `split("/")` で分けて encode し、`\` が `%5C` になった                                                                                          | テストの書き方             | `split(sep)` にする                                                                                  |
| `tests/src/exec/plan-implementation-evidence.test.ts` | `findDeliverableInfo` と同じ                                                                                                                                                 | 製品の不具合               | 同上（`plans-core.ts`）                                                                              |
| `tests/src/exec/plans-generated-kata.test.ts`         | `findDeliverableInfo` と同じ                                                                                                                                                 | 製品の不具合               | 同上                                                                                                 |
| `tests/src/exec/plans.test.ts`                        | `findDeliverableInfo` と同じ（`path` が `_MISSING_`）                                                                                                                        | 製品の不具合               | 同上                                                                                                 |
| `tests/src/exec/review-kata.test.ts`                  | `findDeliverableInfo` と同じ。成果物が見つからず、型の参照が `_MISSING_` になった（1 回目の C の 1 件）                                                                      | 製品の不具合               | 同上                                                                                                 |
| `tests/src/exec/run/inplace.test.ts`                  | command Job の手順と前提条件が POSIX の sh の構文（`printf`・`touch`・`>&2`・複数行の `exit`）。Windows の job の手順は `cmd.exe` で動く                                     | Windows では意味の無いもの | 該当する 4 つの `it` を `it.skipIf` で外し、理由をコメントに書く                                     |
| `tests/src/exec/run/register-scope.test.ts`           | `EBUSY`。lock の heartbeat の子プロセスが一時ディレクトリを cwd にして起動し、kill の完了前に削除していた                                                                    | 製品の不具合               | `src/shared/cross-process-lock.ts` で heartbeat を Node の導入先のディレクトリから起動する（下記 E） |
| `tests/src/exec/run/track-filter.test.ts`             | 同上（1 回目の C の 1 件）                                                                                                                                                   | 製品の不具合               | 同上（E）                                                                                            |
| `tests/src/grade/grade.test.ts`                       | 型の参照のパスと、更新したファイルのパスが native の区切りで返るのを、`/` の期待値と照合していた                                                                             | テストの書き方             | 参照のパスを `/` に揃え、正規表現を `[\\/]` にする                                                   |
| `tests/src/grade/run.test.ts`                         | `register-scope` と同じ（`EBUSY`）                                                                                                                                           | 製品の不具合               | 同上（E）                                                                                            |
| `tests/src/job/noop.test.ts`                          | git の status の代わりに、テストが native の相対パスを渡していた（製品は `/` 区切りで照合する）                                                                              | テストの書き方             | 渡すパスを `/` に揃える                                                                              |
| `tests/src/project/playbook.test.ts`                  | 1 回目に設定のパスを `/` 区切りに直したが、期待値が `join()`（`\`）のままだった                                                                                              | テストの書き方             | 期待値を `/` 区切りの文字列にする                                                                    |
| `tests/tools/grade-per-document.test.ts`              | `readdirSync` の native のパスを `/` の正規表現で照合していた（1 回目に直したのと別の箇所）                                                                                  | テストの書き方             | `/` に揃えてから照合する                                                                             |
| `tests/tools/lint-mermaid.test.ts`                    | `@mermaid-js/mermaid-cli` が CI で入っていない                                                                                                                               | CI の環境                  | `chat.test.ts` と同じく除外する                                                                      |

- E（lock の heartbeat）: heartbeat の子プロセスは cwd を指定せずに起動し、実行中のリポジトリか worktree を cwd にしていた。Windows では、プロセスの cwd にあるディレクトリは消せない（`EBUSY`）。lock を手放すときの kill は非同期のため、すぐ後の削除と重なる。利用者の環境でも、worktree の削除などを妨げうる。heartbeat を `dirname(process.execPath)` から起動し、lock のディレクトリは絶対パスで渡すようにした。POSIX では cwd がディレクトリの削除を妨げないため、動きは変わらない。
- docs-site の 3 件の除外は、`process.platform === "win32"` で `packages/docs-site/node_modules` が無いときだけ効く。5.1 の B の案で CI が依存を入れれば、Windows でも流れる。

### 5.3. 3 回目の対応結果

完了条件にある 5 ファイル（11 件）のエラーと実装を照合した。今回の変更でテストの除外は追加していない。Linux の単体テスト・型検査・lint は親 runner が実行する。executor では Windows を実行できないため、Windows で通ったとは判断していない。

executor では変更した 7 ファイルの Prettier 整形、`npm run validate:history-links`、hook に定められた `node --import tsx tools/catalog-validate-if-configured.mjs` を実行し、いずれも終了コード 0 を確認した。カタログ検証では参照先の未作成などの警告が出ている。

| テストのファイル                          | 原因                                                                                                                                                         | 分類           | 直した内容                                                                                                                                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/src/devcontainer/scaffold.test.ts` | Node の native のパスと、Git Bash が `HOME` を変換した POSIX のパスでログを比較していた。生成する script は Dev Container の Bash 用で、配置先の実体は正しい | テストの書き方 | Emacs・Vim のログの期待値を、同じ `HOME` を渡した Bash から得たパスで組む。配置先のファイル内容と既存設定の保持の検査も維持する                                                                                   |
| `tests/src/exec/plan-conventions.test.ts` | `planConventionsFiles` が旧形式の参照に含まれる native の相対パスを拒否する。Windows で保存済みの plan の読み込みや移動にも影響する                          | 製品の不具合   | Windows でだけ、decode 後の `\` を `/` に揃えて検証・解決する。新旧形式と URL encode された旧形式を回帰テストに追加し、絶対パス・snapshot の欠損・ハッシュ不一致の拒否も確かめる。POSIX では `\` の拒否を維持する |
| `tests/src/exec/plans.test.ts`            | 返却する plan の native のパスを `/` 専用の正規表現で比較していた                                                                                            | テストの書き方 | 区切りを `[\\/]`、run の 1 階層を `[^\\/]+` で照合する                                                                                                                                                            |
| `tests/src/exec/run/inplace.test.ts`      | 同じパスの比較が 5 箇所に残っていた                                                                                                                          | テストの書き方 | task・deliverable・完了後の plan のパスを両方の区切りで照合する                                                                                                                                                   |
| `tests/src/grade/grade.test.ts`           | 参照例と criteria の native のパスを `/` 専用の正規表現で比較していた                                                                                        | テストの書き方 | 参照例 2 箇所と criteria 1 箇所の区切りを `[\\/]` で照合する                                                                                                                                                      |

申し送り: 統合と承認された push の後に、オーケストレーターが `onboarding` の `windows-git-bash` ジョブで `npm run test:unit` を確かめる。失敗が 0 件になったら、`.github/workflows/onboarding.yml` の同ジョブの `npm run test:unit` の段から `continue-on-error: true` と、その直前の暫定措置のコメントを取り除く変更を提案する。これは Windows の成功を確認してから適用する保護された設定の変更であり、executor は変更していない。

### 5.4. CHANGELOG に書く事項

区分: 不具合修正

- Windows で、`specdojo-docs-lint` の `yaml-schema`・`history-links` などの検査と、`markdownlint`・`remark` が起動しない不具合を直しました。`register add` の `--target-path` が区切りの `\` を受け付けない不具合、設定のパス（`base_path` との結合）が `\` 区切りで返る不具合、一時ディレクトリなど別のドライブにある plan の規約の参照が検証で落ちる不具合も直しました。Claude へ渡す追加のディレクトリの編集の許可は、Claude が照合する `//c/...` の形で渡すようにしました（PJR-03EC）。
- Windows で、成果物カタログのファイル名を読み違えて plan の成果物の情報（`path`・rulebook の参照・`depends_on`）が `_MISSING_` になる不具合と、`catalog plan scaffold` が `project_id` を得られずに止まる不具合を直しました。lock の heartbeat がリポジトリを cwd にして起動し、Windows で一時ディレクトリや worktree の削除を妨げる不具合も直しました（PJR-03EC）。
- agent の利用上限の通知にある `resets 2:20am (Asia/Tokyo)` のような IANA のタイムゾーン名を読み、host のタイムゾーンによらず解除時刻を求めるようにしました（PJR-03EC）。
- Windows で、共通規約の参照に `\` 区切りの相対パスを含む保存済み plan を読み込めない不具合を直しました（PJR-03EC）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4rg8-windows-git-bash]]: Windows と Git Bash の CI を足した派生元。
