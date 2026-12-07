---
specdojo:
  id: prj-0001:pjr-vnk4-catalog-validate-repo-paths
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
  registered_at: "2026-12-07T14:17:56Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-07T14:45:32Z"
  conclusion: catalog validate の based_on の確かめが `<repo>`:`<path>` を repos の宣言で解決するようにし、解決できないときは原因の分かる警告にした。洗い出しで deliverable generate の書き出し先と plan の文書の有無の確かめも直した
  derived_from:
    - PJR-S3PZ
    - PJR-GH64
---

# PJR-VNK4 カタログの検査が repo 付きのパスを解決するようにする

## 1. 概要

S3PZ 作業 18 を分けた下書き（staging5、手元だけ）で試したときに見つかった不具合。`catalog rewrite-repo-paths` でカタログのパスを `cli:docs/...` にした後、`specdojo catalog validate` の `based_on` の確かめ（`src/catalog/build-references.ts` の `validateBasedOn`）が `join(rootDir, node.resolvedDocPath)` で repo 付きのパスを解決せず、`specdojo-cli` に実在する 225 件の文書を「based_on を検証する文書が見つかりません」と警告した（書き換える前の同じ警告は 121 件で、すべて未作成の文書）。分けた後は based_on の確かめが事実上効かなくなる。

## 2. 入力

- S3PZ 作業 18 を分けた下書き（staging5）で試して見つけた。利用者の『今進められることは進めて』の範囲で、移す前に直す項目として起票した

## 3. 完了条件

1. `validateBasedOn` が、カタログの `<repo>:<path>` を `repos` の宣言（`src/shared/repo-resolver.ts` など既存の解決の仕組み）で実パスへ解決して文書を読む。接頭辞の無い従来のパスは今までどおり。
2. `repos` に宣言の無い repo や、repo のディレクトリが手元に無い場合は、「見つからない」とは別の、原因（repo 名と設定）が分かる警告にする。
3. ほかに、カタログの文書のパス（`resolvedDocPath`・`path`・`base_path`）を `join(rootDir, ...)` などで直接開いていて、repo 付きのパスを解決しない箇所を `src/` から洗い出し、同じく直すか、直さない理由を個票の対応結果に書く（`catalog build`・`trace`・`dashboard`・`exec plan --deliverable` など）。
4. 一時ディレクトリに project と `cli` の 2 つのリポジトリを作るテストで、repo 付きのパスの `based_on` が確かめられること（循環や依存の外の参照をエラーにできること）と、宣言の無い repo の警告を確かめる。
5. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。統合の後、オーケストレーターが分けた下書きで `catalog validate` を流し、`based_on` の警告が書き換える前と同じ 121 件（未作成の文書）に戻ることを確かめる。

## 4. 作業内容

| No  | 作業                                                                    | 担当               | 状態 | メモ                                                                        |
| --- | ----------------------------------------------------------------------- | ------------------ | ---- | --------------------------------------------------------------------------- |
| 1   | `validateBasedOn` が `<repo>:<path>` を `repos` の宣言で解決する        | DEV                | done | `src/catalog/build-references.ts`・`src/catalog/catalog.ts`                 |
| 2   | 宣言の無い repo・手元に無い repo を原因の分かる警告にする               | DEV                | done | 「見つかりません」とは別の文言                                              |
| 3   | `src/` で repo 付きのパスを解決しない箇所を洗い出して直す               | DEV                | done | 結果は対応結果に記載                                                        |
| 4   | project と `cli` の 2 つのリポジトリを作るテストを足す                  | DEV                | done | `tests/src/catalog/based-on.test.ts` に 6 件                                |
| 5   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm test` | DEV                | done | 親の runner の検証で確かめる                                                |
| 6   | 分けた下書きで `catalog validate` の警告が 121 件に戻ることを確かめる   | オーケストレーター | open | 統合の後にオーケストレーターが行う。executor は下書き（staging5）に届かない |

## 5. 対応結果

- `validateBasedOn` に省略できる引数 `repoContext`（`repos`・`external_projects`）を足し、`catalog validate` から `resolveCatalogRepoContext` の結果を渡すようにした。`<repo>:<path>` の文書は `resolveRepoPathValue`（`src/shared/repo-resolver.ts`）で宣言したリポジトリの中へ解決して読む。接頭辞の無いパスは今までどおり `join(rootDir, ...)` で読む。
- 解決できない場合は「based_on を検証する文書のリポジトリを解決できません」という警告にし、原因を付ける。宣言の無い repo は `Undeclared repository "cli" ... declare it in projects.<project-id>.repos (declared: ...)`、手元に無い repo は「リポジトリ "cli" が手元にありません（解決先）。clone するか、SpecDojo の設定の repos の path を直してください」と出す。
- `src/` の洗い出しの結果は次のとおり。
  - 直した: `src/catalog/generate.ts`（`deliverable generate` の書き出し先）。`join(repoRoot, "cli:docs/...")` だと project の中に `cli:docs` というディレクトリを作っていた。宣言したリポジトリの中へ解決し、書き込みの権限（`assertRepoWritable`）と手元にあることを確かめる。
  - 直した: `src/exec/plans-generation.ts`（condense の「文書がある」の確かめ）。`resolve(root, resolvedPath)` だったので、repo 付きの文書を「無い」と判断していた。`plans-core.ts` の `deliverableFilePath` を export して使う。
  - 直していない（すでに解決済み）: `catalog plan`（`src/catalog/plan.ts`）、`trace`（`src/trace/stale.ts`・`touched.ts`）、`exec plan --deliverable`（`src/exec/plans-core.ts` の `deliverableFilePath`）、`src/catalog/document-target.ts`、`src/register/approach.ts`・`deliverable-target.ts`、`src/schedule/approach.ts`、`src/grade/targets.ts`、`src/review/grade.ts`。どれも `resolveCatalogFilePath` を通している。
  - 直していない（理由あり）: `dashboard`（`src/dashboard/dashboard.ts`）。repo 付きの文書は別の checkout にあり、生成したダッシュボードからの相対リンクが project の外を指すため、意図してリンクにせずコード表記にしている。`base_path`（project 設定の値）を `join` する `dashboard.ts`・`init.ts`・`project/move-check.ts` は、カタログの文書のパスではないため対象外。
- `catalog build`（`src/catalog/build.ts` の `validateDctDoc`）は、文書を開かずに repo の宣言だけを確かめるため、変更していない。
- テストは `tests/src/catalog/based-on.test.ts` に 6 件足した。一時ディレクトリに project と `cli` を作り、repo 付きの文書の閉包の内側を受け入れること、閉包の外と自分自身への参照をエラーにすること、宣言の無い repo と手元に無い repo の警告、接頭辞の無いパスが今までどおり動くことを確かめる。
- 残り: 統合の後、オーケストレーターが分けた下書きで `catalog validate` を流し、`based_on` の警告が 121 件（未作成の文書）に戻ることを確かめる（作業内容 6）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]（見つけた元の作業）
- [[prj-0001:pjr-gh64-grade-result-path-after-split|PJR-GH64]]
