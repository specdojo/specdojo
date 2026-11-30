---
specdojo:
  id: prj-0001:pjr-sfz7-guides-fix-command-entries
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-29T05:18:42Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:14:24Z"
  conclusion: docs-editing-guide・register-operation-guide・project-move-guide のコマンドの書き方を今の入口にそろえた
  derived_from:
    - PJR-X250
---

# PJR-SFZ7 ガイドのコマンドの書き方を、今の入口にそろえる（docs-editing・register-operation・project-move）

## 1. 概要

docs-editing・register-operation・project-move の各ガイドで、内部互換の入口や古い書き方のコマンドを今の入口にそろえる

## 2. 入力

- indie の承認（2026-11-29）: PJR-X250 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-X250 の対応結果の T1（E1・G1・G2・P2）を、`docs-editing-guide`・`register-operation-guide`・`project-move-guide` で直す。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                            | 担当 | 状態 | メモ           |
| --- | ------------------------------------------------------------------------------- | ---- | ---- | -------------- |
| 1   | 今の `build --help` で `--only register`・`dashboard`・`index` の存在を確認する | BA   | done | 確認済み       |
| 2   | 3 ガイドのコマンドを `build --only <区分>` に直す                               | BA   | done | 下記の対応結果 |

## 5. 対応結果

### 5.1. 実施内容

`npx specdojo build --help` で `--only` の選択肢に `register`・`dashboard`・`index` があることを確かめた。そのうえで E1・G1・G2・P2 を直した。

- `docs-editing-guide`: E1。`npx tsx src/specdojo.ts index build` を `npx specdojo build --only index` に変更。
- `register-operation-guide`: G1・G2。`npx tsx src/specdojo.ts register build --project` を `npx specdojo build --only register --project` に、コマンド例と本文の `register build`・`dashboard build`・`index build` を `build --only register`・`build --only dashboard`・`build --only index` に変更。
- `project-move-guide`: P2。`register build`・`dashboard build` を `build --only register --project prj-0002`・`build --only dashboard --project prj-0002` に変更。

### 5.2. 判断

- G2 は、注記で残す案ではなく全面置換を選んだ。内部互換の入口を残すと利用者が誤用するため。「登録簿の再生成」という言い換えは行わず、コマンド名だけ置き換えた。
- 洗い出しと今の実装の食い違いは見つからなかった。リンクの追加はなく、wikilink の書き換えは発生していない。「実践の型」などの言い方、英語版、ほかの文書は変えていない。

### 5.3. CHANGELOG に書く事項

なし（ガイドの書き方の修正のみで、挙動の変更はない）。

### 5.4. 残課題

なし。

## 6. 関連ドキュメント

- `prj-0001:pjr-x250-guides-audit-docs`
