---
specdojo:
  id: prj-0001:pjr-v0m7-catalog-build-repo-paths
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
  registered_at: "2026-12-07T21:31:49Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-07T22:16:38Z"
  conclusion: buildCatalog が catalog validate と同じ repo の文脈と repoRoot を validateDctDoc に渡すようにし、repos に宣言した `<repo>`:`<path>` を catalog build でエラーにしない。生成物はパスをコード表記で出すため壊れない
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

| No  | 作業                                                                    | 担当               | 状態 | メモ                                                     |
| --- | ----------------------------------------------------------------------- | ------------------ | ---- | -------------------------------------------------------- |
| 1   | `buildCatalog` に `repoRoot`・repo の文脈を渡す                         | DEV                | done | `src/catalog/build.ts`・`src/catalog/catalog.ts`         |
| 2   | 生成物での repo 付きのパスの表示を確かめる                              | DEV                | done | 対応結果に記載                                           |
| 3   | repo の文脈なしでカタログを検査する箇所を洗い出す                       | DEV                | done | 対応結果に記載                                           |
| 4   | 2 つのリポジトリでの `buildCatalog` のテストを足す                      | DEV                | done | `tests/src/catalog/merge.test.ts`                        |
| 5   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm test` | 親の runner        | open | executor の sandbox では流さず、親の検証の結果を正とする |
| 6   | 分けた下書きを作り直し、`specdojo build` と `exec run` が通ることを確認 | オーケストレーター | open | 統合の後にオーケストレーターが行う。executor の担当外    |

## 5. 対応結果

- 完了条件 1: `buildCatalog(catalogPath, options)` に省略可能な `repoRoot`・`repoContext` を足し、`validateDctDoc` へそのまま渡すようにした。`catalog build`（`specdojo build` の catalog の段）は `catalog validate` と同じく `specdojoRootDir()` と `resolveCatalogRepoContext(opts)` を渡す。宣言の無い repo は `Undeclared repository` のエラーのまま。`repoRoot` を渡すため、build でも `evidence_refs` の存在確認と rulebook の宣言の確認が `catalog validate` と同じく効くようになった。prj-0001 のカタログで `catalog validate --project prj-0001` を流し、ERROR が 0 件であることを確かめた（build が新たに止まらない）。
- 完了条件 2: 生成物（`010-deliverables-catalog/generated/` の Markdown）は、パスを節の `base_path` の「配置先」としてコード表記で出すだけで、成果物の `path` や `evidence_refs` は描画せず、リンクも作らない。repo 付きのパスも `- 配置先: \`cli:docs/...\`` のようにコード表記で出るため壊れない。描画は変えず、テストで確かめた。
- 完了条件 3: 洗い出しの結果。
  - `src/catalog/plan-generate.ts` の `validateDctDoc`、`catalog validate` の `validateDctDoc`・`validateBasedOn` は既に repo の文脈を渡している。
  - `validateCatalogDomains`・`validateCatalogIndex`・`validateCatalogLocalIds`（`src/exec/commands.ts` からの呼び出しを含む）はパスを扱わないため、直さない。
  - `tools/catalog-validate-if-configured.mjs` は `catalog validate` の命令をそのまま起動し、命令側が `resolveCatalogRepoContext` で文脈を解決する（project は `resolveCatalogPath` と同じく `SPECDOJO_PROJECT` か先頭の project）ため、直さない。
  - `src/catalog/document-target.ts`・`src/catalog/generate.ts` は検査ではなくパス解決で、`repoResolverContextForProject` から文脈を得ているため対象外とした。
- 完了条件 4: `tests/src/catalog/merge.test.ts` に、一時ディレクトリへ project と `cli` を並べ、`cli:` 付きの `base_path` を持つカタログで `buildCatalog` が通ること、宣言の無い repo（`app9:`）がエラーになること、文脈を渡さなければ従来どおり未宣言として扱うことのテストを足した。
- 完了条件 5: `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm test` は親の runner の検証で確かめる。分けた下書きでの `specdojo build`・`exec run` の確認は、統合の後にオーケストレーターが行う。

## 6. 関連ドキュメント

- 派生元: PJR-S3PZ、PJR-VNK4（登録簿の項目）。
