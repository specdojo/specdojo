---
specdojo:
  id: prj-0001:pjr-5t8b-guides-fix-project-move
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
  registered_at: "2026-11-29T05:20:07Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:12:35Z"
  conclusion: project-move-guide を project move --check と登録簿の同期の運用に合わせた
  derived_from:
    - PJR-X250
---

# PJR-5T8B project-move-guide を project move --check と登録簿の同期の運用に合わせる

## 1. 概要

project-move-guide を project move --check と register_sync の運用に合わせる

## 2. 入力

- indie の承認（2026-11-29）: PJR-X250 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-X250 の対応結果の T2（P1・P3・P4・P5）を、`project-move-guide` で直す。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                        | 担当 | 状態 | メモ                                                      |
| --- | --------------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------- |
| 1   | P1・P3・P4・P5 の根拠を `--help` 相当のリファレンス・設定・実装で確かめ直す | BA   | done | `command-reference`・`package.json`・`src/project` を確認 |
| 2   | `project-move-guide` を直す                                                 | BA   | done | wikilink で参照                                           |
| 3   | lint と親の検証                                                             | BA   | done | `lint:md` と `validate:history-links` は親 runner が実行  |

## 5. 対応結果

### 5.1. 実施内容

対象は `project-move-guide` だけです。

- P1: 4.2 の `[!IMPORTANT]`（PJR-9XEG は準備中）を、`project move prj-0002 --check` を使う案内に差し替えた。手順 1 の前提にも `--check` の実行（`needs-cleanup` が無いこと）を足した。根拠は `command-reference` の `project move` の節と `src/project/command.ts`（`--check` 必須、移す操作は未自動化）。
- P3: Node.js の `>=22.13` を、`engines` が示す版以上と書き換え、3.3 の確かめ方に `npx specdojo doctor` を足した。`package.json` の `engines` は `>=22.17`。版の数値を書かないので、今後ずれない。
- P4: 手順 1 の前提と 2.1.1「専用ブランチの取り込み」に、`register branch-merge` で専用ブランチを取り込んでから切り出すことを足した。手順 3 に、移行先で `register branch-push`（`--dry-run` を先に）で専用ブランチを用意することを足した。手順 4 の前提に、`sync` で起票する相手は v0.10.0 以上が要ることを足した。
- P5: 例の版 `0.7.0` を `<版>` に置き換えた。
- 変えた箇所の文書への参照は wikilink で書いた。「実践の型」などの言い方、英語版、`CHANGELOG.md` は変えていない。

### 5.2. 洗い出しと今の実装の食い違い

- P4 の「実機で確かめてから書く」は、executor の sandbox で別リポジトリへの移行を実機で流せないため、実機では確かめていない。`register-operation-guide`・`command-reference`・`specdojo-config-reference` の `branch-merge`・`branch-push` の記述と、`src/project/move-check.ts` が `sync` を点検しない（`sync` の語が無い）ことだけを根拠にした。移行先の専用ブランチの作成手順は、人による実機の確認が要る。
- `project move --check` の点検に専用ブランチは含まれない。そのためガイドでは手で確かめる手順にした。点検の拡張は別の todo の候補。
- 洗い出しの P2（`register build` など）は T1 の範囲で、この todo では直していない。ただしガイドの現行本文は `build --only` を使っており、直す箇所は残っていなかった。

### 5.3. CHANGELOG に書く事項

- 区分: Documentation
- 文案: `project-move-guide` を `project move --check` と専用ブランチ（`sync`）の運用に合わせた。

### 5.4. 残課題

- 移行先での専用ブランチ作成手順（`register branch-push`）の実機確認。
- `project move --check` に専用ブランチの点検を足すかどうかの判断。

## 6. 関連ドキュメント

- [[specdojo:project-move-guide]]
- [[specdojo:command-reference]]
- [[specdojo:register-operation-guide]]
- [[specdojo:specdojo-config-reference]]
