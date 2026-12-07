---
specdojo:
  id: prj-0001:pjr-vnk4-catalog-validate-repo-paths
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
  registered_at: "2026-12-07T14:17:56Z"
  due_on: "2026-12-08"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
