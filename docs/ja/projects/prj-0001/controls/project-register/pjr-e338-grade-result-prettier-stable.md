---
specdojo:
  id: prj-0001:pjr-e338-grade-result-prettier-stable
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T22:57:44Z"
  due_on: "2026-12-10"
  block_reason: "parent validation failed: test-integration"
  derived_from:
    - PJR-G09A
  commit_type: fix
  commit_scope: grade
---

# PJR-E338 grade の結果の YAML を prettier と同じ書式で書き、review の統合が止まらないようにする

## 1. 概要

値に二重引用符を含む finding の grade の結果が hook の前後で書式が変わり、review タスクの統合が非対象の変更で止まる不具合を直す（PJR-G09A の対応）

## 2. 入力

- 原因と観測は PJR-G09A の課題内容と入力にある（2026-12-02 の CDFD の track で review のタスク 3 件が止まった）
- 2026-12-02 に利用者が、しばらく指示できない間に実行できる todo を続けて流すことを求めた。オーケストレーターが G09A の対応方針から起票した

## 3. 完了条件

- grade の結果（と done_criteria）の YAML を書く処理を、prettier の書式で整えた後と同じ中身になるように直す（書き出しの設定を合わせる、または書いた後に整える）。どちらにしたかと理由を個票の対応結果に書く。
- schedule の review の段で、checkpoint の後に主の作業ツリーへ grade の結果の未 commit の版が残らないことを確かめる。残る場合は残らないように直す。
- 回帰のテストで、値に `"` を含む finding（anchor など）の grade の結果が、prettier で整えても変わらないことを確かめる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-02）: 1 回目は prettier の引用符の規則を自前で真似る `dumpPrettierStable` を足したが、利用者の決定により、prettier の API で整える方式に替える。`src/shared/markdown-format.ts` の prettier の API（`format`・`resolveConfig`・`getFileInfo` と `.prettierignore` の扱い）を使う処理を YAML にも使えるように広げ、grade の結果と criteria を書いた直後（stage と checkpoint の前）にその処理で整える。自前の引用符の規則（`dumpPrettierStable` と `toPrettierQuotedScalar`）は消す。1 回目の checkpoint の index と root の写しを揃える直し（`alignCheckpointWithCommit`）は残してよい。prettier の API が非同期のため、呼び出し側を非同期に変える範囲が大きくなる場合は、どこまで変えたかと理由を個票の対応結果に書く。依存（`package.json`）は足さない。

## 4. 作業内容

| No  | 作業                                                                       | 担当 | 状態 | メモ                                                                   |
| --- | -------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------- |
| 1   | grade の結果と done_criteria の YAML を prettier と同じ引用符で書き出す    | DEV  | done | `src/shared/yaml.ts` の `dumpPrettierStable`                           |
| 2   | checkpoint の commit の後に worktree の index と root の写しを揃える       | DEV  | done | `src/exec/worktree-ops-lifecycle.ts` の `alignCheckpointWithCommit`    |
| 3   | 回帰のテストを足す                                                         | DEV  | done | 単体 2 ファイル・統合 1 件。統合は修正を外すと `MM` の状態で失敗する   |
| 4   | 既存の grade の結果と done_criteria が新しい書き出しで変わらないか確かめる | DEV  | done | results 435 件・criteria 132 件を書き直して prettier に通し、差分 0 件 |

## 5. 対応結果

### 5.1. 実施内容

- 書き出しの設定を合わせる方を選んだ。prettier の API は非同期で、`writeGradeResult` と `renderDoneCriteriaDetail` は同期の関数として多くの呼び出し元（grade の apply・translate・テスト）から使われており、書いた後に整える方式では呼び出し元を全部非同期へ変える必要があるため。
- `dumpPrettierStable` を足した。js-yaml で二重引用符の書式で書き出した後、prettier の YAML（`singleQuote: false`）と同じ規則で引用符を選び直す。値に `"` を含み、`\"` 以外の escape が無い scalar だけを単引用符へ変え、中の `'` は `''` にする。ブロック scalar（`|-`・`>-`）の本文は書き換えない。規則は prettier 3.10.1 の YAML の printer から確かめた。
- grade の結果（`src/grade/result.ts`）と done_criteria（`src/grade/apply.ts`）の書き出しをこの関数へ替えた。
- schedule の review の段の確認: checkpoint はパスを指定した `git commit -- <paths>` で行う。hook の prettier（`stage_fixed`）が整えた版は commit と作業ツリーに入るが、worktree の index と root の写しには整える前の版が残る。これが G09A の `uncommitted=1` の原因だった。grade の結果は上の修正で hook が変えなくなったが、ほかの checkpoint のファイルを hook が整えた場合にも残らないよう、commit の後に worktree の index を HEAD へ戻し、root の写しを commit の版へ置き換える処理を足した。exec resume の `refreshWorktreeCheckpoint` も同じ commit の処理を通るため、同じく揃う。root の写しを merge まで未 commit で置くのは既存の設計（`releaseRootWorkingCopies` が merge の直前に外す）であり、写しの中身が commit と同じになるため統合は止まらない。

### 5.2. 確認結果

- 値に `"` を含む finding の grade の結果が prettier で整えても変わらないことを、`tests/src/grade/result.test.ts` と `tests/src/shared/yaml-prettier-stable.test.ts` で確かめた。
- hook が checkpoint のファイルを整えた後に、worktree の index・作業ツリー・root の写しが commit と同じになることを、`tests/src/exec/worktree-ops.integration.test.ts` で確かめた。修正を外すと G09A と同じ `MM` の状態で失敗する。
- prj-0001 の既存の grade の結果 435 件（前は 11 件が prettier の前後で変わった）と done_criteria 132 件で、新しい書き出しが prettier の前後で変わらないことを確かめた。
- 保護された設定・`CHANGELOG.md` は変えていない。

### 5.3. 迷った点と決めたこと

- prettier を呼ぶ方式ではなく、書き出しの規則を合わせる方式にした。理由は実施内容のとおり。prettier の YAML の引用符の規則が将来変わった場合は、`tests/src/shared/yaml-prettier-stable.test.ts` の prettier を使う検査で気付ける。
- 完了条件にない checkpoint の index と root の写しを揃える処理も足した。grade の結果以外のファイルでも同じ止まり方が起きうるため、G09A の対応方針の「checkpoint の後に主の作業ツリーに未 commit の版を残さない」を一般の形で満たすことにした。

### 5.4. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: `grade` の結果と done_criteria の YAML を prettier と同じ引用符で書くようにしました。値に `"` を含む finding があると、commit hook の前後で書式が変わり、schedule の review の統合が非対象の変更（`uncommitted=1`）で止まっていました。あわせて、hook が checkpoint のファイルを整えた場合も、task の worktree の index と主の作業ツリーの写しを commit の版へ揃えます（PJR-E338・PJR-G09A）。

### 5.5. 残課題

- PJR-G09A の課題の個票の対応結果と状態は、本項目の確認の後にオーケストレーターが更新する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-g09a-review-grade-result-format-drift]]: 原因と観測の正本（本項目はその対応）。
