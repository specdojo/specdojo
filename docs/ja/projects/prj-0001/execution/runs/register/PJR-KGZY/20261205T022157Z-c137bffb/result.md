---
specdojo:
  id: prj-0001:xer-pjr-kgzy-20261205t022157z-c137bffb
  type: exec-result
  task_id: PJR-KGZY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KGZY/20261205T022157Z-c137bffb/plan.md
  started_at: "2026-12-05T02:22:04.992Z"
  completed_at: "2026-12-05T02:43:34.767Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Finished ticket rows 4-6. Doc ids, wikilinks and exec doc-id targets now resolve across declared repositories through resolveDocIdAcrossRepos (src/docs/repo-doc-ids.ts, used by index lookup and inferChangeScope); the docs site rejects ambiguous ids the same way. Catalog consumers resolve &lt;repo&gt;:&lt;path&gt; through resolveCatalogFilePath (plans-core, catalog/plan); trash rejects declared-repository documents and the dashboard does not link them. Added a real-Git multi-repository/worktree integration test, unit tests, updated the config/command references, and recorded the results and CHANGELOG draft in the ticket.

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 変更、+11 / -4 行
- `docs/specdojo/schemas/v1/dct.schema.yaml`: 変更、+2 / -0 行
- `packages/docs-site/.vitepress/product-repos.ts`: 変更、+23 / -6 行
- `src/catalog/build.ts`: 変更、+142 / -73 行
- `src/catalog/catalog.ts`: 変更、+25 / -1 行
- `src/catalog/plan-generate.ts`: 変更、+3 / -2 行
- `src/catalog/plan.ts`: 変更、+21 / -1 行
- `src/dashboard/dashboard.ts`: 変更、+4 / -0 行
- `src/deliverable/trash.ts`: 変更、+9 / -0 行
- `src/docs/doc-index.ts`: 変更、+5 / -0 行
- `src/docs/index-command.ts`: 変更、+14 / -2 行
- `src/exec/plans-core.ts`: 変更、+12 / -2 行
- `src/exec/run/change-scope.ts`: 変更、+30 / -0 行
- `src/shared/catalog-paths.ts`: 変更、+31 / -7 行
- `src/shared/specdojo-config.ts`: 変更、+9 / -32 行
- `tests/packages/docs-site/product-repos.test.ts`: 変更、+30 / -0 行
- `tests/src/catalog/build.test.ts`: 変更、+93 / -0 行
- `tests/src/catalog/paths.test.ts`: 変更、+18 / -0 行
- `tests/src/deliverable/trash.integration.test.ts`: 変更、+18 / -0 行
- `src/docs/repo-doc-ids.ts`: 追加、+71 / -0 行
- `src/shared/repo-ref.ts`: 追加、+134 / -0 行
- `src/shared/repo-resolver.ts`: 追加、+235 / -0 行
- `tests/src/docs/repo-doc-ids.test.ts`: 追加、+99 / -0 行
- `tests/src/shared/repo-ref.test.ts`: 追加、+101 / -0 行
- `tests/src/shared/repo-resolver.integration.test.ts`: 追加、+171 / -0 行
- `tests/src/shared/repo-resolver.test.ts`: 追加、+221 / -0 行

## 3. 申し送り

- Validation row 8 of the ticket stays open: npm run typecheck / lint:ts / test:unit / validate:schema / lint:md are parent validations; confirm them with the parent runner results.
- Grade results for declared-repository documents are not supported: plans-core gradeFindingsText/gradeResultRef treat &lt;repo&gt;:&lt;path&gt; documents as having no grade results because where those result files should live is undecided. Handle it in a separate item if needed.
- PJR-BEQ7 open point (unchanged): #symbol is not implemented; `#` is part of the path. Before implementing &lt;repo&gt;:&lt;path&gt;#&lt;symbol&gt;, decide whether to split at the last `#` (which would forbid `#` in filenames).
- index replace still expands [[id]] only from the project index; product-repository ids are resolved by index lookup, exec targets and the docs site.
- CHANGELOG draft is in ticket section 5.5 (Added: catalog &lt;repo&gt;:&lt;path&gt;, cross-repository doc id resolution; Changed: docs site ambiguous ids). No protected configuration change is needed.
- `tmp/extract_evidence.py` could not be deleted because rm needed approval; it is under tmp/ and excluded from commits.

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
