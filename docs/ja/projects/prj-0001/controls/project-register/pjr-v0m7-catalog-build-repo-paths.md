---
specdojo:
  id: prj-0001:pjr-v0m7-catalog-build-repo-paths
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-07T21:31:49Z"
  due_on: "2026-12-08"
  derived_from:
    - PJR-S3PZ
    - PJR-VNK4
---

# PJR-V0M7 カタログの組み立てが repo 付きのパスを解決するようにする

## 1. 概要

S3PZ 作業 17・18 を分けた下書き（staging6、手元だけ）で試したときに見つかった不具合。カタログを `catalog rewrite-repo-paths` で `cli:` 付きにした後、`specdojo build` の `catalog build` の段が、`repos` を宣言しているのに `Undeclared repository "cli" ... (declared: none)` のエラーを 298 件出して止まる。`src/catalog/build.ts` の `buildCatalog` が `validateDctDoc(doc, filePath, knownLocalIds)` を repo の文脈（`repoRoot`・`repoContext`）を渡さずに呼んでいるため。`specdojo build` は exec の worktree の準備でも流れるため、分けた後は `exec run` も準備の段で止まる（下書きで再現）。

## 2. 入力

- S3PZ 作業 17・18 を分けた下書き（staging6）で試して見つけた。利用者の自律の指示（12/7 夜）の範囲で、移す前に直す項目として起票した

## 3. 完了条件

1. `buildCatalog`（`catalog build`）が、`catalog validate` と同じく `resolveCatalogRepoContext` の repo の文脈と `repoRoot` を `validateDctDoc` に渡し、`repos` に宣言した `<repo>:<path>` をエラーにしない。宣言の無い repo は今までどおりエラーにする。
2. `buildCatalog` が作る生成物（`010-deliverables-catalog/generated/` の Markdown）で、repo 付きのパスの表示やリンクが壊れないことを確かめる。リンクにできないものは、PJR-VNK4 の dashboard と同じくコード表記にしてよい。決めたことを対応結果に書く。
3. `validateDctDoc` やカタログの検査を repo の文脈なしで呼んでいる箇所を、`src/` と `tools/`（hook 用の `catalog-validate-if-configured.mjs` など）から洗い出し、同じく直すか、直さない理由を対応結果に書く。
4. 一時ディレクトリに project と `cli` の 2 つのリポジトリを作り、カタログに `cli:` 付きのパスを持たせて `specdojo build`（または `buildCatalog`）が通るテストを足す。宣言の無い repo がエラーになることも確かめる。
5. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。統合の後、オーケストレーターが分けた下書きを作り直し、カタログを書き換えた後の `specdojo build` と `exec run` が通ることを確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
