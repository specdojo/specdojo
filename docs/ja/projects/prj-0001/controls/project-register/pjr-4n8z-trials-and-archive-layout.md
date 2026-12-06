---
specdojo:
  id: prj-0001:pjr-4n8z-trials-and-archive-layout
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
  registered_at: "2026-12-06T12:02:38Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T13:29:20Z"
  conclusion: 比較実験の記録を exec/trials/`<項目 ID>`/`<UTC>-<乱数>`/ に置き、移す道具 migrate-trial-records を作った。prj-0001 の 7 件を移し（875ff91720）、archive/ の旧文書を trash/ の決まりへ移してカタログ・本文・ガイドを直し、文書サイトが trash を出さないようにした（960fbe1743）
  derived_from:
    - PJR-NKM7
    - PJR-S3PZ
---

# PJR-4N8Z 比較実験の記録の置き場をそろえ、archive を trash の決まりにそろえる

## 1. 概要

exec/trials を `<項目 ID>`/`<UTC>-<乱数>`/ の形にそろえて移す道具を作り、リポジトリ直下の archive/ を deliverable trash の決まりの trash/ にそろえるための確かめとガイドの修正をする

## 2. 入力

- 2026-12-06 の置き場の再確認で、exec/trials の形と、直下の archive/ が CLI の trash/ の決まりとずれていると分かった。プロジェクトの trash/ は正しい（利用者の指摘）
- archive は trash の決まりにそろえる（2026-12-06、利用者）。移す前に終え、新しいリポジトリに名前を変える履歴を残さない

## 3. 完了条件

- 比較実験の記録（`exec/trials/<項目 ID>-<ミリ秒付きの時刻>-<乱数>/trials/<agent の組>/`）を、`exec/trials/<項目 ID>/<UTC>-<乱数>/<agent の組>/` にそろえる。`trials` の二重と独自の時刻の書き方をなくす。新しく書く処理と読む処理（比較の結果の表示など）が新しい置き場で通り、昔の置き場も読めることをテストで確かめる。
- 昔の置き場の trials を新しい置き場へ移す道具を作る（`--dry-run` と本番、stage まで、commit はしない）。prj-0001 の記録を実際に移すのは、統合の後にオーケストレーターが元の作業ツリーで行う。executor は worktree の中で記録を移さない。
- リポジトリ直下の `archive/`（`archive/ja/product/trash/`・`archive/ja/specdojo/trash/`）を、`specdojo deliverable trash` の決まりの `docs/ja/product/trash/`・`docs/ja/specdojo/trash/` にそろえるための確かめをする。11/7（e99db1519b）に archive へ置いた理由を調べ、`trash/` に置いても文書サイトに出ないこと・カタログ・grade・wikilink の解決（`archive/ja/product/trash/links.json` の旧 ID の対応を含む）が同じに扱えることを確かめ、足りない処理があれば直す。ファイルを実際に移すのは、統合の後にオーケストレーターが行う。
- ドキュメント構成ガイドの「公開しない旧文書の保管」の節を、`trash/` の決まりの説明に直す。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                          | 担当               | 状態 | メモ                                                                                            |
| --- | --------------------------------------------- | ------------------ | ---- | ----------------------------------------------------------------------------------------------- |
| 1   | trials の書く処理・読む処理を新しい置き場へ   | DEV                | done | `src/exec/trial-layout.ts` に置き場をまとめ、昔の置き場と旧 ID も読む                           |
| 2   | trials を移す道具を作る                       | DEV                | done | `src/migrations/migrate-trial-records.ts`。`--dry-run` と本番（`git mv` と stage、commit なし） |
| 3   | prj-0001 の trials を移す                     | オーケストレーター | open | 統合の後に元の作業ツリーで行う（完了条件のとおり executor は移さない）。手順は対応結果に書いた  |
| 4   | archive を trash にそろえるための確かめと修正 | DEV                | done | 文書サイトで `trash/` を出さず、wikilink・Markdown リンクをソースへ向けるよう直した             |
| 5   | archive のファイルを trash/ へ移す            | オーケストレーター | open | 統合の後に行う（完了条件のとおり）。手順は対応結果に書いた                                      |
| 6   | ガイドの「公開しない旧文書の保管」を直す      | DEV                | done | `trash/` の決まりの説明に書き直した                                                             |
| 7   | CHANGELOG に書く事項を対応結果に書く          | DEV                | done | 対応結果の「CHANGELOG に書く事項」                                                              |

## 5. 対応結果

### 5.1. 比較実験の記録の置き場

