---
specdojo:
  id: prj-0001:pjr-3d50-readme-english-japanese-split
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: PO
  registered_at: "2026-11-29T09:30:27Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:21:30Z"
  conclusion: README を英語の README.md と日本語の README.ja.md に分け、頭に言語のリンクを置いた
  derived_from:
    - PJR-82H2
---

# PJR-3D50 README を英語の README.md と日本語の README.ja.md に分ける

## 1. 概要

GitHub と npmjs.com は README を言語で切り替えられないため、README.md を英語、README.ja.md を日本語にし、頭に言語のリンクを置く。package.json の description の英語の案も出す

## 2. 入力

- indie の指摘（2026-11-29）: README の頭に英語が入っている。GitHub は言語の切り替えができるのではないか
- オーケストレーターの確認: GitHub・npmjs.com とも README を言語で切り替える仕組みはなく、npmjs.com は README.md だけを表示する
- indie の選択（2026-11-29）: 一般的な形の案 D（README.md を英語、README.ja.md を日本語、頭に言語のリンク）で進める。担当 PO・期限 2026-12-31 は indie の指定

## 3. 完了条件

- `README.md` を英語だけの README にする。内容は今の日本語の本文と同じ範囲とし、今の英語の概要の節を取り込む。用語は英語版の文書サイト（Quick Start guide・Civic Tech Starter Guide など）の訳語に合わせる。
- 今の日本語の本文を `README.ja.md` へ移す。日本語の内容は変えない。
- `README.md` と `README.ja.md` の頭に、言語を切り替えるリンクの行（「English \| 日本語」の形）を置く。リンクは npmjs.com の頁でも動くよう、`https://github.com/specdojo/specdojo/blob/main/` から始まる絶対 URL にする。
- `README.ja.md` が npm のパッケージに含まれるかを `npm pack --dry-run` で確かめ、結果を個票の対応結果に書く。
- `README.md` の節や文言を参照している文書・テスト・スクリプトがあれば洗い出し、直したものと直さなかったものを個票の対応結果に書く。
- `package.json` の `description` の英語の案を、PJR-3FPD の案と照らして個票の対応結果と報告の `handoff` に書く。`package.json` は保護された設定のため executor は変えない。反映は indie の承認のもとオーケストレーターが行う。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                      | 担当  | 状態 | メモ                                                     |
| --- | --------------------------------------------------------- | ----- | ---- | -------------------------------------------------------- |
| 1   | `README.md` を英語化し、`README.ja.md` へ日本語本文を移す | PO    | done | 言語リンクの行を両ファイルの頭に置いた                   |
| 2   | `npm pack --dry-run` で `README.ja.md` の同梱を確かめる   | PO    | done | 同梱されない。`package.json` の変更案を対応結果に記載    |
| 3   | 参照箇所の洗い出し                                        | PO    | done | 直す必要のある参照はなかった                             |
| 4   | `description` の案を書く                                  | PO    | done | 案を対応結果に記載                                       |
| 5   | `package.json` の `files` と `description` の反映         | indie | open | 保護された設定のため executor は変えない。人の承認が必要 |

## 5. 対応結果

### 5.1. 実施内容

- `README.md` を英語だけにした。今の日本語本文と同じ範囲を訳し、英語の概要の節は冒頭の説明へ取り込んだ。用語は英語版文書サイトの訳語に合わせた。
- 日本語の本文を `README.ja.md` へ移した。英語の概要の節だけを除き、ほかは変えていない。
- 両ファイルの頭に「English | 日本語」の行を置いた。リンクは `https://github.com/specdojo/specdojo/blob/main/` から始まる絶対 URL にした。
- 英語版がない文書サイトのページへのリンクは日本語のページを指し、リンクの後ろに `(Japanese)` と付けた。

### 5.2. npm パッケージへの同梱

`npm pack --dry-run` の結果、`README.md` は含まれるが `README.ja.md` は含まれない。`package.json` の `files` に `README.md` だけが載っているためである。`package.json` は保護された設定のため変えていない。npmjs.com は `README.md` だけを表示するので、日本語版の同梱が不要なら変更は要らない。同梱する場合は、indie の承認のもとで `files` へ `"README.ja.md"` を足す。

### 5.3. 参照箇所の洗い出し

- 直さなかったもの: `tests/` 配下の `README.md` は、テスト用の仮のリポジトリが作るファイルで、このリポジトリの README とは無関係。
- 直さなかったもの: `exec-config-guide.md` の `templates/<provider>/README.md` と `docs-editing-guide.md` の `packages/docs-site/README.md` は、別の README を指す。
- README の節や文言を参照する文書・テスト・スクリプトは見つからなかった。直したものはない。

### 5.4. package.json の description の案

PJR-3FPD の案をそのまま使うのが妥当と判断した。`package.json` は変えていない。

```text
A dojo for Continuous Specification Engineering (CSpE), the discipline of keeping specifications and designs current: record decisions with a register, author specs with kata, verify them through grading, and keep sharpening them with AI.
```

### 5.5. CHANGELOG に書く事項

`CHANGELOG.md` は変えていない。区分は Changed、文案は「README を英語の `README.md` と日本語の `README.ja.md` に分け、頭に言語を切り替えるリンクを置いた」。

### 5.6. 判断した点

- 英語の概要の節は独立した節として残さず、冒頭の説明に溶かした。`README.md` が英語だけになり、節名が不要になるため。
- `README.md` の相対リンク（`CHANGELOG.md`、`docs/ja/...`）は、元の README と同じ形のまま残した。

## 6. 関連ドキュメント

- PJR-3FPD の個票 `prj-0001:pjr-3fpd-readme-cspe-positioning`
