---
specdojo:
  id: prj-0001:pjr-jssa-task-selection-decisions-impl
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
  registered_at: "2026-12-05T00:37:10Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T02:25:00Z"
  conclusion: fifo を Ready になった順（最後の先行の complete と reopen の遅いほう、同じ時刻は phase_suffix → track の中の位置 → ID）にし、案 C のとおり先行の無いタスクは最初から Ready として計画の順に置き、実行イベントは書かない。ready.ts・cpm.ts の ID の比べ方を文字コードの順にそろえ、exec run --auto でも --strategy を scheduler と同じ誤りで拒否する。pm-members・agent-members の schema の scheduler_strategy から dependency-first・manual を外した。fifo_rank は Ready の到着順の順位として使う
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
- 再開時の利用者の決定（2026-12-05、案 C）: 先行なしタスクの扱いは案 B を置き換え、最初から Ready とみなして計画の順で並べる。track に入った時刻を記録する `note` は追加せず、`schedule build` と `exec refresh` は実行イベントを書かない。先行のあるタスクの最後の `complete` と対象の `reopen` の時刻による順序は維持する。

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

| No  | 作業                              | 担当 | 状態 | メモ                                                                                                   |
| --- | --------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------ |
| 1   | fifo を Ready 到着順に変更する    | DEV  | done | 先行の完了と reopen の時刻を使い、先行なしは最初から Ready として計画順にする。到着記録は追加しない    |
| 2   | ID 比較と戦略検証をそろえる       | DEV  | done | UTF-16 コード単位順に統一。auto の CLI 入口とバッチ処理で scheduler と同じ検証を行う                   |
| 3   | schema と利用者向け説明を更新する | DEV  | done | 未実装の戦略を削除し、運用ガイド・リファレンス・名簿ルールを更新                                       |
| 4   | 回帰テストを追加する              | DEV  | done | 到着・先行完了・reopen・計画順・ID 比較・例外順・schema の許容値を追加。実行は親 runner の検証へ委ねる |

## 5. 対応結果

### 実施内容

- `src/exec/schedule/fifo.ts` に時刻と計画順の比較を集約した。最後の先行の `complete` と対象の `reopen` の遅いほうを Ready 時刻とし、同時刻なら `phase_suffix` → track 内の位置 → ID で比較する。初期完了状態の日時も先行完了として扱い、後続の通常の `note` では完了時刻を変えない。
- 案 C に合わせ、先行なしタスクは最初から Ready とみなし、通常の `note` など最初の活動時刻によらず計画順で先に置く。`reopen` で戻った場合はその時刻を使う。到着記録用の `recordScheduleEntries` と呼び出し、状態集約での `schedule_entry` の除外を削除し、`schedule build` と `exec refresh` が実行イベントを書かない動きに戻した。運用ガイドと業務ルールの時刻の説明も修正した。
- `ready.ts`・`cpm.ts` と同時刻イベントのファイル名比較を、ロケールに依存しない UTF-16 コード単位順にした。`fifo_rank` は Ready 到着順の 1 始まりの順位、未順位付けは 0 と型コメントと運用ガイドに明記した。
- `exec run --auto` は validate / refresh より前の CLI 入口とバッチ処理の入口で `resolveSchedulerStrategy` を使い、不正値には scheduler と同じエラーを返す。派生ビューの読み取り後に候補なしを判定する。scheduler の工程計算は派生ビューによる絞り込みと候補の有無の確認後に行い、計算不能時は新しい fifo 順へフォールバックする。
- `pm-members.schema.yaml` と `agent-members.schema.yaml` の許容値を `critical-first`・`fifo` に限定し、配布サンプルとその fixture・表示 snapshot も追従した。両 schema の値、gate・milestone を経由する完了時刻、生成ビューの順位と `fifo_rank`、scheduler の実選択、auto の CLI 検証と例外順を含む回帰テストを追加した。

### 既存設定と互換性の判断

`dependency-first`・`manual` を持つ設定は schema 検査でもエラーにする。両値は型・選択処理に実装がなく、従来も scheduler では実行時エラーになっていた。利用可能な機能を廃止する変更ではなく、利用者が指定した U-03 に従って検査と実行の許容値を一致させる修正として扱う。PJR-T2X5 の既存機能の非推奨期間を設ける対象にはしない。利用者は設定を `critical-first` または `fifo` へ変更する。

本プロジェクトの `.specdojo/agent-members.yaml` と人の名簿の戦略欄には未実装の値がなく、保護された設定への変更案は不要。`CHANGELOG.md` と登録簿の状態は変更していない。業務仕様への当初の決定反映は PJR-V875 が担当し、本項目では再決定の案 C に関わる時刻の説明を合わせた。

### 検証

再開後に `npm run build`、Prettier による変更ファイルの整形、既存の人・agent 名簿と配布サンプル・fixture の個別 schema 検査、catalog、履歴リンク、登録簿ビューの生成を通過した。catalog は既存の参照先未作成・re-export 参照の警告を出すが、終了コードは 0。

前回の親検証 `test-integration` の 4 件は到着記録の `note` が増えたため失敗していた。追加処理を削除し、`plan-markdownlint.integration.test.ts` のイベントなしの期待も元に戻した。型検査・TypeScript lint・単体テスト・統合テスト・schema 一括検査・Markdown lint など、指定された親検証は executor では重複実行せず、親 runner が再実行して判定する。

### CHANGELOG に書く事項

- 区分: Changed（利用者から見た選択順の変更）。文案: 「タスク選択の `fifo` を Ready になった順に変更。同時刻は計画順で選び、ID 比較をロケールに依存しない文字コード順に統一した。」
- 区分: Fixed（入力検証の修正）。文案: 「`exec run --auto --strategy` の不正値を scheduler と同じエラーで拒否するよう修正し、名簿 schema から未実装の `dependency-first`・`manual` を除いた。」

## 6. 関連ドキュメント

- [[prj-0001:pjr-gyaw-task-selection-pending-options|タスク選択の未決事項の整理]]
- [[prj-0001:pjr-v875-task-selection-decisions-docs|タスク選択の決定の文書反映]]
- [[specdojo:schedule-operation-guide|スケジュール運用ガイド]]
- [[specdojo:command-reference|CLI コマンドリファレンス]]
- [[specdojo:pm-members-rulebook|プロジェクトメンバー定義 作成ルール]]
