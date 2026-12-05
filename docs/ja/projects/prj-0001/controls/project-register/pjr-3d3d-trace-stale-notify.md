---
specdojo:
  id: prj-0001:pjr-3d3d-trace-stale-notify
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-05T04:58:12Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: `trace touched`（`--staged`・`--base <rev>`・`--format github`）、`trace stale --report` の朝報告、dashboard の「根拠が変わった文書」の小節、`rtn-trace-stale-report`（`enabled: false`）、単体テスト 11 件、ガ…"
  derived_from:
    - PJR-BEQ7
  depends_on:
    - PJR-QTTK
---

# PJR-3D3D 古くなった文書を commit の hook・CI・dashboard・夜の routine で知らせる（BEQ7 の 2）

## 1. 概要

照らした版の記録と古くなった文書の一覧（BEQ7 の 1）を使い、変更が ready の文書の根拠に触れることを commit の hook と CI で警告し、dashboard と夜の routine に一覧を出す

## 2. 入力

- 利用者の判断（2026-12-05）: BEQ7 を推奨どおり決め、実装を 2 件の todo に分けて v0.13.0 に含める。担当は ARC、期限は 12/17
- BEQ7 の決定: commit の hook と CI は、変更が ready の文書の根拠に触れることを警告する（止めない）。dashboard と夜の routine にも一覧を出す
- この項目は、照らした版の記録と一覧のコマンドを作る todo（BEQ7 の 1）の後に流す

## 3. 完了条件

- commit の hook（lefthook）で、commit に含まれる変更が `status: ready` の文書の根拠（`evidence_refs` のファイルと `symbol`）に触れるとき、どの文書の根拠かを警告として表示する。commit は止めない。hook の入口は依存が無くても動く形（TypeScript 実装ルールの「hook や prepare の入口」）を守る。
- CI（GitHub Actions）で、push や PR の変更範囲について同じ警告を出す。失敗にはしない。workflow の変更は保護された設定のため、変更の全文の案を個票の対応結果に書き、pipeline では報告の `handoff` にも書く。
- dashboard に、古くなった文書の件数と一覧へのリンク（または一覧）を出す。
- 夜の routine（または job）で一覧を作り、朝報告に載せる。routine の定義を足すか、既存の routine に段を足すかを決め、理由を書く。routine の定義は `enabled: false` で足し、有効にするかは人が決める。
- 単体テストで、警告の判定（ready の文書だけ、根拠に触れたときだけ、整形だけの変更は除く）を確かめる。
- 関係するガイド（routine の運用ガイド・dashboard の説明など）に、警告の見方と、確かめた後に記録を更新する手順を書く。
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
