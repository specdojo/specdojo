---
specdojo:
  id: prj-0001:pjr-zpt3-lint-docs-site-breaking-markdown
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
  registered_at: "2026-12-03T15:28:11Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-04T15:50:56Z"
  conclusion: markdownlint の独自の規則 MD062（no-trailing-attribute-braces）を足し、lint:md・lint:md:changed（親の検証）・pre-commit・runner の result の検査で、コードの書式の外の行末の {...} を見つけて止めるようにした。統合後の lint で、表の中の StringContaining{…} が MD062 で見つかることを確かめた。登録簿の専用ブランチの commit も hook を通るので個票も見る。lint が見つけた 03EC の個票の書き方は、登録簿の記帳で直した
  derived_from:
    - PJR-03EC
---

# PJR-ZPT3 文書サイトのビルドを壊す個票の書き方を lint で見つける

## 1. 概要

個票の表の行末の {…} を、文書サイト（markdown-it の属性の書き方）が属性と読んでビルドが止まった。登録簿の個票など文書サイトに載る Markdown で、ビルドを壊す書き方を commit の前の lint で見つけ、site/next へ送るまで気づけない状態をなくす

## 2. 入力

- 2026-12-03、03EC の個票の概要の表の行末の `AssertionError: ... StringContaining{…}` を、文書サイトのビルドが属性と読み、rollup の Unexpected character '…' で止まった。手元の docs:build と、タグ v0.12.0 の deploy の Build the next site（run 47132600008）で落ち、本番の公開も飛ばされた
- 個票の該当の行はコードの書式にして直した（7bf71a1e50）。site/next は 12-02 から同じ原因で落ちていたと見られる
- 利用者の判断（2026-12-04）: 再発を防ぐ todo を起票する。担当 DEV、期限 2026-12-31

## 3. 完了条件

- 文書サイトの Markdown の設定（markdown-it の属性の書き方など）で、コードの書式の外にある行末の `{...}` が属性と読まれてビルドを壊す書き方を、文書サイトに載る Markdown（登録簿の個票・実行の記録を含む）から見つける検査を足す。どの書き方を対象にしたかと、その根拠（文書サイトの設定の場所）を個票の対応結果に書く。
- 検査は commit の前の lint（`npm run lint:md` か、それと同じ時機に流れる検査）と、親の検証で流れるようにする。登録簿の専用ブランチの commit でも個票を見るようにする。
- 見つけたときは、ファイルと行と直し方（コードの書式にする）を示して終了コード 1 で止まる。今のリポジトリで誤って止まる箇所が無いことを確かめる（あれば直すか、理由を書いて除く）。
- 単体テストで、行末の `{...}` を含む表の行・箇条書きが見つかり、コードの書式の中のものは見つからないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。`lefthook.yml` などの保護された設定を変える必要があれば、案を個票の対応結果に書く（反映は利用者の承認のもとで行う）。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                    | 担当 | 状態 | メモ                                                                    |
| --- | ----------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------- |
| 1   | 文書サイトの属性の書き方の設定を確かめ、対象の書き方を決める            | DEV  | done | VitePress が markdown-it-attrs を既定の設定で組み込むことを確かめた     |
| 2   | markdownlint の独自ルール MD062 を足し、`lint:md` などの入口へ組み込む  | DEV  | done | `specdojo-docs-lint markdownlint` を通る入口すべてで流れる              |
| 3   | runner の result の書く前の検査にも MD062 を足す                        | DEV  | done | `src/exec/result-markdownlint.ts`                                       |
| 4   | 今のリポジトリで検出される箇所を確かめ、直す                            | DEV  | done | 03EC の個票の 3 行（文字が消えていた）をコードの書式にした。ほかは 0 件 |
| 5   | 単体テストを足し、検査を通す                                            | DEV  | done | 親の検証（typecheck・lint:ts・test:unit・lint:md など）は runner が流す |
| 6   | 運用ガイドの result の検査の記述に MD062 を足し、CHANGELOG の文案を書く | DEV  | done | CHANGELOG は変えず、文案は対応結果に書いた                              |

## 5. 対応結果

### 5.1. 対象にした書き方と根拠

