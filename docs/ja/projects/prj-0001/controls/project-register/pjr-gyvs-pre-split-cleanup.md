---
specdojo:
  id: prj-0001:pjr-gyvs-pre-split-cleanup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-06T22:17:15Z"
  due_on: "2026-12-08"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
