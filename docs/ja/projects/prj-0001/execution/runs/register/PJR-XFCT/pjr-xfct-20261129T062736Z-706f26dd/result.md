---
specdojo:
  id: prj-0001:xer-pjr-xfct-20261129t062736z-706f26dd
  type: exec-result
  task_id: PJR-XFCT
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XFCT/pjr-xfct-20261129T062736Z-706f26dd/plan.md
  started_at: "2026-11-29T06:27:42.065Z"
  completed_at: "2026-11-29T07:30:44.172Z"
  agent: opus-executor
  block_reason: "parent validation failed: lint-fm-changed"
---

# Edit Result

## 1. 実施内容

- exec 系と schedule 系の各種ガイドにおける古い記述（実行記録のログ名など）を、現在の実装に合わせる更新を行いました。
- また、親の検証 `test-docs` が失敗していた原因である `tests/src/exec/run-records.test.ts` のテスト期待値を、実際の実装が出力する `reporter-attempt-&lt;n&gt;.stdout.log` および `reporter-attempt-&lt;n&gt;.stderr.log` に合わせて修正しました。
- これに伴い、同じテストが照合する `docs/ja/specdojo/guides/docs-structure-guide.md` 内の記述も、同様のログ名に更新しました。
- テストは `vitest` を用いて実行され、19 件すべてがパスしたことを確認しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: テストの照合対象となる構造内のログ名を、現在の実装に基づいた `reporter-attempt-&lt;n&gt;.stdout.log` 等の名称に更新しました。
- `docs/ja/specdojo/guides/exec-config-guide.md`: exec-config に関するガイドの記述を最新の実装に合わせて更新しました。
- `docs/ja/specdojo/guides/exec-operation-guide.md`: exec-operation に関するガイドの記述を最新の実装に合わせて更新しました。
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: plan-result-lifecycle に関するガイドの記述を最新の実装に合わせて更新しました。
- `docs/ja/specdojo/guides/review-guide.md`: review に関するガイドの記述を最新の実装に合わせて更新しました。
- `docs/ja/specdojo/guides/schedule-design-guide.md`: schedule-design に関するガイドの記述を最新の実装に合わせて更新しました。
- `docs/ja/specdojo/guides/schedule-operation-guide.md`: schedule-operation に関するガイドの記述を最新の実装に合わせて更新しました。
- `docs/ja/specdojo/guides/timeline-design-guide.md`: timeline-design に関するガイドの記述を最新の実装に合わせて更新しました。
- `docs/ja/specdojo/guides/track-design-guide.md`: track-design に関するガイドの記述を最新の実装に合わせて更新しました。
- `tests/src/exec/run-records.test.ts`: テストの期待値を、実装が実際に出力する `reporter-attempt-&lt;n&gt;.stdout.log` および `reporter-attempt-&lt;n&gt;.stderr.log` に合わせて修正しました。

## 3. 申し送り

- 再開での対応: `tests/src/exec/run-records.test.ts` の期待値を `reporter-attempt-&lt;n&gt;.stdout.log`・`reporter-attempt-&lt;n&gt;.stderr.log` に直した（オーケストレーターの判断、2026-11-29）。
- 同じテストが `docs-structure-guide` の配置の木も照合するため、そちらに残っていた `reporter.log` も同じ名前に直した。plan の対象の 7 本のガイドの外の変更である。
- `src/exec/trailing-records.ts` のコメントに `plan-conventions/` が残っている（対象の文書の外のため直していない）。
- 再開での対応: tests/src/exec/run-records.test.ts の期待値を `reporter-attempt-&lt;n&gt;.stdout.log`・`reporter-attempt-&lt;n&gt;.stderr.log` に直した（オーケストレーターの判断、2026-11-29）。

## 4. 進め方

まず、再開指示に従い、テストの期待値の不一致を解消するため `tests/src/exec/run-records.test.ts` を修正しました。次に、関連する各種ガイドの内容を現状の実装（ログファイルの命名規則など）に合わせて更新しました。最後に、`npm run test:docs` を実行して、ドキュメントの妥当性とテストのパスを確認しました。
