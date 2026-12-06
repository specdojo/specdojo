---
specdojo:
  id: prj-0001:xer-pjr-4gab-20261206t082016z-bcb19ebb
  type: exec-result
  task_id: PJR-4GAB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4GAB/20261206T082016Z-bcb19ebb/plan.md
  started_at: "2026-12-06T08:20:25.599Z"
  completed_at: "2026-12-06T08:38:48.191Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Job の最上位の `repo` で調べるリポジトリを宣言できるようにし、revision の入力の解決先と checkpoint をそのリポジトリに結び付けた。違うリポジトリの checkpoint では Run を作らずに止める。`job checkpoint seed --carry-from` で旧 checkpoint の未処理の変更を新しい側へ引き継ぐ。`orchestrator integration-tests --repo` を足し、`job-grade-kata` の種別の絞り込みを本体の作業版の型に対応させた。統合テスト 11 件と単体テストを足し、コマンドリファレンス・構成のガイド・Job 定義標準・Job 実行設計・schema・個票を更新した。`npm test` の全件（個票の作業内容 No.8）は親 runner の結果で確かめる。

## 2. 変更ファイル

- `docs/ja/product/040-system-design/sysd-job-execution.md`: 変更、+3 / -0 行
- `docs/ja/projects/prj-0001/jobs/job-grade-kata.yaml`: 変更、+5 / -3 行
- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+14 / -11 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+14 / -6 行
- `docs/ja/specdojo/standards/job-definition-standard.md`: 変更、+27 / -18 行
- `docs/specdojo/schemas/v1/job-run.schema.yaml`: 変更、+4 / -0 行
- `docs/specdojo/schemas/v1/job.schema.yaml`: 変更、+7 / -0 行
- `src/commands/nightly-integration-tests.ts`: 変更、+36 / -6 行
- `src/exec/validate-records.ts`: 変更、+1 / -0 行
- `src/job/definition.ts`: 変更、+29 / -43 行
- `src/job/job.ts`: 変更、+268 / -10 行
- `tests/src/commands/nightly-integration-tests.test.ts`: 変更、+10 / -0 行
- `tests/src/job/job.test.ts`: 変更、+49 / -0 行
- `src/job/checkpoint-seed.ts`: 追加、+242 / -0 行
- `src/job/repository.ts`: 追加、+24 / -0 行
- `src/job/template.ts`: 追加、+55 / -0 行
- `tests/src/job/job-repository.integration.test.ts`: 追加、+397 / -0 行

## 3. 申し送り

- 個票の作業内容 No.8（`npm test`）は `open` のまま。executor は親の検証を実行しない取り決めのため、親 runner の `test:unit`・`test:integration` の結果で確かめる。手元では関係する単体テスト 2,298 件と統合テスト 38 件が通った。
- prj-0001 の Job は、本体を `repos` に宣言していない今の構成のまま変えていない（`job-grade-kata` の絞り込みの修正だけは入れた）。移行（PEZN の案 E・G）で、`job-translate-updated-docs` を本体の文書とプロジェクトの文書に分けて本体の側に `repo` と `&lt;repo&gt;:&lt;path&gt;` の `task.paths` を書き、`job-nightly-integration-tests` の command に `--repo &lt;name&gt;` を足し、`job checkpoint seed --carry-from` で checkpoint を移す。
- `job-grade-kata`・`job-grade-deliverable` の command の最初の `npm run build` は、分けた後のプロジェクトリポジトリには script が無い。外すか本体で組み立てるかを PEZN の案 E で決める。
- 引き継ぎの commit は seed を実行したホストの新しい側のリポジトリにだけあり、`refs/specdojo/job-checkpoints/...` は push されない。別のホストで Run を作ると revision の解決で止まる（黙って落とさない）。seed は定期の Job を動かすホストで実行する。
- CHANGELOG に書く事項は個票の対応結果「CHANGELOG に書く事項」にある（Added: Job の `repo`、`job checkpoint show`・`seed`、`orchestrator integration-tests --repo`。Changed: checkpoint のリポジトリが違う場合に止める。Fixed: `git_revision` の入力が commit 以外の object を受け付けていた問題）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
