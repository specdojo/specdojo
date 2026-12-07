---
specdojo:
  id: prj-0001:pjr-gh64-grade-result-path-after-split
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-07T03:37:51Z"
  due_on: "2026-12-08"
  derived_from:
    - PJR-BNMA
---

# PJR-GH64 移した grade の結果を読めるようにする（結果の path と計画の扱い）

## 1. 概要

PJR-BNMA（sol の再監査）の SOL-02 と SOL-04 への対応。PJR-8FC9 の `specdojo catalog rewrite-repo-paths` は grade の結果を `grade/results/<repo>/` へ移し `$schema` の深さを直すが、結果の本文の `path` を変えない。grade の読み手（`src/grade/markdown.ts`・`result.ts`）は project root からの相対パスを文字列一致で検査するため、移した後の結果が読めなくなる（sol が実物で再現）。あわせて、カタログの計画 `010-deliverables-catalog/plans/` は道具の対象外になっている。

## 2. 入力

- 利用者が 2026-12-07 に、移す前に直す項目として起票を承認した（担当 DEV・期限 12/8）

## 3. 完了条件

1. リポジトリを分けた形（`specdojo-specdojo` の project と、`repos` で宣言した `cli` のリポジトリ）で、`rewrite-repo-paths` を当てた後の grade の結果を、grade の読み手（`grade validate`・結果の一覧・再評価の選び方など、`result.path` を使うところ）が正しく読める。結果の本文の `path` を道具で書き換えるか、読み手が `<repo>:<path>` と従来の形の両方を解決するかを選び、理由を個票の対応結果に書く。
2. sol が再現した形（`specdojo.bdd-sample.yaml` の結果と、移した後の `../specdojo-cli/docs/ja/specdojo/samples/bdd-sample.yaml`）を、一時ディレクトリの 2 つのリポジトリの fixture で再現する単体テストか統合テストがあり、直した後に通る。直す前に落ちることも確かめて対応結果に書く。
3. 書き換えの前後で、grade の結果の件数と、文書の内容のハッシュ（記録しているもの）が変わらないことをテストで確かめる。道具の `--dry-run` の出力に、本文の `path` を書き換える件数も出す（書き換える方式を選んだ場合）。2 回目の実行は 0 件のまま（冪等）。
4. カタログの計画（`010-deliverables-catalog/plans/` の `dct-plan-*.yaml`）を、道具の対象に入れるかどうかを決める。再利用する計画なら対象に入れ、履歴として残すなら対象外であることをコマンドリファレンスに書く。決めたことと理由を対応結果に書く（SOL-04）。
5. prj-0001 に `--dry-run` を流した件数を対応結果に書く。prj-0001 の記録そのものは変えない（当てるのは PJR-S3PZ）。
6. コマンドリファレンスと、plan・result ライフサイクルガイドの「リポジトリを分けるときのカタログと grade の結果」を更新する。
7. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
