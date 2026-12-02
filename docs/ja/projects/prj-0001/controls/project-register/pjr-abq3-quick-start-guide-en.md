---
specdojo:
  id: prj-0001:pjr-abq3-quick-start-guide-en
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:40:47Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T11:54:18Z"
  conclusion: 英語の入門ガイドの全体を今の日本語版に合わせて訳し直し、translated_from を source_hash と date の形にした。章と節の番号・コードブロックの数が日本語版と一致し、stale-translations に出ないことを確かめた
  derived_from:
    - PJR-G434
---

# PJR-ABQ3 英語の入門ガイドを今の日本語版に合わせて翻訳する

## 1. 概要

PJR-G434 で日本語の入門ガイドの第5章を epic から始める手順に書き直し、英語版には古くなった旨の注記だけを入れた。英語版の全体を今の日本語版に合わせて訳し直し、v0.12.0 に入れる

## 2. 入力

- 英語の入門ガイドは翻訳して v0.12.0 に入れる（2026-12-02 の利用者の判断）
- 英語版の `translated_from` は旧形式の commit（482fcc65ea）だけで、`source_hash` と date が無い

## 3. 完了条件

- `docs/en/specdojo/guides/quick-start-guide.md` を、今の日本語版（入門ガイド）の全体に合わせて訳し直す。章と節の構成・番号、コマンド、設定の例、対話の例（`chat` のコードブロック）を日本語版と揃える。第5章の古くなった旨の注記は消す。
- 英語版の frontmatter の `specdojo.translated_from` を、`locale: ja`、日本語版のファイル全体の SHA-256 の `source_hash`、翻訳日の `date`（引用符付き `YYYY-MM-DD`）に直し、旧形式の `commit` は消す。
- 英語の言い回しは、ほかの英語のガイドの用語にそろえる。日本語版に誤りや分かりにくい点を見つけたら、日本語版は変えず、個票の対応結果に書く。
- 訳し終えた後に `specdojo index stale-translations` で、入門ガイドが古い翻訳に出ないことを確かめる。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                               | 担当 | 状態 | メモ                                                                      |
| --- | ------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 英語版の入門ガイドを日本語版の全体に合わせて訳し直す               | DEV  | done | 章・節の構成と番号、コマンド、設定の例、`chat` の対話の例を揃えた         |
| 2   | `translated_from` を `locale`・`source_hash`・`date` の形式に直す  | DEV  | done | 旧形式の `commit` を消した                                                |
| 3   | `specdojo index stale-translations` で入門ガイドが出ないことを確認 | DEV  | done | 入門ガイドは一覧に出ない（fresh）                                         |
| 4   | `npm run -s lint:md` と親の検証を通す                              | DEV  | done | 変更ファイルの markdownlint は 0 件。全体の lint は親の runner が実行する |

## 5. 対応結果

### 5.1. 実施内容

- `docs/en/specdojo/guides/quick-start-guide.md` を、今の日本語版（`docs/ja/specdojo/guides/quick-start-guide.md`）の全体に合わせて訳し直した。
  - 第5章を epic から始める流れ（5.1 epic の起票、5.2 成果物カタログ、5.3 strategy、5.4 `schedule build`、5.5 `exec run --auto --track`）に置き換え、古くなった旨の注記（WARNING）を消した。
  - 英語版に無かった箇所を足した。1.1 の Windows の長いパスの説明、`init` の質問 `Kata language` と `Set up Slidev for kata?`、`--kata-locale`・`--slidev` と Git hook・GitHub Actions の説明、1.2 の Windows ＋ Git Bash の行（組み合わせを 7 つに直した）、1.3「Using Windows and Git Bash」、`update` が確かめるファイルの範囲。
  - 3.4 の `note` の完了時の状態を、日本語版に合わせて `done`（`conclusion` を残す）に直した。
- frontmatter の `specdojo.translated_from` を `locale: ja`、`source_hash: 0edd054eecbeafa018a4f565c4f275dca2c9480f5452705623ae45f2bfd85d88`（日本語版のファイル全体の SHA-256）、`date: "2026-12-02"` に直し、`commit` を消した。`status` は `draft` のままにした。
- 用語は既存の英語版の訳（item、completion criteria、owner role、Ready、Collapsed commands and configuration diffs など）にそろえた。ほかのガイドへのリンクの表示名には、これまでどおり「(Japanese)」を付けた。
- 日本語版は変えていない。

### 5.2. 日本語版で見つけた点（日本語版は変えていない）

- 1.3 では Windows 版の Node.js を「22.13 以上」としているが、第1章の冒頭と 1.1 の前提では「22.17 以上」としている。どちらが正しいか確かめる必要がある。英語版は日本語版のとおり 22.13 と訳した。
- H1 の直後にある英語の行「Quick Start Guide」は、日本語版にだけ要る副題と判断し、英語版には入れなかった（英語版は H1 が同じ文言のため）。

### 5.3. CHANGELOG に書く事項

- 区分: Documentation（Changed）
- 行の文案: `- Retranslated the English Quick Start Guide from the current Japanese guide. Section 5 now starts from an epic (catalog-planning and strategy-planning child todos, schedule build, exec run --auto --track), the Windows and Git Bash setup is added, and translated_from records source_hash and date. (PJR-ABQ3)`

### 5.4. 残課題

- なし。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide|Quick Start ガイド]]（日本語版が正本、英語版が訳）
- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]（`translated_from` の形式）
- 起点: PJR-G434
