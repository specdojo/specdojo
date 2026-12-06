---
specdojo:
  id: prj-0001:xer-pjr-4n8z-20261206t120332z-314db765
  type: exec-result
  task_id: PJR-4N8Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4N8Z/20261206T120332Z-314db765/plan.md
  started_at: "2026-12-06T12:03:40.121Z"
  completed_at: "2026-12-06T12:18:18.851Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- exec/trials を `&lt;項目 ID&gt;/&lt;UTC&gt;-&lt;乱数&gt;/&lt;agent の組&gt;/` に置くよう trial の書く処理・読む処理を直し（昔の置き場と旧 ID も読める）、移行スクリプト `src/migrations/migrate-trial-records.ts`（`--dry-run`、本番は `git mv` と stage、commit なし）を作った。prj-0001 の 7 件を `--dry-run` で確かめ、記録は移していない。archive の調査では、カタログと grade は `isTrashedPath` で置き場によらず同じ扱いと確かめた。文書サイトが `docs/` の trash/ を出していたのが足りない点で、`srcExclude`・サイドバーから外し、wikilink と Markdown リンクをソースの URL へ向けるよう直した。ドキュメント構成ガイドの「公開しない旧文書の保管」を trash/ の決まりに書き直し、個票の作業内容・対応結果・CHANGELOG に書く事項を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+8 / -2 行
- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+2 / -2 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `packages/docs-site/.vitepress/config.mts`: 変更、+4 / -0 行
- `packages/docs-site/.vitepress/exec-record-links.ts`: 変更、+8 / -2 行
- `src/exec/trial-commands.ts`: 変更、+35 / -23 行
- `src/exec/trial-core.ts`: 変更、+3 / -9 行
- `src/exec/trial.ts`: 変更、+10 / -0 行
- `packages/docs-site/.vitepress/trash-paths.ts`: 追加、+8 / -0 行
- `src/exec/trial-layout.ts`: 追加、+120 / -0 行
- `src/migrations/migrate-trial-records.ts`: 追加、+261 / -0 行
- `tests/packages/docs-site/trash-paths.test.ts`: 追加、+84 / -0 行
- `tests/src/exec/trial-layout.test.ts`: 追加、+111 / -0 行
- `tests/src/migrations/migrate-trial-records.integration.test.ts`: 追加、+96 / -0 行
- `tests/src/migrations/migrate-trial-records.test.ts`: 追加、+120 / -0 行

## 3. 申し送り

- 統合の後、オーケストレーターが元の作業ツリーで `npm run build` の後に `node dist/migrations/migrate-trial-records.js --project prj-0001 --dry-run` で 7 件（40 ファイル、22 ファイルの書き換え）を確かめ、`--dry-run` を外して移して commit する。移す先の一覧は個票の対応結果「trials を移す道具と prj-0001 での移し方」にある。
- 統合の後、オーケストレーターが archive を移す: `archive/ja/product/trash/*.md` を `docs/ja/product/trash/` へ、`archive/ja/specdojo/trash/opd-sample.md` を `docs/ja/specdojo/trash/` へ `git mv` で移し、`links.json` は `git rm` する。`dct-data-flow.yaml` の 15 件と `dct-kata.yaml` の `opd-sample` の `path` を直し、`bps-deprecation-storage` の `_UNDECIDED_` の行と `sysd-critical-flows` の本文の archive への言及を合わせる。その後 `npx specdojo index build`・`npm run validate:catalog`・`npm run docs:build` で確かめる。
- 移した後、`packages/docs-site/.vitepress/archive-links.ts` とそのテストは不要になる（`links.json` がなければ空を返すので、残しても動く）。消すのは別の項目で扱う。
- この変更で、文書サイトは `docs/ja/projects/prj-0001/trash/` の生成ページも出さなくなる。`npm run docs:build` はまだ流していないので、区切りでオーケストレーターが確かめる。
- `exec trial run --comparison` は `&lt;UTC&gt;-&lt;8 桁の 16 進数&gt;` の形だけを受け付ける（使い方が変わる）。CHANGELOG に書く事項は個票の対応結果「CHANGELOG に書く事項」にある。CHANGELOG 自体は編集していない。
- 保護された設定の案（変えていない）: `docs/ja/specdojo/trash/` を npm の配布物に入れないよう、`package.json` の `files` に `!docs/ja/specdojo/trash/**` を足す。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
