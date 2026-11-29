---
specdojo:
  id: prj-0001:pjr-fb3d-legacy-plan-change-report-out-of-scope
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T00:33:38Z"
  derived_from:
    - PJR-0GPZ
---

# PJR-FB3D 旧い置き場の plan・result の変更を、統合で範囲の外として報告して止める

## 1. 概要

統合の commit 範囲から外した旧い置き場の plan・result の変更を、runs/ 配下と同じく範囲の外として報告し、統合を止める

## 2. 入力

- PJR-0GPZ の対応として起票した。原因と観測は PJR-0GPZ の入力にある
- indie の留守の間にオーケストレーターが流す（2026-11-29、自立的に進める指示）。担当 DEV は種類から入れた。期限は未定

## 3. 完了条件

- worktree の統合の commit 範囲の分け方（`src/exec/worktree-ops-commit.ts` の `partitionCommitTargets`）で、commit の対象から外した変更のうち、旧い置き場の plan・result（`isPlanOrResultRecord` に当たるもの）を、`runs/` 配下の実行記録と同じく範囲の外として報告し、統合を止める（`commit-scope: integration blocked`、worktree を残す）。
- 今の run 自身の plan・result の扱い、許された plan の編集（`allowEditedPlan`）、`runs/` 配下の実行記録の扱いは変えない。
- `isCommitTargetPath` が commit の対象から外す変更のうち、ほかに報告されずに捨てられるものがないかを調べる。あれば同じく報告するか、捨ててよい理由を個票の対応結果に書く。
- 単体テストまたは統合テストで、次を確かめている。
  - 旧い置き場の別の項目の plan を変えた run は、統合が止まり、worktree が残り、変更したパスが報告に出る。
  - 今の run の result は従来どおり commit される。
  - `runs/` 配下の別の run の plan の変更は、従来どおり止まる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                   | 担当         | 状態 | メモ |
| --- | ------------------------------------------------------ | ------------ | ---- | ---- |
| 1   | 実装を直す                                             | DEV          | open | -    |
| 2   | テストを書き、型検査・lint・単体テストと親の検証を通す | DEV          | open | -    |
| 3   | 統合の後に JSEY で runner の動きを確かめる             | orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
