---
specdojo:
  id: prj-0001:pjr-wg00-migrate-run-records-script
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
  registered_at: "2026-12-05T11:00:09Z"
  due_on: "2026-12-17"
  block_reason: "1 tool permission denial(s) in executor output (first: docs/ja/specdojo/guides/exec-config-guide.md:704:- edit の executor が `complete` と報告しても、runner は次のどちらかに当たる場合は成功とせず、同じく e…); executor reported comp…"
  derived_from:
    - PJR-FWBW
---

# PJR-WG00 古い置き場の実行記録を今の置き場へ移す移行のスクリプトを用意する

## 1. 概要

execution/exec/plans・results・evidence に残る古い置き場の実行記録を、今の置き場（execution/runs/）へ git mv する移行のスクリプトを dist/migrations/ に用意し、npm で入れた specdojo から流せるようにする。CLI のコマンドには足さない

## 2. 入力

- 利用者の判断（2026-12-05）: 古い置き場の実行記録は prj-0002 だけでなくほかの project にも残っているため、移す手段を用意する。specdojo のコマンドにせず、別のスクリプトにする。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: prj-0002 には古い置き場の記録が 166 ファイル（plan 36・result 37・evidence 93）残り、prj-0001 は 0。検査（exec validate）は古い置き場を対象から外しているが、exec status・dashboard など普段の読み取りは新しい置き場しか見ないため、古い履歴が出ない
- 経緯: 0.8 系で exec migrate-records を足し（PJR-9BY9）、0.10.0 で移行用のコマンドとして消した（PJR-GV43、CHANGELOG は「代わるコマンドはなく、旧記録は git mv で移す」）。その後 PJR-ZXC8 で実行記録のパスを短くしたため、消した実装は今の置き場の規則と合わない
- 配り方: package.json の files には dist は入るが tools・scripts は入らない。dist/migrations/ に出せば package.json を変えずに配れる

## 3. 完了条件

- 古い置き場（`execution/exec/plans`・`execution/exec/results`・`execution/exec/evidence`）の実行記録を、今の置き場の規則（PJR-ZXC8 の短いパスを含む）で `execution/runs/<出どころ>/<項目>/<run>/` へ `git mv` する移行のスクリプトを `src/migrations/migrate-run-records.ts` に作る。build で `dist/migrations/migrate-run-records.js` に出し、`specdojo` の CLI のコマンドには足さない。0.10.0 で消した `exec migrate-records`（`3feda73539` の 1 つ前の commit の `src/exec/migrate-records.ts` とテスト）の対応の規則を手本にする。
- 置き場の規則は `src/shared/run-records.ts` など本体の実装を import して使い、写さない。
- `--dry-run` で、移す元と先の一覧と、移せない記録（項目や run を決められないもの）を理由つきで出す。`--project <id>` で対象の project を選び、`--help` で使い方を出す。
- 移す前に、行き先が既にある、対象の run の worktree が残っている、Git の index に書けない、のどれかに当たれば何も動かさずに止まる。
- 移した後に、`exec status`・dashboard など普段の読み取りに古い履歴が出て、`exec validate --records-only` が通る。
- 単体テストと、実際の Git を使う統合テスト（prj-0002 の古い記録と同じ形の fixture。plan・result・evidence の組、evidence だけ、result だけ、の場合を含む）で確かめる。
- npm で入れた specdojo から `node node_modules/specdojo/dist/migrations/migrate-run-records.js --dry-run` で流せることを、`npm pack` の tarball を空のリポジトリに入れて確かめる手順を書く（オーケストレーターが確かめる）。
- 使い方は移行の手順のガイド（関係するガイドを探し、無ければ置き場を決めて理由を書く）に書く。CHANGELOG の 0.10.0 の「代わるコマンドはなく、旧記録は `git mv` で移す」に対する案内も、対応結果の「CHANGELOG に書く事項」に書く。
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
