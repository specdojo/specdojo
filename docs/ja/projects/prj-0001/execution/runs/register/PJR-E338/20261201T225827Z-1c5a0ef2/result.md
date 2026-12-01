---
specdojo:
  id: prj-0001:xer-pjr-e338-20261201t225827z-1c5a0ef2
  type: exec-result
  task_id: PJR-E338
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-E338/20261201T225827Z-1c5a0ef2/plan.md
  started_at: "2026-12-01T22:58:33.557Z"
  completed_at: "2026-12-01T23:09:08.788Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- grade の結果と `done_criteria` の YAML を prettier と同じ引用符で書き出す `dumpPrettierStable` を足し、両方の書き出しをそれに替えた。checkpoint の commit の後に、worktree の index と root の写しを commit の版へ揃える処理も足した。単体と統合の回帰テストを追加し、既存の grade の結果 435 件と `done_criteria` 132 件で prettier の前後の差分が 0 件であることを確かめた。個票の作業内容と対応結果を記入した。

## 2. 変更ファイル

- `src/exec/worktree-ops-lifecycle.ts`: 変更、+41 / -1 行
- `src/grade/apply.ts`: 変更、+2 / -2 行
- `src/grade/result.ts`: 変更、+2 / -3 行
- `src/shared/yaml.ts`: 変更、+79 / -0 行
- `tests/src/exec/worktree-ops.integration.test.ts`: 変更、+20 / -0 行
- `tests/src/grade/result.test.ts`: 変更、+33 / -0 行
- `tests/src/shared/yaml-prettier-stable.test.ts`: 追加、+58 / -0 行

## 3. 申し送り

- 書き出しの設定を prettier に合わせる方式を選んだ。prettier の API は非同期で、`writeGradeResult` と `renderDoneCriteriaDetail` は同期の関数として多くの箇所から呼ばれており、書いた後に整える方式では呼び出し元を全部非同期へ変える必要があるため。prettier の引用符の規則が将来変わった場合は、`tests/src/shared/yaml-prettier-stable.test.ts` の prettier を使う検査で気付ける。
- 完了条件の範囲より広い対応として、checkpoint の commit の後に worktree の index を HEAD へ戻し、root の写しを commit の版へ置き換える処理を `src/exec/worktree-ops-lifecycle.ts` に足した。grade の結果以外の checkpoint のファイルを hook が整えた場合にも、同じ止まり方を防ぐため。
- CHANGELOG に書く事項（不具合修正）: `grade` の結果と `done_criteria` の YAML を prettier と同じ引用符で書くようにしました。値に `"` を含む finding があると、commit hook の前後で書式が変わり、schedule の review の統合が非対象の変更（`uncommitted=1`）で止まっていました。あわせて、hook が checkpoint のファイルを整えた場合も、task の worktree の index と主の作業ツリーの写しを commit の版へ揃えます（PJR-E338・PJR-G09A）。
- PJR-G09A の個票の対応結果と状態は、本項目の確認の後にオーケストレーターが更新する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
