---
specdojo:
  id: prj-0001:pjr-fqsz-guides-fix-kata-locale-layout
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
  registered_at: "2026-11-29T05:14:34Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:11:20Z"
  conclusion: kata-guide と practice-system-composition-guide の kata の言語の設定と旧い置き場の記述を直した
  derived_from:
    - PJR-ECY2
---

# PJR-FQSZ kata の言語の設定と旧い置き場の記述を、kata-guide と型の構成ガイドで直す

## 1. 概要

kata-guide・practice-system-composition-guide に kata_locale と kata の置き場所の今の扱いを反映する

## 2. 入力

- indie の承認（2026-11-29）: PJR-ECY2 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-ECY2 の対応結果の KG-1・KG-2・PC-1・PC-2（X-3）を、`kata-guide`・`practice-system-composition-guide` で直す。
- `kata_locale` の記述は、PJR-3R7V で実装した今の動き（設定リファレンス・コマンドリファレンス）に合わせる。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                               | 担当 | 状態 | メモ                                                  |
| --- | ------------------------------------------------------------------ | ---- | ---- | ----------------------------------------------------- |
| 1   | `kata_locale` と旧配置の今の挙動を実装・設定リファレンスで確かめる | BA   | done | `src/kata/authoring.ts`・`src/kata/command.ts` を確認 |
| 2   | `kata-guide` と `practice-system-composition-guide` を直す         | BA   | done | KG-1・KG-2・PC-1・PC-2。リンクは wikilink             |
| 3   | CHANGELOG に書く事項と食い違いを対応結果に記録する                 | BA   | done | 設定・コマンドリファレンスは対象外のため残課題へ      |

## 5. 対応結果

- 確認: `src/kata/authoring.ts`（`resolveAuthoredKata` が旧 `docs/ja/kata/` を読み警告）と `src/kata/command.ts`（`kata list` が旧配置も列挙）で、旧配置は 0.10.0 でも読まれている。KG-2 の「未確認」は、読まれている、と確定した。
- KG-1・PC-1: 両ガイドに `kata_locale` の 1 文（選んだ言語の `docs/<locale>/specdojo/` を先に探し、無ければ `ja`）を足し、[[specdojo:specdojo-config-reference|設定リファレンス]] へ誘導した。
- KG-2・PC-2: 「0.4.4 のあいだ／では」の版の限定を外し、旧配置を移行互換として今も読む、と直した。廃止の時期は実装・CHANGELOG のどちらにも無いため書いていない。
- 食い違い（直していない）: X-3 は「1 文書に正本を置いて他は参照にする」だが、設定リファレンス（75 行付近）とコマンドリファレンス（286 行付近）にも同じ「0.4.4 のあいだ」の文言が残る。完了条件で対象外のため触れていない。

### 5.1. CHANGELOG に書く事項

なし（利用者向けの挙動は変えず、文書の記述を実装に合わせただけ）。

### 5.2. 残課題

- 設定リファレンス・コマンドリファレンスの「0.4.4 のあいだ」を同じ趣旨で直す別の todo が要る。
- 旧配置の読み取りをいつ廃止するかは未定。

## 6. 関連ドキュメント

- [[specdojo:kata-guide|Kata Guide]]
- [[specdojo:specdojo-config-reference|設定リファレンス]]
