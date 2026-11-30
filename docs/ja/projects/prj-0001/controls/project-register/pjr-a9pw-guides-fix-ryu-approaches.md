---
specdojo:
  id: prj-0001:pjr-a9pw-guides-fix-ryu-approaches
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
  registered_at: "2026-11-29T05:13:14Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:13:48Z"
  conclusion: ryu-guide の approach の一覧を今の実装の値と照らして補った
  derived_from:
    - PJR-ECY2
---

# PJR-A9PW ryu-guide の approach の一覧を補う

## 1. 概要

ryu-guide に説明のない approach（catalog-planning・strategy-planning など）を補う

## 2. 入力

- indie の承認（2026-11-29）: PJR-ECY2 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-ECY2 の対応結果の RG-1・RG-2 を、`ryu-guide` で直す。approach の一覧は今の実装の値と照らす。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                              | 担当 | 状態 | メモ                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1   | RG-1・RG-2 の根拠を `register add --help`・コマンドリファレンス・exec-templates で確かめ直す      | BA   | done | `catalog-planning`・`strategy-planning` は `--approach` の値で、テンプレートも実在する。`condense` の 2 テンプレートも実在する |
| 2   | `ryu-guide` に「計画の作成」の小節を足し、目的の分岐図・導入文に載せ、`condense` の表記をそろえる | BA   | done | 1.2.6 を新設。1.2.1〜1.2.5 の番号は変えていない                                                                                |
| 3   | 整形と lint を確認する                                                                            | BA   | done | prettier と markdownlint は問題なし。親の検証は runner が実行する                                                              |

## 5. 対応結果

### 5.1. 実施内容

- RG-1: `docs/ja/specdojo/guides/ryu-guide.md` の `approach` 一覧に「1.2.6. 計画の作成」を足した。`catalog-planning`（`catalog_path` が必要）と `strategy-planning`（`catalog_path` と `schedule_path` が必要）を表にし、詳細は [[specdojo:command-reference]]・[[specdojo:exec-operation-guide]]・[[specdojo:schedule-design-guide]] への参照に置いた。導入文の「5種」は「6種」にし、1.1 の分岐図と本文にも載せた。
- RG-2: `condense` の対応テンプレートを、ほかの行と同じ `[edit](...)` / `[result](...)` の形式にした。

### 5.2. 判断した点

- 対応テンプレートの 3 ファイル（`xep-catalog-planning-template.md`・`xep-strategy-planning-template.md`・`xep-condense-template.md`、`xer-condense-template.md`）は frontmatter の `id` を持たず、doc-index にもない。そのため wikilink にできず、同じ表のほかの行と同じ相対リンクにした。wikilink を使ったのは `id` のある 3 文書だけである。
- 新しい小節は、既存の番号を動かさないよう末尾の 1.2.6 に置いた。
- 洗い出しの判定と今の実装が食い違う点はなかった。

### 5.3. CHANGELOG に書く事項

なし（ガイドの説明の補足だけで、挙動は変わらない）。

### 5.4. 残課題

- なし。英語版（`docs/en/`）は変えていない。

## 6. 関連ドキュメント

- 変更対象: [[specdojo:ryu-guide]]
- 根拠: [[specdojo:command-reference]]
- 根拠: [[specdojo:exec-operation-guide]]
- 根拠: [[specdojo:schedule-design-guide]]
- 元の洗い出し: [[prj-0001:pjr-ecy2-guides-audit-intro]]