- 新しい置き場は `exec/trials/<項目 ID>/<UTC>-<乱数>/comparison.json` と、その直下の `<agent の組>/`（evidence・ログ・`parent-validation-metrics.jsonl`）である。置き場を決める処理は `src/exec/trial-layout.ts` にまとめた。`trials` の二重と、ミリ秒付きの独自の時刻の書き方をなくした。
- `exec trial run` は comparison ID を `<UTC>-<乱数>`（run ID と同じ形）で作る。`--comparison` で指定するときもこの形を求め、ほかの形はエラーにする。trial の worktree・branch 名は comparison ID から作る今までの決まりのまま。
- `status`・`rate`・`adopt`・`discard` の `--comparison` は、新しい ID、`<項目 ID>/<ID>`、昔の置き場に残る記録の ID、移した記録の旧 ID（`legacy_comparison_id`）のどれでも引ける。同じ ID が 2 つの項目にあるときは `<項目 ID>/<ID>` を求める。
- テスト: `tests/src/exec/trial-layout.test.ts`（新しい置き場の書く先・読む処理、昔の置き場、移した記録の旧 ID、あいまいな ID）、`tests/src/migrations/migrate-trial-records.test.ts`（移す計画とパスの書き換え）、`tests/src/migrations/migrate-trial-records.integration.test.ts`（`git mv` と stage、commit しないこと、移した後に旧 ID で引けること、追跡されていない記録を移さないこと）。

### 5.2. trials を移す道具と prj-0001 での移し方

- `dist/migrations/migrate-trial-records.js`（`src/migrations/migrate-trial-records.ts`）を作った。`--project` と `--dry-run` を持ち、本番は `git mv` で移して書き換えた JSON を stage する。commit はしない。
- 移す先の ID は、記録の `created_at` の UTC 秒と乱数部分から作る。生成された旧 ID（`PJR-0FCT-<ISO>-07ab8891`）は末尾の 8 桁を使い、手で付けた旧 ID（`wje6-gemma31`）は旧 ID の SHA-256 の先頭 8 桁を使う。`--dry-run` と本番で同じ先になる。
- `comparison.json` の `comparison_id` を新しい ID に変え、旧 ID を `legacy_comparison_id` に残す。`comparison.json` と各組の `evidence.json` の、記録の中を指すパスを新しい置き場へ書き換える。trial の worktree・branch 名は書き換えない。
- worktree の中で `--dry-run` を流し、prj-0001 の 7 件（40 ファイル、22 ファイルの書き換え、skipped なし）が次へ移ると確かめた。記録は移していない。
  - `me20-zgj4` → `PJR-ZGJ4/20261010T114622Z-c003dce6`
  - `PJR-0FCT-2026-08-26T12_25_51.047Z-3e9a0dd3` → `PJR-0FCT/20260826T122551Z-3e9a0dd3`
  - `PJR-0FCT-2026-08-27T13_24_27.677Z-07ab8891` → `PJR-0FCT/20260827T132427Z-07ab8891`
  - `wje6-gemma26-noindex` → `PJR-WJE6/20261018T030249Z-b5177e3e`
  - `wje6-gemma31` → `PJR-WJE6/20261018T044417Z-b6a0e6ae`
  - `wje6-local-llm` → `PJR-WJE6/20261018T013603Z-cafb34ad`
  - `wje6-qwen-think` → `PJR-WJE6/20261018T050953Z-8c6fccd1`
- 統合の後、オーケストレーターが元の作業ツリーで `npm run build` の後に `node dist/migrations/migrate-trial-records.js --project prj-0001 --dry-run` で同じ 7 件を確かめ、`--dry-run` を外して移し、commit する。過去の個票・result の本文にある旧パスは履歴として書き換えない。

### 5.3. archive を trash の決まりにそろえるための確かめ