- 根拠: 文書サイトの `packages/docs-site/.vitepress/config.mts` の `markdown` は `attrs` を指定していない。このため VitePress の Markdown の組み立て（`packages/docs-site/node_modules/vitepress/dist/node/` の `createMarkdownRenderer`、`if (!options.attrs?.disable) md.use(attrsPlugin, options.attrs)`）が markdown-it-attrs を既定の設定（区切り `{` と `}`、`allowedAttributes` は空で属性名の制限なし）で組み込む。
- 対象: コードの書式の外で markdown-it-attrs が属性と読む次の 2 つ。判定は markdown-it-attrs の `hasDelimiters` と同じにした。
  - インラインの末尾（表のセル・箇条書き・段落・見出しの行末）の文字列が `{...}` で終わるもの（`hasDelimiters("end")`）。
  - 強調・リンク・インラインコード・画像の直後に続く `{...}`（`hasDelimiters("start")`）。
- 属性名の種類では絞らなかった。Vue のテンプレートのコンパイルで試すと `…` は描画関数を壊す一方、`…(2)` や `kind:` は通るが、どれもセルの文字が属性として消える。壊れ方は Vue の内部に依存するため、属性と読まれる書き方をすべて止める。
- インラインコード・コードブロックの中は対象外（markdown-it のトークンでは `text` ではないため）。

### 5.2. 実施内容

- `packages/docs-lint/src/markdownlint-rule-no-trailing-attribute-braces.cjs` に MD062（`no-trailing-attribute-braces`）を足した。見つけたときはファイル・行・列と「コードの書式（`` `...` ``）で囲むか、波括弧の後ろに文字を続ける」直し方を示し、markdownlint が終了コード 1 で止まる。
- `packages/docs-lint/bin/specdojo-docs-lint.js` の `markdownlint` に MD062 を `-r` で足した。これで `npm run lint:md`・`npm run lint:md:changed`（親の検証の lint-md・lint-md-changed）と、pre-commit の `markdown`（staged の `*.md`）で流れる。
- 登録簿の専用ブランチの commit（`register ... --commit`）は `--no-verify` を付けず hook を通すため、pre-commit の `markdown` で個票も見る。`lefthook.yml` は変えていない。
- `src/exec/result-markdownlint.ts` の result の書く前の検査に MD062 を足し、違反のときに reporter へ返す文にも「波括弧で終わる文はインラインコードにする」を足した。実行の記録が親の lint-md で初めて落ちることを防ぐ。
- 運用ガイド [[specdojo:exec-operation-guide|exec運用ガイド]] の result の検査の記述に MD062 を足した。
- 今のリポジトリで `**/*.md` に流すと、[[prj-0001:pjr-03ec-windows-unit-tests|PJR-03EC]] の概要の表の 3 行（`{ kind: 'session_limit', …(2) }` などで終わる行）が見つかった。ビルドは止めないが文字が消えていたため、7bf71a1e50 と同じくコードの書式にした。直したあとは 0 件。
- 7bf71a1e50 の直前の 03EC の個票に流すと、ビルドを止めた行（`StringContaining{…}`）を含む 5 件を見つけて非 0 で終わることを確かめた。
- 単体テスト: `tests/packages/docs-lint/markdownlint-rule-no-trailing-attribute-braces.test.ts`（表の行・箇条書き・インラインコードの直後を見つけ、インラインコード・コードブロックの中と後ろに文字が続くものは見つけない）と、`tests/src/exec/result-markdownlint.test.ts` に MD062 の例を足した。

- 2 回目の実行（20261204T153528Z-74f85451）: 1 回目の実行の統合が個票の競合で止まり、実装（MD062 のルール・入口・テスト）は統合先に残っていなかった。同じ設計で作り直し、`**/*.md` で 03EC の 3 行だけが見つかること、7bf71a1e50 の直前の 03EC の個票で 5 件見つかることを確かめ直した。

### 5.3. CHANGELOG に書く事項

区分は「追加」。行の文案は次のとおり。

```markdown
- Markdown の lint（`lint:md`・pre-commit・result の書く前の検査）に MD062（`no-trailing-attribute-braces`）を足し、文書サイトが markdown-it-attrs の属性と読んでビルドを壊す行末の `{...}` を、コードの書式の外で見つけて止めるようにした（PJR-ZPT3）。
```

### 5.4. 残課題

- _ASSUMPTION_: 登録簿の専用 worktree（`/home/node/.cache/specdojo-sync`）は自分の checkout の `packages/docs-lint` を使うと見ている。統合のあと、専用ブランチの commit で MD062 が流れるかを確かめ、古ければ `register branch-refresh` で作り直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-03ec-windows-unit-tests|PJR-03EC]]: ビルドが止まったきっかけの個票。
- [[specdojo:exec-operation-guide|exec運用ガイド]]: result の書く前の検査に MD062 を足した記述。
