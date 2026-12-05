---
specdojo:
  id: prj-0001:pjr-kgzy-repo-docid-common-resolver
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-05T02:21:20Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: Built the common repository resolver (src/shared/repo-ref.ts, src/shared/repo-resolver.ts) and moved resolveRepoQualifiedRef onto it. Catalog base_path/path and evidence_…"
  derived_from:
    - PJR-PEZN
---

# PJR-KGZY リポジトリと doc id の共通の解決を作る（PEZN の A）

## 1. 概要

カタログの対象・wikilink・evidence_refs・exec の対象が、宣言したリポジトリの文書とパスに同じ規則で解決するよう、repo の識別・参照する版・読み書きの権限を返す共通の解決を作る

## 2. 入力

- 利用者の判断（2026-12-05）: PEZN は調べの判断を受け入れて close し、移行の前の todo の案のうち A だけを先に起票する。担当は ARC、期限は 12/17
- PEZN の A: repo と doc id の共通解決（R01/R02/R04）。カタログ、wikilink、未作成対象が同じ repo/文書に解決する。同名 ID の曖昧さ、未宣言 repo、範囲外パスを拒否し、worktree と本体を混同しない。既存の単一リポジトリの構成も通る
- PEZN の判断: 閲覧専用の外部 URL 解決を exec の変更許可に流用すると別 checkout を誤って編集しうるため、repo の識別・参照する版・読み書きの権限を返す境界を先に定める
- PJR-BEQ7（open の decision）の推奨: 成果物カタログの `evidence_refs` の path で、個票・job の targets・paths と同じ `<repo>`:`<path>` を使えるようにする。この共通の解決と書き方をそろえる
- オーケストレーターの調べ（2026-12-05）: src/shared/specdojo-config.ts の resolveRepoQualifiedRef は宣言済み repo 名だけをパスの接頭辞として解釈する。src/docs/doc-index.ts の collectDocIndex はローカルの docs と同梱の型だけを集める。src/shared/catalog-paths.ts は `base_path` の先頭の / を今のリポジトリのルートと解釈する。src/catalog/build.ts の `evidence_refs` の存在の検査は specdojoRootDir() からだけ探す

## 3. 完了条件

- repo の識別（プロジェクトリポジトリ・`repos` で宣言したリポジトリ・`external_projects`）、参照する版（作業ツリーか、統合先か）、読み書きの権限（読むだけか、exec が変えてよいか）を返す共通の解決を作り、設計を個票の対応結果に書く。既存の `resolveRepoQualifiedRef` など、同じ役目の処理はこの解決に寄せる。
- 成果物カタログの `base_path`・対象の `path`、`evidence_refs` の `path`、doc の索引と wikilink、exec の `targets`・`paths` が、この解決を通して `<repo>:<path>`（と、決めた場合は repo で修飾した doc id）を同じ規則で解決する。`evidence_refs` の存在と re-export の検査は、宣言したリポジトリの中で行う。
- 同名の doc id が複数のリポジトリにあるときの曖昧さ、宣言していないリポジトリ、リポジトリの外へ出るパスを誤りとして拒否する。exec の worktree と本体の作業ツリーを混同しない（読むだけの参照で、別の checkout を変えない）。
- リポジトリが手元に無いとき（clone していない、パスが違う）の扱いを決め、理由を書く。
- 今の単一リポジトリの構成（prj-0001 を含む）の動きと出力は変えない。単体テストで、単一リポジトリ・宣言したリポジトリ・曖昧さ・範囲外・手元に無い場合を確かめる。複数のリポジトリを実際に作る試しは統合テストにする。
- PJR-BEQ7 の `<repo>:<path>`・`#symbol` の書き方と矛盾しないことを確かめ、BEQ7 の決定に要る点があれば個票の対応結果に書く。
- 利用者向けの文書（設定リファレンスの `repos` の節など）に、使える書き方と制限を書く。保護された設定を変える必要があれば、案を対応結果に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