- 11/7 の e99db1519b は、PJR-XD12 の統合で `docs/ja/product/trash/` の削除だけが commit された 22 件を `archive/ja/product/trash/` へ戻した commit である。archive に置いた理由は PJR-XD12 の対応結果にあり、`docs/` の外に置いて文書サイトのページ・サイドバー・検索と doc index の走査から外すためだった。`archive/ja/specdojo/trash/opd-sample.md` は PJR-F2HR がこれにならって置いた。
- カタログ: `deliverable trash` は `docs/ja/product/trash/` と `docs/ja/projects/<project-id>/trash/` へ移し、カタログの `path` だけを書き換える。カタログの現行文書の探索は `isTrashedPath`（パスに `trash` の区切りがあるか）で判定するため、`archive/.../trash/` と `docs/.../trash/` は同じに扱われる。
- grade: `isTrashedGradeTarget` も同じ `isTrashedPath` で判定し、trash の文書を評価の対象にしない。置き場による違いはない。
- 文書サイト（足りなかった処理）: 文書サイトは `docs/` の `trash/` をページにし、サイドバーに「廃止済み」として出していた。`packages/docs-site/.vitepress/trash-paths.ts` を作り、`srcExclude` に `docs/**/trash/**` を足し、サイドバーから `trash` のリンクを外した（中が空になったグループは今までの処理で消える）。trash の文書への wikilink（doc index の行が `trash` の区切りを持つもの）と Markdown リンクは、plan・result と同じく GitHub のソースへ向ける。テストは `tests/packages/docs-site/trash-paths.test.ts`。
- wikilink の解決と `links.json`: `links.json` の 22 件の旧 ID は、移す文書の frontmatter の `specdojo.id` とすべて一致する。`docs/` へ移すと doc index に入り、上の処理でソースの URL へ解決されるため、`links.json` の対応は要らなくなる。`archive-links.ts` は `links.json` がないと空の対応を返すため、移した後もそのまま動く。
- この変更で、今ある `docs/ja/projects/prj-0001/trash/` の生成ページ（YAML の表示のページ）も文書サイトに出なくなる。プロジェクトの trash/ を正しいとした利用者の指摘と、ガイドの決まりに合わせた。

### 5.4. archive のファイルの移し方（オーケストレーターが統合の後に行う）

1. `git mv archive/ja/product/trash/*.md docs/ja/product/trash/` と `git mv archive/ja/specdojo/trash/opd-sample.md docs/ja/specdojo/trash/` で移す。`archive/ja/product/trash/links.json` は `git rm` で消す（移さない）。
2. カタログの `path` を移す先へ直す。`dct-data-flow.yaml` の 15 件と `dct-kata.yaml` の `opd-sample` の行が `archive/ja/...` を指している。本文で `archive/ja/product/trash/` を挙げる [[bps-deprecation-storage]] の `_UNDECIDED_` の行と [[sysd-critical-flows]] も、移した置き場に合わせる。
3. `npx specdojo index build` で doc index を作り直し、`npm run validate:catalog`・`npm run lint:md`・`npm run docs:build` で、カタログの解決とサイトに出ないことと wikilink の解決を確かめる。
4. 空になった `archive/` が残らないことを確かめる。`packages/docs-site/.vitepress/archive-links.ts` とそのテストは、移した後に消してよい（別の項目で扱う）。

### 5.5. CHANGELOG に書く事項

- 変更: `exec trial` の比較の記録を `exec/trials/<項目 ID>/<UTC>-<乱数>/` に置き、executor と reporter の組の記録をその直下に置くようにした。`--comparison` は `<UTC>-<乱数>` の形だけを受け付ける。`status`・`rate`・`adopt`・`discard` は昔の置き場の記録と旧 ID も読める（PJR-4N8Z）。
- 追加: 昔の置き場の比較の記録を移す独立スクリプト `dist/migrations/migrate-trial-records.js` を追加した。`--project` と `--dry-run` を持ち、`git mv` で移して stage まで行い、commit はしない（PJR-4N8Z）。
- 変更: 文書サイトが `trash/` の文書（非推奨にした旧文書）をページ・サイドバー・検索に出さないようにした。trash の文書への wikilink と Markdown リンクは、リポジトリのソースへ向ける（PJR-4N8Z）。
- 移行の注意: 昔の置き場の記録は移行スクリプトで移す。リポジトリ直下の `archive/` に旧文書を置いている場合は、`docs/ja/product/trash/` などの `trash/` へ移し、カタログの `path` を直す。

### 5.6. 検証と残り

- 手元で確かめたこと: 追加・変更したテストファイルの vitest、変更した TypeScript の ESLint と tsc（本体・テスト・docs-site）、Prettier、`npm run validate:history-links`。`npm test` 相当（test-unit・test-integration・typecheck）と lint は親の検証で確かめる。
- 残り: 作業内容の 3（trials を移す）と 5（archive を移す）は、完了条件のとおり統合の後にオーケストレーターが行う。`npm run docs:build` はオーケストレーターが区切りでまとめて流す。
- 案（保護された設定のため変えていない）: `docs/ja/specdojo/trash/` を npm の配布物に入れないよう、`package.json` の `files` に `!docs/ja/specdojo/trash/**` を足す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-xd12-docs-reporting-trash-placement]]: archive に置いた理由
- [[specdojo:docs-structure-guide]]: 「公開しない旧文書の保管」
- [[specdojo:id-and-file-naming-standard]]: 「`trash` ディレクトリへの移動」
- [[specdojo:exec-operation-guide]]: 比較の記録の置き場
