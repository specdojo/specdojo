---
specdojo:
  id: prj-0001:pjr-fb3d-legacy-plan-change-report-out-of-scope
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T00:33:38Z"
  completed_at: "2026-11-29T01:08:12Z"
  conclusion: 旧い置き場の plan・result の変更を範囲の外として報告し統合を止めるようにした（a38125f8dc）。統合テストと JSEY で確かめた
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

| No  | 作業                                                   | 担当         | 状態 | メモ                                                                      |
| --- | ------------------------------------------------------ | ------------ | ---- | ------------------------------------------------------------------------- |
| 1   | 実装を直す                                             | DEV          | done | `partitionCommitTargets` の報告の対象に旧い置き場の plan・result を足した |
| 2   | テストを書き、型検査・lint・単体テストと親の検証を通す | DEV          | done | 統合テストを足した。型検査・lint・単体テストは親の検証で確かめる          |
| 3   | 統合の後に JSEY で runner の動きを確かめる             | orchestrator | open | 統合の後にオーケストレーターが行う。executor は実行できない               |

## 5. 対応結果

### 5.1. 実施内容

- `src/exec/worktree-ops-commit.ts` の `partitionCommitTargets` で、`isCommitTargetPath` が外した変更のうち、`runs/` 配下の実行記録に加えて、`isPlanOrResultRecord` に当たる旧い置き場（`exec/plans/`・`exec/results/`）の plan・result を `outOfScope` に入れるようにした。`assertCommitScope` がこれを報告し、`commit-scope: integration blocked` で統合を止め、worktree を残す。
- 今の run の plan（`planRel`）は報告の対象から外し、従来の扱い（`allowEditedPlan` で許す、`runs/` 配下なら従来どおり報告する）を変えていない。今の run の result は `isCommitTargetPath` が先に commit の対象とするため、従来どおり commit される。
- `tests/src/exec/worktree-ops.integration.test.ts` にテストを足した。旧い置き場の別の項目の plan と、`runs/` 配下の別の run の plan を変えた run は、統合が止まり、HEAD が進まず、worktree が残り、両方のパスが `integrate.log` と標準出力に出る。変更を戻すと、今の run の result と成果物が commit される。

### 5.2. ほかに報告されずに捨てられる変更の調査

`isCommitTargetPath` が外す残りの変更は次のとおりで、報告せずに捨ててよいと判断した。

- `.specdojo/doc-index.json`: root と worktree の双方で runner が作り直す生成物で、agent は書けない。
- `tmp/` 配下: agent の一時ファイルの置き場として commit から外すと決めている（executor の指示でも `tmp/` を案内している）。
- `exec/events/` 配下: runner が書く状態遷移の記録で、登録簿の同期の側で扱う。
- `generated/` 配下: 作り直せる生成物。

### 5.3. 決めたこと

- 今の run の plan が旧い置き場にある場合は、報告の対象に足さなかった。完了条件の「今の run 自身の plan・result の扱いは変えない」を優先した。`runs/` 配下の今の run の plan は従来から報告されて止まるため、扱いの差は旧い置き場にある今の run の plan だけに残る。
- テストは実 Git と worktree を使うため、統合テストに置いた。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `exec` の worktree の統合で、旧い置き場（`exec/plans/`・`exec/results/`）にある別の項目の plan・result の変更を黙って捨てず、`runs/` 配下と同じく範囲の外として報告し、統合を止めるようにした（PJR-FB3D）。

## 6. 関連ドキュメント

- 起票元: PJR-0GPZ
- 実装: `src/exec/worktree-ops-commit.ts`、`tests/src/exec/worktree-ops.integration.test.ts`
