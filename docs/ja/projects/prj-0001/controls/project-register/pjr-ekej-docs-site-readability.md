---
specdojo:
  id: prj-0001:pjr-ekej-docs-site-readability
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:32:43Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T14:51:21Z"
  conclusion: 右の目次を本文の上のドロップダウンにし、本文の幅を広げ、表のセルが細くなりすぎず横スクロールになるようにし、日本語のフォントと行間を整えた。docs:dev の画面の写しと docs-site の型検査で確かめた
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

| No  | 作業                                                                                         | 担当               | 状態 | メモ                                                                                                                                                                  |
| --- | -------------------------------------------------------------------------------------------- | ------------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 目次をドロップダウンにする（`config.mts` の `aside: false`、`custom.css` の local nav 表示） | DEV                | done | VitePress 1.6.4 の既定の部品のまま CSS で上書きした                                                                                                                   |
| 2   | 本文の幅と `--vp-layout-max-width` を直す                                                    | DEV                | done | 値と理由は対応結果に書いた                                                                                                                                            |
| 3   | 表の見出しのセルを折り返さず、中身のセルに最小の幅を付ける                                   | DEV                | done | 値と理由は対応結果に書いた                                                                                                                                            |
| 4   | 日本語のフォント・行間・字間・見出しの約物の詰めを整える                                     | DEV                | done | 値と理由は対応結果に書いた                                                                                                                                            |
| 5   | `npm --prefix packages/docs-site run typecheck` を通す                                       | DEV                | done | オーケストレーターが統合の後に流して通った（2026-12-02）                                                                                                              |
| 6   | 文書サイトの表示の確かめ                                                                     | オーケストレーター | done | docs:dev で幅 1440px と 390px の画面の写しを撮り、目次のドロップダウン・本文の幅 約 1026px・フォント・行間・表の横スクロールを確かめた。利用者も site/next で確かめた |

## 5. 対応結果

### 5.1. 実施内容

変えたのは `packages/docs-site/.vitepress/config.mts` と `packages/docs-site/.vitepress/theme/custom.css` だけで、VitePress の版（1.6.4）と Vue の部品は変えていない。

- 目次: `themeConfig.aside: false` で右の目次を既定で出さない。frontmatter の `aside` は VitePress の判定（`frontmatter.aside` が指定されていればそれを使う）で優先される。VitePress は 1280px 以上で local nav を隠すため、`html .Layout > .VPLocalNav` を 1280px 以上でも表示する。見出しが無いページは既定どおり 960px 以上で隠したままにする。frontmatter で目次を出したページ（`.VPDoc.has-aside` を含むページ）は、目次と二重にならないよう 1280px 以上で local nav を隠す（`:has()` を使う）。
- ドロップダウンの一覧の位置: VitePress は一覧を local nav を基準に「サイドバー幅 + 32px」に置くため、1440px 以上の左右の余白やサイドバーの折りたたみ中にボタンとずれる。960px 以上では一覧の基準をボタンの包みに変え、ボタンの真下に開く。サイドバーの折りたたみ中は local nav の左の余白も外す。開発中の版の帯（NextChannelBanner）の規則（local nav の `padding-top`・`top`）には触れていない。
- 本文の幅: `--vp-doc-content-width` を 900px から 1080px にし、サイドバーありのページと目次ありのページの両方に効かせる。以前の本文 900px と目次 256px を足した幅を上限とし、1 行が全角でおよそ 65 字に収まる値として 1080px を選んだ。`--vp-layout-max-width` はサイドバー幅 + `.VPDoc` の左右の余白 64px + `.content` の左右の余白 64px + 本文幅に直した。以前の計算は `.content` の余白を落とし、目次の幅を足していた。
- 表: 見出しのセルを `white-space: nowrap` にし、列の最小の幅を見出しの字数にする。中身のセルは `min-width: 5em`（14px で全角 5 文字、約 70px）とした。「状態」「No」など短い列で余白が出すぎない上限として 5em を選んだ。行間は 14px の字に 1.6 とし、複数行のセルの行を読み分けられるようにした。収まらない表は VitePress の既定（`display: block` と `overflow-x: auto`）の横スクロールのままである。
- 字: 日本語のページ（`:lang(ja)`）でフォントを「Inter（VitePress に同梱、外部から読み込まない）→ Hiragino Sans・ヒラギノ角ゴ ProN → BIZ UDPGothic・Yu Gothic UI・Yu Gothic・Meiryo → Noto Sans JP・Noto Sans CJK JP → system-ui」とし、OS ごとの代替フォントの揺れを防ぐ。Web フォントは読み込まない。本文の段落と箇条書きは行間 1.85（既定は 28px = 1.75）と字間 0.02em にし、禁則を `line-break: strict` にした。和文は字面が大きく、欧文向けの既定では詰まって見えるためである。見出しは `font-feature-settings: "palt"` で全角の約物を詰め、既定の負の字間（-0.02em）は palt と重なって詰まりすぎるため 0 にした。
- モバイルの幅（960px 未満）: ドロップダウンの位置は VitePress の既定（画面の幅いっぱいに開く）のままにし、表は横スクロール、本文の幅の変数は効かない。追加した規則のうち 960px 未満に効くのは字と表の規則だけである。

### 5.2. 確かめたこと

- `npx prettier --check` で 2 つのファイルの整形を確かめた。
- `npm --prefix packages/docs-site run typecheck` は executor のサンドボックスで実行の権限が無く、実行できなかった。変更は `themeConfig` へ `aside: false`（`DefaultTheme.Config` の既存の項目）を足しただけである。オーケストレーターが実行する。
- 文書サイトのビルドと表示は、完了条件により統合の後にオーケストレーターが確かめる。とくに 1280px 以上でのドロップダウンの表示、サイドバーの折りたたみ中の一覧の位置、開発中の版の帯があるときの local nav の位置、frontmatter で `aside` を指定したページを見る。

### 5.3. CHANGELOG に書く事項

- 区分: Changed
- 行の文案: 文書サイトを読みやすくした。右の目次を本文の上の「On this page」のドロップダウンにまとめ、本文の最大の幅を 1080px に広げた。表の見出しのセルを折り返さず、中身のセルに最小の幅を付けて、細く折り返しすぎないようにした。日本語のページで端末の日本語フォントを明示し、本文の行間・字間と見出しの約物の詰めを整えた（PJR-EKEJ）。

## 6. 関連ドキュメント

- 変更したファイル: `packages/docs-site/.vitepress/config.mts`、`packages/docs-site/.vitepress/theme/custom.css`
