---
specdojo:
  id: prj-0001:pjr-b3bv-routine-run-schema-mismatch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T00:21:49Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-1EZX
---

# PJR-B3BV routine の実行履歴の記録が routine-run.schema.yaml に合わない（skip_reason・retry_pending）

## 1. 課題内容

実装は routine の実行履歴（routine-runs.jsonl）に skip_reason と retry_pending を書くが、routine-run.schema.yaml はこの 2 項目を持たず additionalProperties が false のため、記録を schema で検証すると落ちる

## 2. 入力

- 利用者の判断（2026-12-05）: routine の実行履歴の食い違いを issue として起票して流す。担当は DEV、期限は 12/17
- PJR-1EZX で業務データ辞書 bdd-routine-definition を作ったときに、実装と schema の食い違いとして `_UNDECIDED_` に残した
- オーケストレーターの確認（2026-12-05）: src/routine/definition.ts の実行履歴の型は reason・`skip_reason`・`retry_pending`（任意）を持つ。docs/specdojo/schemas/v1/routine-run.schema.yaml は additionalProperties: false で、`skip_reason`・`retry_pending` を持たない。手元の routine-runs.jsonl には `skip_reason` か `retry_pending` を持つ行が 7 行あった。src・tools・tests から routine-run.schema.yaml で記録を検証している箇所は見つからなかった

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

schema を実装に合わせて直し、型と schema を照らすテストで再発を防ぐ。

完了条件:

- 実装が routine の実行履歴に書く項目（`src/routine/definition.ts` の型と、書き込む処理）と、`routine-run.schema.yaml` の項目を突き合わせ、食い違いを個票の対応結果に表で書く。`reason` も含め、schema に無い項目・型・値の範囲（`skip_reason` の値など）を漏れなく挙げる。
- schema を実装に合わせて直す（`skip_reason`・`retry_pending` などを足し、値の範囲を実装の型に合わせる）。実装の側を変える必要があると判断した場合は、理由を書いて、記録の形の互換（PJR-T2X5）を壊さない形にする。
- 単体テストで、実装が書く実行履歴の行（skip・busy の流し直しを含む）が、直した schema の検証に通ることを確かめる。今後また食い違わないよう、型と schema を照らすテストにする。
- `bdd-routine-definition` の `_UNDECIDED_`（実行履歴の skip_reason・retry_pending）を、直した結果に合わせて解き、印を外す。辞書の `status` は変えない。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
