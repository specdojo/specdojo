---
specdojo:
  id: prj-0001:xer-pjr-0gmt-20261130t001321z-280b8078
  type: exec-result
  task_id: PJR-0GMT
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0GMT/pjr-0gmt-20261130T001321Z-280b8078/plan.md
  started_at: "2026-11-30T00:13:27.799Z"
  completed_at: "2026-11-30T00:32:29.280Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Revised the rulebooks and samples for utc, itc, etc, stc, atc (detail and index) and tsp-index so detail docs are views generated from test code and reports. Only non-automated test cases are hand-written. Unit tests now include single UI component tests. Updated the ticket's work, results and related-document sections. The kata grade is left to the orchestrator.

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: 変更、+42 / -38 行
- `docs/ja/specdojo/rulebooks/atc-rulebook.md`: 変更、+97 / -82 行
- `docs/ja/specdojo/rulebooks/etc-index-rulebook.md`: 変更、+35 / -34 行
- `docs/ja/specdojo/rulebooks/etc-rulebook.md`: 変更、+92 / -107 行
- `docs/ja/specdojo/rulebooks/itc-index-rulebook.md`: 変更、+38 / -39 行
- `docs/ja/specdojo/rulebooks/itc-rulebook.md`: 変更、+88 / -107 行
- `docs/ja/specdojo/rulebooks/stc-index-rulebook.md`: 変更、+42 / -36 行
- `docs/ja/specdojo/rulebooks/stc-rulebook.md`: 変更、+95 / -106 行
- `docs/ja/specdojo/rulebooks/tsp-index-rulebook.md`: 変更、+18 / -12 行
- `docs/ja/specdojo/rulebooks/utc-index-rulebook.md`: 変更、+58 / -54 行
- `docs/ja/specdojo/rulebooks/utc-rulebook.md`: 変更、+87 / -98 行
- `docs/ja/specdojo/samples/atc-index-sample.md`: 変更、+53 / -48 行
- `docs/ja/specdojo/samples/atc-sample.md`: 変更、+36 / -92 行
- `docs/ja/specdojo/samples/etc-index-sample.md`: 変更、+24 / -25 行
- `docs/ja/specdojo/samples/etc-sample.md`: 変更、+63 / -135 行
- `docs/ja/specdojo/samples/itc-index-sample.md`: 変更、+34 / -36 行
- `docs/ja/specdojo/samples/itc-sample.md`: 変更、+46 / -123 行
- `docs/ja/specdojo/samples/stc-index-sample.md`: 変更、+51 / -41 行
- `docs/ja/specdojo/samples/stc-sample.md`: 変更、+41 / -115 行
- `docs/ja/specdojo/samples/tsp-index-sample.md`: 変更、+15 / -14 行
- `docs/ja/specdojo/samples/utc-index-sample.md`: 変更、+60 / -46 行
- `docs/ja/specdojo/samples/utc-sample.md`: 変更、+36 / -80 行

## 3. 申し送り

- Run the kata grade with the opus evaluator after integration. It launches an agent, so the executor did not run it. If it does not pass, fix it as the next round of the same item.
- After PJR-32BZ implements the generator command, replace the `_UNDECIDED_` notes and the manual 'generation steps' in utc-rulebook, itc-rulebook, etc-rulebook, stc-rulebook and atc-rulebook with steps that use the command. The command name, input options and output location are still undecided.
- Proposal: split off a new item to revise `test-document-scope-standard`. It still calls the detail catalogs the case SSOT and the primary source of `trace_key`, and puts the case-table common columns in `*c-index`. Out of scope for this item, so it was not changed.
- Proposal: align `trc-requirements-to-tests-sample` in a follow-up to PJR-JE7C. Its stage assignment (only BAC-01 and AC-01 at acceptance and system) conflicts with the requirement items in the `stc-index-sample` target table (BAC-02, BAC-03, AC-02 and AC-05 also at system). It also verifies SC-01 and AC-03 with automated acceptance tests, while `atc-sample` treats them as non-automated cases.
- Proposal: extend the generation steps in `trc-requirements-to-tests-rulebook` and the PJR-32BZ command to also collect the requirement column of non-automated system and acceptance cases, which uses the `@req:&lt;doc&gt;:&lt;item&gt;` form.
- `dct-test-specs.yaml` catalog descriptions of the detail catalogs were not changed. Review them when the catalog is next updated.
- CHANGELOG draft (Changed): The detail catalogs for the test stages (utc, itc, etc, stc, atc) are now views generated from test code and test reports (JUnit XML, Playwright JSON). Only non-automated test cases are hand-written. The trace table, `trace_key` and the case-table common columns were removed, and the catalog index gained a target table and common test-code rules. Unit tests now include UI component tests.

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
