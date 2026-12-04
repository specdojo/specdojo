---
specdojo:
  id: prj-0001:xer-pjr-4rg8-20261201t155225z-a9e25c01
  type: exec-result
  task_id: PJR-4RG8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4RG8/20261201T155225Z-a9e25c01/plan.md
  started_at: "2026-12-01T15:52:31.347Z"
  completed_at: "2026-12-01T16:10:25.215Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Made SpecDojo work on Windows with Git Bash: all .cmd launches now go through one helper that uses cmd.exe on Windows, job steps with double quotes no longer break under cmd.exe, .gitattributes was added to the repo and to init and config init, content hashes ignore CRLF vs LF, update uses a junction on Windows, and the guides have Windows instructions. The windows-latest CI job could not be added because .github/workflows is protected; the proposed job and the steps for checking on a real Windows machine are in the ticket.

## 2. 変更ファイル

- `README.ja.md`: 変更、+3 / -1 行
- `README.md`: 変更、+3 / -1 行
- `docs/ja/specdojo/guides/job-sequence-guide.md`: 変更、+9 / -0 行
- `docs/ja/specdojo/guides/quick-start-guide.md`: 変更、+19 / -1 行
- `src/commands/build.ts`: 変更、+6 / -2 行
- `src/commands/doctor.ts`: 変更、+7 / -1 行
- `src/commands/init.ts`: 変更、+7 / -0 行
- `src/commands/nightly-integration-tests.ts`: 変更、+4 / -1 行
- `src/commands/watch.ts`: 変更、+6 / -2 行
- `src/docs/translation-staleness.ts`: 変更、+2 / -1 行
- `src/exec/parent-validation.ts`: 変更、+18 / -15 行
- `src/exec/queue-command.ts`: 変更、+4 / -2 行
- `src/exec/run/job.ts`: 変更、+4 / -2 行
- `src/exec/run/mode-shared.ts`: 変更、+7 / -2 行
- `src/exec/watch-remedy.ts`: 変更、+4 / -2 行
- `src/exec/worktree-ops-commit.ts`: 変更、+5 / -2 行
- `src/exec/worktree-process.ts`: 変更、+4 / -1 行
- `src/exec/worktree.ts`: 変更、+4 / -8 行
- `src/job/job.ts`: 変更、+4 / -4 行
- `src/register/external-project.ts`: 変更、+13 / -20 行
- `src/routine/routine.ts`: 変更、+4 / -2 行
- `src/shared/dist-freshness.ts`: 変更、+4 / -2 行
- `src/shared/grade-result.ts`: 変更、+10 / -1 行
- `src/shared/spawn-self.ts`: 変更、+15 / -5 行
- `src/shared/specdojo-config.ts`: 変更、+5 / -2 行
- `src/update/run.ts`: 変更、+6 / -3 行
- `src/update/system.ts`: 変更、+32 / -11 行
- `templates/copilot/exec-defaults-snippet.yaml`: 変更、+1 / -0 行
- `templates/init-exec-defaults.yaml`: 変更、+2 / -0 行
- `tests/src/docs/translation-staleness.test.ts`: 変更、+16 / -0 行
- `tests/src/grade/result.test.ts`: 変更、+23 / -0 行
- `tests/src/shared/spawn-self.test.ts`: 変更、+8 / -2 行
- `.gitattributes`: 追加、+6 / -0 行
- `src/shared/platform-spawn.ts`: 追加、+152 / -0 行
- `src/shared/specdojo-gitattributes.ts`: 追加、+93 / -0 行
- `tests/src/shared/platform-spawn.test.ts`: 追加、+147 / -0 行
- `tests/src/shared/specdojo-gitattributes.test.ts`: 追加、+80 / -0 行

## 3. 申し送り

- Decision: all .cmd launches go through cmd.exe /d /s /c with cross-spawn-style escaping and windowsVerbatimArguments (src/shared/platform-spawn.ts). Running each tool's JS entry with node was rejected because where npm-cli.js lives depends on how Node was installed. cmd.exe cannot pass line breaks, so a multi-line argument fails with an explicit error.
- Decision: the copilot `command_template` is not rewritten for Windows; the guide and templates say it cannot be used there, because "$(cat)" and the single-quoted allow list need a POSIX shell. The claude, codex and opencode templates are expected to work under cmd.exe; confirm on a real machine.
- Decision: .gitattributes is distributed by init and config init, which already write .gitignore. config scaffold only places the files you pick, so it does not get one.
- Decision: the translation source hash also converts line endings to LF before hashing, like `content_hash.` LF content keeps the same hash value.
- Protected configuration: .github/workflows/ cannot be changed. Add the windows-git-bash job written in the ticket section 'CI ジョブの案' to .github/workflows/onboarding.yml. Some unit tests that depend on POSIX behaviour may fail on its first run.
- Human check: run the real Windows steps in the ticket section '実機の Windows で確かめる' (doctor and init --no-tmux, git ls-files --eol, one exec run --register, and the Claude Code and codex sandbox checks).
- Follow-up: in docs/ja/specdojo/samples/job-sequence.yaml, the resume and auto-track steps are two-line '|' blocks and cmd.exe runs only the first line. Rewrite them with '&gt;-' and '&&' under a separate ticket.
- Follow-up: the English Quick Start guide (docs/en/specdojo/guides/quick-start-guide.md) is now an out-of-date translation of the Japanese one.
- Follow-up: when a parent validation times out on Windows, npm's child processes under cmd.exe may not be stopped (there is no process group). If this causes problems on a real machine, file a ticket to stop them with taskkill /T.
- CHANGELOG draft lines are in the ticket section 'CHANGELOG に書く事項' (Added, Fixed, Changed). CHANGELOG.md was not edited.
- 人の確認が必要: `windows-latest CI job and real Windows exec run --register`（Needs a change to the protected .github/workflows and a real Windows machine with agent CLI quota; the proposed job and the steps are in the ticket）
- 最上位に追加したファイル: `.gitattributes`

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
