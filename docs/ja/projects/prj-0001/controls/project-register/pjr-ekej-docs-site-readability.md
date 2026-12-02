---
specdojo:
  id: prj-0001:pjr-ekej-docs-site-readability
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:32:43Z"
  due_on: "2026-12-10"
---

# PJR-EKEJ 文書サイトを読みやすくする（目次・本文の幅・表・字）

## 1. 概要

VitePress の文書サイトで、右の目次を本文の上のドロップダウンにし、本文の幅を広げ、表のセルが細くなりすぎず横スクロールになるようにし、日本語のフォントと行間を整える

## 2. 入力

- 利用者の要望（2026-12-02）: On this Page はドロップダウンで開く、本文の横幅を広くする、表の幅が非常に狭くなる場合はある程度以上で横スクロールにする、フォントや行間で読みやすくする
- 進め方は 4 つをまとめて 1 件にする案 A（2026-12-02 の利用者の判断）。Web フォントは外から読み込まず、端末のフォントを使う
- v0.12.0 に入れる（2026-12-02 の利用者の判断）

## 3. 完了条件

- 変えるのは `packages/docs-site/.vitepress/theme/custom.css` と `packages/docs-site/.vitepress/config.mts`（必要ならテーマの Vue の部品）だけにする。VitePress の版は変えない。
- 目次: 全ページの既定で右の目次（aside）を出さず、本文の上の「On this page」のドロップダウン（VitePress の local nav）を、画面の幅にかかわらず出す。frontmatter で `aside` を指定したページは、その指定を優先する。左のサイドバーの折りたたみ（SidebarToggle）と、開発中の版の帯（NextChannelBanner）の表示を壊さない。
- 本文の幅: 目次の分の幅を本文に回し、最大の幅を広げる。レイアウト全体の最大の幅（`--vp-layout-max-width`）の計算も合わせて直す。選んだ値と理由を個票の対応結果に書く。
- 表: 見出しのセルは折り返さず、中身のセルには最小の幅を付けて、日本語が 1〜2 文字ごとに折り返すほど細くならないようにする。収まらない表は、今の横スクロールのままにする。値と理由を個票の対応結果に書く。
- 字: 日本語のフォントを端末のフォントで明示する（Web フォントは読み込まない）。本文の行間と字間、表の行間、見出しの約物の詰めを整える。値と理由を個票の対応結果に書く。
- モバイルの幅（960px 未満）で、ドロップダウン・本文・表が崩れないようにする。
- 作業を終える前に `npm --prefix packages/docs-site run typecheck` と `npm run -s lint:md` を通し、親の検証を通す。文書サイトのビルドと表示の確かめは、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
