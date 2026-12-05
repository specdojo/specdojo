---
specdojo:
  id: prj-0001:pjr-pcba-deliverables-reference-kata-column
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T22:56:47Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T23:43:13Z"
  conclusion: 成果物リファレンスの表に rulebook の frontmatter から生成する型の列（ru・sa・te・re）を足し、index build で更新し index kata-column --check で古さを検査する。成果物リファレンスの無いリポジトリでは飛ばす
  commit_type: feat
  commit_scope: docs
---

# PJR-PCBA 成果物リファレンスの表に、型（rulebook・sample・template・recipe）の列を生成する

## 1. 概要

deliverables-reference.md の表に ru・sa・te・re の型の列を足し、rulebook の frontmatter から生成して、どの型が整備されているかを一覧できるようにする

## 2. 入力

- 2026-12-02 に利用者から、どの型に sample・template・recipe が整備されているかを成果物リファレンスの表で一覧したいと要望があった
- 利用者が決めたこと（推奨案）は次のとおり。「型」の列を 1 つ足し、ru・sa・te・re の略語を文書へのリンクで並べる。無いものは —、not-needed は出さない。表の上に略語の凡例を置く。既存の「作成レシピ」の列は「型」の列にまとめて消す。列の中身は手で書かず、rulebook の frontmatter（sample・recipe・template）から生成し、古くなったら検査で分かるようにする
- 成果物リファレンスは手で書いた表で、rulebook へのリンクがある行は 87 行。rulebook は 115 件

## 3. 完了条件

- 成果物リファレンスの表で、rulebook へのリンクがある各行に「型」の列を足す。値は `ru`・`sa`・`te`・`re` の順に、文書が実在するものだけを文書へのリンクにし、無いものは `—` とする。frontmatter で `not-needed` と宣言したものは出さない。rulebook が無い行は `—` とする。
- 「作成レシピ」の列を消し、その情報を「型」の列の `re` で表す。表の前の説明の文（「作成レシピ」の列への言及）を直し、略語の凡例（ru＝rulebook、sa＝sample、te＝template、re＝recipe）を 1 か所に書く。
- 列の中身は rulebook の frontmatter の宣言から生成する。生成は既存のコマンド（`specdojo build` の段、または `index build` など）に組み込み、どこに組み込んだかと理由を個票の対応結果に書く。生成した中身が古いときに分かる検査（`--check` や既存の検証への組み込み）を用意する。
- 手で書いた列（ドキュメント・英語名称・推奨ファイル名・目的・主な内容）の文言は変えない。
- 文書サイトの表示でリンクが切れないことを確かめる（相対パスは既存の行の書き方に合わせる）。英語版の成果物リファレンスがある場合は、古くなったことを示すか、同じ生成を当てるかを executor が決め、理由を書く。
- 単体テストで、宣言の有無・`not-needed`・文書が無い場合の列の中身と、古いときの検査を確かめる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-02）: 1 回目の後、`index build`（と、それを含む `specdojo build`・worktree の準備）が、成果物リファレンス（`docs/ja/specdojo/references/deliverables-reference.md`）の無いリポジトリで ENOENT により止まる。利用者のリポジトリにはこの文書が無いため、導入した全員の `specdojo build` が止まる重大な不具合である。`tests/src/commands/build.integration.test.ts` の 3 件が落ちる。成果物リファレンスが無いときは、`index build` では何もせずに進み、`index kata-column` では無いことを示して終了コード 0 で終えるように直す（`--check` も同じ）。回帰の単体テストで、文書が無いリポジトリでの `index build` と `index kata-column [--check]` を確かめる。`build.integration.test.ts` が通ることを確かめる。今回の記録は個票の対応結果にも書く。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                                           |
| --- | ------------------------------------------------ | ---- | ---- | -------------------------------------------------------------- |
| 1   | 成果物リファレンスに型の列を生成する（1 回目）   | DEV  | done | `index build` に組み込み、`index kata-column [--check]` を追加 |
| 2   | 文書が無いリポジトリでの ENOENT を直す（2 回目） | DEV  | done | 文書が無ければ何もせず進む。回帰テストを追加                   |

## 5. 対応結果

- executor（sonnet）は記録を result にだけ書き、個票の対応結果を空のまま残した。オーケストレーターが result の記録をここへ移した（2026-12-02）。

### 5.1. 実施内容

- 成果物リファレンスの表に、rulebook の frontmatter から生成する「型」の列（ru・sa・te・re）を足し、「作成レシピ」の列を「型」の列にまとめた。表の前の説明に凡例を書いた。
- 生成は `src/docs/deliverables-reference-kata.ts` に置き、`index build` の段で更新する。古さの検査は `specdojo index kata-column --check`（古いと終了コード 1）で行う。
- 単体テスト `tests/src/docs/deliverables-reference-kata.test.ts` を足した。
- 列幅を揃えた表のうち 1 つだけ `prettier-ignore` を持たなかったため、その表に足した。

### 5.2. 確かめたこと（オーケストレーター）

- 手で書いた 5 列（ドキュメント・英語名称・推奨ファイル名・目的・主な内容）は、133 行すべてで変わっていない。
- `specdojo index kata-column --check` は統合の後に「Up to date」を返した。
- 親の検証はすべて通った。この run で test-unit は関係するテストだけ（291 中 9 ファイル、2 秒）に絞られた（PJR-T1Q7 の効き目）。

### 5.3. 決めたこと・申し送り

- 英語版の成果物リファレンスは `docs/en` に無いため、対応は要らないと判断した。
- `index kata-column --check` を `package.json` の script（案: `lint:kata-column`）や `lefthook.yml` に載せるかは、保護された設定のため人の判断に残した。

### 5.4. 2 回目の実行（2026-12-02）

- 原因は `syncDeliverablesReference` が成果物リファレンスを無条件に読んでいたこと。文書が無いと ENOENT で `index build`（と `specdojo build`）が止まっていた。
- `syncDeliverablesReference` は文書が無いとき、読まず書かずに `missing: true`・`changed: false` を返すようにした。`index build` は何も出力せず進み、`index kata-column [--check]` は `Not found (skipped)` を出して終了コード 0 で終える。
- 回帰の単体テストを `tests/src/docs/deliverables-reference-kata.test.ts` に足した（一時ディレクトリで文書が無い場合に書き込みあり・なしとも `missing: true` で、ファイルが作られないこと）。
- `build.integration.test.ts` は親の `test-integration` で確かめる（executor の sandbox では実行しない）。

### 5.5. CHANGELOG に書く事項

- 区分: 追加
- 文案: 成果物リファレンスの表に、rulebook の frontmatter から生成する「型」の列（ru・sa・te・re）を足しました。`specdojo index kata-column [--check]` を足し、`index build` で更新します。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
