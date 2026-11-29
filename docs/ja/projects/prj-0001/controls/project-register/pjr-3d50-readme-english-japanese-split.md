---
specdojo:
  id: prj-0001:pjr-3d50-readme-english-japanese-split
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: PO
  registered_at: "2026-11-29T09:30:27Z"
  due_on: "2026-12-31"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
