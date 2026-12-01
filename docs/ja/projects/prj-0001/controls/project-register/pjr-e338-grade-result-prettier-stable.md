---
specdojo:
  id: prj-0001:pjr-e338-grade-result-prettier-stable
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T22:57:44Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T23:43:22Z"
  conclusion: grade の結果と criteria を、js-yaml で書いた直後に prettier の API（formatWithPrettier）で整えるようにし、checkpoint の後に index と root の写しを commit の版へ揃えるようにした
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

| No  | 作業                                                                         | 担当 | 状態 | メモ                                                                                             |
| --- | ---------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | grade の結果と done_criteria の YAML を prettier と同じ引用符で書き出す      | DEV  | done | 1 回目。`dumpPrettierStable` を足した（2 回目で消した）                                          |
| 2   | checkpoint の commit の後に worktree の index と root の写しを揃える         | DEV  | done | 1 回目。`src/exec/worktree-ops-lifecycle.ts` の `alignCheckpointWithCommit`。2 回目も残す        |
| 3   | 回帰のテストを足す                                                           | DEV  | done | 1 回目。統合のテスト 1 件は 2 回目も残す                                                         |
| 4   | prettier の API で整える処理を YAML にも使えるように広げる                   | DEV  | done | 2 回目。`src/shared/markdown-format.ts` の `formatWithPrettier`                                  |
| 5   | grade の結果と criteria を書く直前にその処理で整え、自前の引用符の規則を消す | DEV  | done | 2 回目。`dumpPrettierStable`・`toPrettierQuotedScalar` とそのテストを消した                      |
| 6   | 非同期になった書き出しの呼び出し元とテストを直す                             | DEV  | done | 2 回目。範囲は対応結果の実施内容に書いた                                                         |
| 7   | 回帰のテストを prettier の API の方式に合わせて足し直す                      | DEV  | done | 2 回目。`tests/src/shared/markdown-format.test.ts`・`result.test.ts`・`grade.test.ts`            |
| 8   | 既存の grade の結果と criteria が新しい書き出しで変わらないか確かめる        | DEV  | done | 2 回目。567 件のうち 4 件が変わる。原因は prettier でなく js-yaml の折り返し（確認結果に書いた） |

## 5. 対応結果

### 5.1. 実施内容

2 回目（2026-12-02）は、利用者の決定により、prettier の引用符の規則を自前で真似る方式から prettier の API で整える方式へ替えた。

- `src/shared/markdown-format.ts` に `formatWithPrettier(source, filePath)` を足した。`resolveConfig` で `.prettierrc` を、`getFileInfo` で最寄りの `.prettierignore` を見て、commit hook の prettier と同じ設定で文字列を整えて返す。parser は `filePath` の拡張子で決まるため YAML にも Markdown にも使える。ignore の対象は整えず末尾改行だけを揃える。`formatMarkdownFile` もこの処理を使うように書き換えた（振る舞いは同じ）。
- grade の結果（`renderGradeResult`、`src/grade/result.ts`）と done_criteria（`renderDoneCriteriaDetail`、`src/grade/apply.ts`）は、js-yaml で書いた直後にこの処理で整える。書き込みの前の「中身が同じなら書かない」の比較も整えた後の文字列で行うため、同じ結果の再適用で差分が出ない。stage と checkpoint は書き込みの後なので、その前に整え終わる。
- 自前の引用符の規則（`src/shared/yaml.ts` の `dumpPrettierStable`・`toPrettierQuotedScalar` と付随の関数）と、そのテスト `tests/src/shared/yaml-prettier-stable.test.ts` を消した。
- 非同期へ変えた範囲: `renderGradeResult`・`writeGradeResult`・`renderDoneCriteriaDetail`・`applyGradeSubmission` を `async` にし、呼び出し元の `src/grade/run.ts`（もとから async の関数の中）と `src/grade/command-apply.ts` の `grade apply` と翻訳の適用の 2 つの `action` を `async` にした（CLI は `parseAsync` で起動しているため、そのまま待たれる）。テストは `tests/src/grade/` の 6 ファイルで呼び出しに `await` を足した。src の呼び出し元はこの 2 ファイルだけで、範囲は小さく収まった。
- 1 回目の `alignCheckpointWithCommit`（checkpoint の後に worktree の index と root の写しを commit の版へ揃える）とその統合テストは残した。

