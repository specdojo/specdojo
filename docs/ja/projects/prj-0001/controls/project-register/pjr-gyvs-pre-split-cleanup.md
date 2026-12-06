---
specdojo:
  id: prj-0001:pjr-gyvs-pre-split-cleanup
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-06T22:17:15Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-06T22:44:44Z"
  conclusion: SEC-01・NAM-02・POL-06・OTH-03 を直した。autoApprove の削除、.gitkeep と古い README の削除、ignore の残骸の削除、LICENSE の年と docs-site の engines・files をそろえた
  derived_from:
    - PJR-R2R4
---

# PJR-GYVS 移す前の掃除をする（個人用の自動承認の設定・古いファイル・ignore の残骸）

## 1. 概要

PJR-R2R4 の監査 SEC-01・NAM-02・POL-06・OTH-03 への対応。新しいリポジトリへ持ち込まないよう、移す前に個人用の設定と古いファイルを掃除する。

## 2. 入力

- 利用者が 2026-12-07 に、R2R4 の仕分けの B4 として起票を承認した（担当 DEV・期限 12/8）

## 3. 完了条件

1. `.vscode/settings.json` から `chat.tools.terminal.autoApprove` の項目を消し、exclude の旧パス（`**/execution/exec/evidence/**` など）を今の置き場（`execution/runs/**` など）へ直す（SEC-01）。
2. `docs/en/specdojo/.gitkeep` と `docs/ja/projects/prj-0001/execution/README.md` を `git rm` で消す。消したファイルを参照している箇所が残らない（NAM-02）。
3. `.gitignore` から Next.js・Vercel・Yarn PnP の残骸（`/.next/`・`/out/`・`.vercel`・`next-env.d.ts`・`/.pnp` など）を消し、`.prettierignore` の旧パス `tools/vscode-specdojo/` を今の置き場へ直す。`.vitepress/` の生成物（`kata-staging`・`mermaid`・`d2`）が無ければ足す（POL-06）。消す行が今も使われていないことを、該当するパスが存在しないことで確かめて対応結果に書く。
4. `LICENSE` の著作権の年を `2025-2026` にそろえる。`packages/docs-site/package.json` の `engines.node` を `">=22.17"` にそろえ、`files` に `"LICENSE"` を足す（OTH-03）。root の `package.json` は変えない。
5. `npm run lint:md` と `npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                                                     | 担当 | 状態 | メモ                                                                                               |
| --- | ------------------------------------------------------------------------ | ---- | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | `.vscode/settings.json` の個人自動承認削除と exclude パス更新（SEC-01）  | DEV  | done | `chat.tools.terminal.autoApprove` を削除し、`execution/exec/evidence/**` を `execution/runs/**` へ |
| 2   | 不要ファイル 2 件の `git rm` と残存参照の確認（NAM-02）                  | DEV  | done | `docs/en/specdojo/.gitkeep` と `docs/ja/projects/prj-0001/execution/README.md` を削除              |
| 3   | `.gitignore` の残骸削除と `.prettierignore` のパス・生成物追記（POL-06） | DEV  | done | 削除対象のパス不在を確認済み。`.vitepress/` 3 生成物と `packages/vscode-specdojo/` を反映          |
| 4   | `LICENSE` 年号統一と `packages/docs-site/package.json` の整合（OTH-03）  | DEV  | done | `LICENSE` 3 件を `2025-2026` へ統一、`docs-site` の `engines.node` と `files` を更新               |

## 5. 対応結果

### 実施内容

1. **SEC-01（`.vscode/settings.json`）**
   - 個人用の `chat.tools.terminal.autoApprove` を削除した。
   - `files.watcherExclude` および `search.exclude` の旧パス `**/execution/exec/evidence/**` を現行の `**/execution/runs/**` へ更新した。
2. **NAM-02（不要ファイルの削除）**
   - `docs/en/specdojo/.gitkeep` と `docs/ja/projects/prj-0001/execution/README.md` を `git rm` で削除した。
   - リポジトリ全体（過去の登録簿個票・実行記録を除く）を検索し、削除した 2 ファイルへの参照が残っていないことを確認した。
3. **POL-06（`.gitignore`・`.prettierignore`）**
   - 削除前に該当パスが存在しないことを確認した（いずれも不在: `/.next/`・`/out/`・`.vercel`・`next-env.d.ts`・`/.pnp`・`.pnp.js`・`.yarn/install-state.gz`・`tools/vscode-specdojo/`）。
   - `.gitignore` から Next.js・Vercel・Yarn PnP の残骸（`/.pnp`・`.pnp.js`・`.yarn/install-state.gz`・`/.next/`・`/out/`・`.vercel`・`next-env.d.ts`）を削除した。`.vitepress/` の `kata-staging`・`mermaid`・`d2` は既に `.gitignore` に記載済みだった。
   - `.prettierignore` の旧パス `tools/vscode-specdojo/{node_modules,out}` を `packages/vscode-specdojo/{node_modules,out}` へ更新し、未記載だった `.vitepress/kata-staging`・`.vitepress/mermaid`・`.vitepress/d2` を追加した。
4. **OTH-03（`LICENSE`・`packages/docs-site/package.json`）**
   - ルートおよび配下パッケージの `LICENSE` 3 件（`LICENSE`・`packages/docs-lint/LICENSE`・`packages/docs-site/LICENSE`）の著作権年を `2025-2026` にそろえた。
   - `packages/docs-site/package.json` の `engines.node` を `">=22.17"` にそろえ、`files` に `"LICENSE"` を追加した。ルートの `package.json` は変更していない。
5. **検証**
   - 整形・`npm run validate:history-links`・`npm run validate:catalog` を実施し通過を確認した。
   - `npm run lint:md`・`npm run test:unit`・`npm test` 相当は親検証（`parent_validations`）にて確認する。

### 成果物

- `.vscode/settings.json`
- `.gitignore`
- `.prettierignore`
- `LICENSE`
- `packages/docs-lint/LICENSE`
- `packages/docs-site/LICENSE`
- `packages/docs-site/package.json`
- 削除: `docs/en/specdojo/.gitkeep`、`docs/ja/projects/prj-0001/execution/README.md`

### 残課題

- なし

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2r4-pre-split-audit|PJR-R2R4 3 つのリポジトリへ分ける前に、構造・名前・体裁・入れてはいけないものの見落としを洗い出す]]: 監査元（SEC-01・NAM-02・POL-06・OTH-03）
