---
specdojo:
  id: prj-0001:pjr-14ce-waiting-run-records-push-block
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T21:54:53Z"
  due_on: "2026-12-31"
  block_reason: "parent validation failed: test-integration"
  derived_from:
    - PJR-3PXM
---

# PJR-14CE register の run が waiting の間も、ほかの commit の push が記録の検査で止まらないようにする

## 1. 概要

register の run が止まって waiting になると、runner は plan・result・pipeline-state を統合先へ commit するが、evidence.json は worktree にしか無い。push の前の exec validate --records-only がこれを欠けとみなし、ほかの項目の分も含めて push 全体が止まる

## 2. 入力

- 2026-12-03 に PJR-HFR7 の run が親の検証で止まって waiting の間、develop の先端の records-only の検査が PJR-HFR7 の run の evidence.json の欠けで失敗し、push できなかった。HFR7 の統合の後は通った
- 同じ形は 2026-12-02 の PJR-PZZJ でも起きた（統合の段で止まった run の記録）。--force-restart の場合は PJR-3PXM で直した

## 3. 完了条件

- register の run が waiting の間（親の検証や統合の段で止まった状態）に統合先へ commit された run の記録が、push の前の `exec validate --records-only` で、ほかの commit の push を止めないようにする。直し方（waiting の間は evidence.json も揃えて commit する、止まった run の記録を未完了の印付きで検査から外す、など）は executor が決め、理由を個票の対応結果に書く。
- 再開して統合したときに、run の記録が最終的に揃う（`--records-only` が通る）ことは変えない。統合の後の記録の揃いの検査を弱めない。
- 統合テストで、親の検証で止まった run が waiting の間に統合先の先端で `--records-only` が通ることと、再開して統合した後も通ることを確かめる。
- CI の Check execution record layout と、push の前の hook（`protect-main`）の振る舞いが同じになることを確かめる。`.github/workflows/` や `lefthook.yml` を変える必要がある場合は変えず、案を個票の対応結果に書く。
- exec 運用ガイドの該当の説明を、振る舞いに合わせて直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