### 5.2. 確認結果

- 値に `"` を含む anchor の grade の結果が、prettier で整えても変わらず、単引用符で書かれることを `tests/src/grade/result.test.ts` で確かめた。done_criteria の `reason` について同じことを `tests/src/grade/grade.test.ts` で確かめた。どちらも一時ディレクトリへリポジトリの `.prettierrc.yaml` を写し、hook と同じ設定で整えて比べる。
- `formatWithPrettier` の YAML の整形・`.prettierignore` の扱い・失敗時の対象パスを `tests/src/shared/markdown-format.test.ts` で確かめた。
- `tests/src/grade`・`tests/src/shared/markdown-format.test.ts`・`tests/src/exec/format.test.ts` の 222 件が通ることを手元の vitest で確かめた。型（`tsc`）と変更したファイルの ESLint はエラーなし（`max-lines-per-function` の警告 3 件は既存の大きな関数）。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit` は親の検証で通す。
- prj-0001 の既存の grade の結果と criteria 567 件を新しい書き出しで書き直して比べた。563 件は同じだった。4 件（`bes-task-ready-selected`・`prj-0001.pm-communication-plan`・`prj-0001.prj-issues-and-approach`・`tsd-omlx-opencode` の結果）は長い素の scalar の折り返しの位置が変わるが、整える前の js-yaml の出力とすでに同じであり、prettier（`proseWrap: preserve`）は折り返しを変えない。今の js-yaml とは別の折り返しで以前に書かれた差であり、hook の前後で中身が変わる問題ではない。再 grade で書き直されたときに一度だけ差分になる。
- 2 回目の再開（2026-12-02）: 親の検証 `test-integration` で `tests/src/commands/build.integration.test.ts` の 3 件が `docs/ja/specdojo/references/deliverables-reference.md` の ENOENT で落ちていた。この worktree で同じファイルを単独で流すと 3 件とも通った。落ちたのは PJR-PCBA が足した成果物リファレンスの型の列の生成（`index build` の段）で、本項目が変えたファイルは関わらない。並行して動いていた他の run と重なって一時的に落ちたと判断し、コードは変えずに親の検証を流し直す。grade と整形の単体テスト 222 件も通ることを確かめた。
- schedule の review の段の checkpoint の後に主の作業ツリーへ未 commit の版が残らないことは、1 回目の `alignCheckpointWithCommit` と統合テストで確かめた。2 回目は書き出しが hook と同じ中身になるため、grade の結果はそもそも hook で変わらない。
- 保護された設定・`package.json`・`CHANGELOG.md` は変えていない。依存は足していない（prettier は既存の依存）。

### 5.3. 迷った点と決めたこと

- 整える処理の置き場所は、新しいファイルを作らず `src/shared/markdown-format.ts` を広げた。完了条件の指示どおりで、Markdown と YAML が同じ設定解決と ignore の扱いを使えるため。ファイル名は Markdown のままにした（改名すると `src/exec/format.ts` などの import が広く変わるため、範囲を増やさない）。
- 比べる版は整えた後の文字列にした。書いた後にファイルを整え直す方式だと、「中身が同じなら書かない」の判定が毎回変更ありになり、`grade apply` の `updated` 表示と再適用の冪等性が崩れるため。

### 5.4. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: `grade` の結果と done_criteria の YAML を、書き出しの直後に commit hook と同じ prettier の設定で整えるようにしました。値に `"` を含む finding があると、hook の前後で書式が変わり、schedule の review の統合が非対象の変更（`uncommitted=1`）で止まっていました。あわせて、hook が checkpoint のファイルを整えた場合も、task の worktree の index と主の作業ツリーの写しを commit の版へ揃えます（PJR-E338・PJR-G09A）。

### 5.5. 残課題

- PJR-G09A の課題の個票の対応結果と状態は、本項目の確認の後にオーケストレーターが更新する。
- `tests/src/shared/yaml-prettier-stable.test.ts` の削除は executor が `git rm` で index に載せた（sandbox で unstage できなかった）。runner の commit で削除として入る想定。

## 6. 関連ドキュメント

- [[prj-0001:pjr-g09a-review-grade-result-format-drift]]: 原因と観測の正本（本項目はその対応）。
