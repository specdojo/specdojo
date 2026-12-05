---
specdojo:
  id: prj-0001:pjr-jssa-task-selection-decisions-impl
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
  registered_at: "2026-12-05T00:37:10Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: test-integration"
  derived_from:
    - PJR-GYAW
---

# PJR-JSSA タスク選択の決定に合わせて fifo の順・戦略の値・ID の比べ方・戦略の検証を直す

## 1. 概要

fifo を Ready になった順にし、schema の未実装の戦略の値を外し、ID の比べ方を文字コードの順にそろえ、exec run --auto の --strategy を検証する（PJR-GYAW の決定 U-02・U-03・U-06・U-07）

## 2. 入力

- 利用者の決定（2026-12-05）: U-02 は案 B。fifo を Ready になった順にする。Ready になった時刻は最後の先行タスクの complete の時刻（先行が無いタスクは track に入った時点、reopen で戻ったタスクは reopen の時刻）とし、同じ時刻なら計画の順（`phase_suffix` → track の中の並び → ID の文字コード順）で並べる
- 利用者の決定（2026-12-05）: U-03 は schema（pm-members.schema.yaml・agent-members.schema.yaml の `scheduler_strategy`）から未実装の dependency-first・manual を外す。U-06 は ID の比べ方を文字コードの順にそろえる。U-07 は戦略の誤り → 派生ビューの異常 → 候補なし → 工程の計算ができない の順で、exec run --auto でも --strategy を検証する
- PJR-GYAW の調べ: src/exec/schedule/ready.ts の orderReadyIds は fifo で ID を localeCompare で並べる（76・86・90 行目付近）。src/exec/schedule/cpm.ts は Array.prototype.sort()（文字コードの順）。src/exec/run/schedule-mode.ts は opts.strategy を検証せず、fifo 以外を critical-first として扱う（162・206〜209 行目付近）。型に `fifo_rank` があるが、どこでも 0 のまま使われていない
- PJR-T2X5 の決定: v1.0 まで破壊的な変更をしない。消す・変えるときは先に非推奨にして少なくとも 1 つの minor の版のあいだ残す

## 3. 完了条件

- `fifo` の並べ方を、入力の決定のとおり Ready になった順にする。Ready になった時刻は、実行イベントから決める。同じ記録からは同じ順になること（決まった順）を保つ。使われていない `fifo_rank` を使う場合は、その意味を型のコメントと文書に書く。
- ID の比べ方を、`ready.ts` と `cpm.ts` を含むタスク選択の処理で、文字コードの順（ロケールに依存しない比べ方）にそろえる。
- `exec run --auto` でも `--strategy` を検証し、`critical-first`・`fifo` 以外は `exec scheduler` と同じ誤りで止める。例外の優先順を、入力の決定の順にそろえる。
- `pm-members.schema.yaml`・`agent-members.schema.yaml` の `scheduler_strategy` から `dependency-first`・`manual` を外す。PJR-T2X5 に照らして、既存の設定がこの値を持つ場合の扱い（検査で警告にするか、誤りにするか）を決め、理由を個票の対応結果に書く。`.specdojo/` の名簿など保護された設定の変更が要る場合は、案を対応結果に書く。
- 単体テストで、Ready になった順（先行の complete の時刻・先行なし・reopen・同じ時刻の計画の順）、ロケールに依存しない比べ方、`exec run --auto` の不正な `--strategy`、schema の値を確かめる。
- コマンドリファレンスなど利用者向けの文書で `fifo` を「ID の順」などと説明している箇所を、新しい意味に直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分（利用者から見て動きが変わる点など）と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
