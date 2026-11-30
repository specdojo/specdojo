---
specdojo:
  id: prj-0001:xer-pjr-32bz-20261130t003425z-d88167ab
  type: exec-result
  task_id: PJR-32BZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-32BZ/pjr-32bz-20261130T003425Z-d88167ab/plan.md
  started_at: "2026-11-30T00:34:31.363Z"
  completed_at: "2026-11-30T00:54:33.284Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Added `specdojo test-docs generate` (src/test-docs/): it reads Playwright JSON and JUnit XML reports plus `@req:`/`@p0` tags, writes `&lt;level&gt;-&lt;term&gt;` test documents and `trc-requirements-to-tests`, keeps the hand-written manual-case sections, and exits 1 on unknown IDs and untested requirements (`--fail-on` changes which, `--check` detects stale docs). Added unit tests (15), a test-docs section in the command reference, and updated the ticket's work table, results, decisions and CHANGELOG draft.

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+80 / -2 行
- `src/specdojo.ts`: 変更、+2 / -0 行
- `src/test-docs/analyze.ts`: 追加、+469 / -0 行
- `src/test-docs/command.ts`: 追加、+63 / -0 行
- `src/test-docs/config.ts`: 追加、+318 / -0 行
- `src/test-docs/generate.ts`: 追加、+165 / -0 行
- `src/test-docs/markdown.ts`: 追加、+106 / -0 行
- `src/test-docs/render.ts`: 追加、+408 / -0 行
- `src/test-docs/reports.ts`: 追加、+268 / -0 行
- `src/test-docs/requirements.ts`: 追加、+96 / -0 行
- `src/test-docs/tags.ts`: 追加、+55 / -0 行
- `src/test-docs/types.ts`: 追加、+129 / -0 行
- `src/test-docs/xml.ts`: 追加、+55 / -0 行
- `tests/src/test-docs/generate.test.ts`: 追加、+374 / -0 行
- `tests/src/test-docs/reports.test.ts`: 追加、+211 / -0 行

## 3. 申し送り

- Decision: placed the command as a new top-level group `test-docs generate`. `catalog` handles the deliverable catalog and `index` handles the doc-id index, and neither takes test reports. `build` is reserved for the internal `build --only` entries, so the verb is `generate`.
- Decision: input is a YAML config (`--config`). Targets, assigned requirements, test paths and basis specs are read from the `&lt;level&gt;-index` target table (the source of truth); the config can only override or add targets. Paths are relative to the current directory.
- Decision: tags are read from reports (Playwright tags/annotations; JUnit title-embedded tags and `&lt;property name=tags|req&gt;`) rather than parsing test code, to stay language-independent per PJR-N8ZH. Use `playwright test --list --reporter=json` as an extra report to list tests that have no results.
- Decision: `untested` means a population item with no test or manual case at any level (trc `未着手`) and fails by default together with `unknown-id`. Assigned-but-missing in a term (`missing-in-term`), `out-of-population`, `unassigned-in-term` and `unmapped-test` are warnings. The `items` option limits the population so out-of-scope items (e.g. SC-02〜06) don't fail.
- Follow-up: the atc/stc/etc/itc/utc rulebooks and trc-requirements-to-tests-rulebook still describe a manual generation procedure, with an `_UNDECIDED_` note referencing PJR-32BZ. Replacing it with the command needs a separate kata-revision ticket (out of scope here).
- Follow-up (PJR-JE7C): the trc rulebook asks for author-written '優先する要求項目と理由' in the coverage summary. The command generates that section, so the note is expected in 'ギャップと対応方針' for now; the rulebook revision should settle this.
- CHANGELOG draft (Added) is in ticket section 5.3; CHANGELOG.md was not edited. No protected configuration changes were needed.
- Ticket work row 5 (typecheck/lint:ts/test:unit and the parent validations) is left `open` because the parent runner executes those checks.

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
