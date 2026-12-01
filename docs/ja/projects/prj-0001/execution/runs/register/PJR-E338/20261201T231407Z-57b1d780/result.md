---
specdojo:
  id: prj-0001:xer-pjr-e338-20261201t231407z-57b1d780
  type: exec-result
  task_id: PJR-E338
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-E338/20261201T231407Z-57b1d780/plan.md
  started_at: "2026-12-01T23:14:12.217Z"
  completed_at: "2026-12-01T23:24:11.197Z"
  agent: opus-executor
  block_reason: "parent validation failed: test-integration"
---

# Edit Result

## 1. 実施内容

- grade の結果と `done_criteria` の YAML を、書き出し直後に Prettier の API を用いて整形するように変更しました。
- これにより、値に二重引用符を含む `finding` がある場合に、hook の前後で書式が変わり、review タスクの統合が止まる問題を解決しました。
- YAML 書き出しに関連する 4 つの関数を `async` に変更し、呼び出し元およびテストコードの修正を行いました。
- 不要となった `tests/src/shared/yaml-prettier-stable.test.ts` を削除しました。

## 2. 変更ファイル

- `src/grade/apply.ts`: `async` 化に伴う実装の変更と `await` の追加。
- `src/grade/command-apply.ts`: 変更、+4 / -4 行
- `src/grade/result.ts`: `async` 化に伴う実装の変更と `await` の追加。
- `src/grade/run.ts`: `async` 化に伴う実装の変更と `await` の追加。
- `src/shared/markdown-format.ts`: Prettier を用いた整形処理の実装および変更。
- `src/shared/yaml.ts`: `async` 化に伴う実装の変更と `await` の追加。
- `tests/src/grade/finding-cause.test.ts`: `async` 関数呼び出しへの `await` 追加。
- `tests/src/grade/grade.test.ts`: `async` 関数呼び出しへの `await` 追加。
- `tests/src/grade/repo-results.test.ts`: `async` 関数呼び出しへの `await` 追加。
- `tests/src/grade/result.test.ts`: `async` 関数呼び出しへの `await` 追加。
- `tests/src/grade/size-metrics.test.ts`: 変更、+7 / -5 行
- `tests/src/grade/triggers.test.ts`: `async` 関数呼び出しへの `await` 追加。
- `tests/src/shared/yaml-prettier-stable.test.ts`: ファイルの削除。
- `tests/src/shared/markdown-format.test.ts`: 追加、+80 / -0 行

## 3. 申し送り

- 方式: 書き出しの直後に `src/shared/markdown-format.ts` の `formatWithPrettier`（prettier の API の `format`・`resolveConfig`・`getFileInfo` と `.prettierignore` を見る）で整える。「中身が同じなら書かない」の比較も整えた後の文字列で行い、再適用しても差分が出ない。1 回目の `alignCheckpointWithCommit` は残した。
- 非同期にした範囲: `renderGradeResult`・`writeGradeResult`・`renderDoneCriteriaDetail`・`applyGradeSubmission` を `async` にした. src の呼び出し元は `src/grade/run.ts` と `src/grade/command-apply.ts` の 2 つの action だけ（CLI は `parseAsync` で起動）. テストは `tests/src/grade/` の 6 ファイルに `await` を足した.
- 既存の prj-0001 の grade の結果と criteria 567 件を書き直して比べたところ、4 件（`bes-task-ready-selected`・`prj-0001.pm-communication-plan`・`prj-0001.prj-issues-and-approach`・`tsd-omlx-opencode`）で長い素の scalar の折り返し位置が変わった. 整える前の js-yaml の出力と同じで、以前の書き出しの折り返しとの差であり、prettier（`proseWrap: preserve`）は変えない. hook の前後で中身が変わる問題ではなく、再 grade で一度だけ差分になる.
- `tests/src/shared/yaml-prettier-stable.test.ts` は executor が `git rm` で消したため、削除が index に載ったまま（sandbox で unstage できなかった）. runner の commit で削除として入る想定.
- CHANGELOG に書く事項（区分: 不具合修正）: `grade` の結果と `done_criteria` の YAML を、書き出しの直後に commit hook と同じ prettier の設定で整えるようにしました. 値に `"` を含む `finding` があると、hook の前後で書式が変わり、schedule の review の統合が非対象の変更（`uncommitted=1`）で止まっていました. あわせて、hook が checkpoint のファイルを整えた場合も、task の worktree の index と主の作業ツリーの写しを commit の版へ揃えます（PJR-E338・PJR-G09A）.
- PJR-G09A の個票の対応結果と状態は、本項目の確認の後にオーケストレーターが更新する.
- 方式: 書き出しの直後に `src/shared/markdown-format.ts` の `formatWithPrettier`（prettier の API の `format`・`resolveConfig`・`getFileInfo` と `.prettierignore`）で整える。「中身が同じなら書かない」の比較も整えた後の文字列で行い、再適用しても差分が出ない。1 回目の `alignCheckpointWithCommit` は残した。
- 非同期にした範囲: `renderGradeResult`・`writeGradeResult`・`renderDoneCriteriaDetail`・`applyGradeSubmission` を async にした。src の呼び出し元は `src/grade/run.ts` と `src/grade/command-apply.ts` の 2 つの action だけ（CLI は `parseAsync` で起動）。テストは `tests/src/grade/` の 6 ファイルに await を足した。
- 既存の prj-0001 の grade の結果と criteria 567 件を書き直して比べたところ、4 件（`bes-task-ready-selected`・`prj-0001.pm-communication-plan`・`prj-0001.prj-issues-and-approach`・`tsd-omlx-opencode`）で長い素の scalar の折り返し位置が変わった。整える前の js-yaml の出力と同じで、以前の書き出しの折り返しとの差であり、prettier（`proseWrap: preserve`）は変えない。hook の前後で中身が変わる問題ではなく、再 grade で一度だけ差分になる。
- `tests/src/shared/yaml-prettier-stable.test.ts` は executor が `git rm` で消したため、削除が index に載ったまま（sandbox で unstage が許可されなかった）。runner の commit で削除として入る想定。
- CHANGELOG に書く事項（区分: 不具合修正）: `grade` の結果と `done_criteria` の YAML を、書き出しの直後に commit hook と同じ prettier の設定で整えるようにしました。値に `"` を含む finding があると、hook の前後で書式が変わり、schedule の review の統合が非対象の変更（`uncommitted=1`）で止まっていました。あわせて、hook が checkpoint のファイルを整えた場合も、task の worktree の index と主の作業ツリーの写しを commit の版へ揃えます（PJR-E338・PJR-G09A）。
- PJR-G09A の個票の対応結果と状態は、本項目の確認の後にオーケストレーターが更新する。

## 4. 進め方

grade の結果と `done_criteria` の YAML を書き出す際、js-yaml のデフォルト出力と Prettier の整形結果の間に差分が生じることで、git hook の実行時に意図しない変更として検知される問題を解決します。具体的には、`src/shared/markdown-format.ts` に `formatWithPrettier` を導入し、書き出しの直後に Prettier API を用いて明示的に整形を行うように変更しました。これに伴い、関連する関数を `async` に変更し、テストコードの更新を行いました。
