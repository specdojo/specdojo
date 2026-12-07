---
specdojo:
  id: prj-0001:pjr-gh64-grade-result-path-after-split
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-07T03:37:51Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-07T03:49:22Z"
  conclusion: rewrite-repo-paths が grade の結果を移すとき、本文の path を repos の path を起点にした project root からの相対パスへ書き換える。2 つのリポジトリの fixture で読み手（readGradeResult・validateGradeResult）が読めることをテストで確かめた。カタログの計画は履歴として対象外。当てる前に prj-0001 の設定へ repos の cli を宣言する必要がある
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

| No  | 作業                                                                                                                 | 担当 | 状態 | メモ                                                                                 |
| --- | -------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------ |
| 1   | 移すときに結果の本文の `path` を書き換える（`src/catalog/rewrite-repo-paths.ts`・`src/catalog/catalog.ts`）          | DEV  | done | 移し終えて `path` が古い結果もその場で直す。`repos` 未宣言の repo は移さず `skipped` |
| 2   | sol の形を 2 つのリポジトリの fixture で再現するテストを足す（`tests/src/catalog/rewrite-repo-paths-grade.test.ts`） | DEV  | done | 直す前に 3 件落ちることを確かめた                                                    |
| 3   | カタログの計画を対象にするかを決める（SOL-04）                                                                       | DEV  | done | 対象外。コマンドリファレンスに書いた                                                 |
| 4   | prj-0001 に `--dry-run` を流す                                                                                       | DEV  | done | 記録は変えていない                                                                   |
| 5   | コマンドリファレンスと plan・result ライフサイクルガイドを更新する                                                   | DEV  | done | -                                                                                    |
| 6   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md`、`npm test` の全件                    | DEV  | done | 親の runner の検証で確かめる                                                         |

## 5. 対応結果

- 方式（完了条件 1）: 読み手を両対応にせず、道具で結果の本文の `path` を書き換える方式を選んだ。`result.path` は `grade validate`（`validateGradeResult`）・`grade run` の再開判定・kata の finding の展開（`plans-kata-findings.ts`）・dashboard など多くの箇所で project root からの相対パスとして使われ、読み手ごとに `<repo>:<path>` の解決を足すと漏れが出やすい。書き換え後の `path` は、`repos` で宣言した `path` を起点にした project root からの相対パス（例: `../specdojo-cli/docs/ja/specdojo/samples/bdd-sample.yaml`）で、grade が repo の文書を記録するときの形と同じになる。
- 道具の変更: `planRepoPathRewrite` が `repos` の宣言を受け取り、移す結果ごとに `pathFrom`・`pathTo` を持つ。`repos` で宣言していない repo の結果は、`path` を作れないため移さず `skipped` に出す。`grade/results/<repo>/` に移し終えていて本文の `path` が古い形の結果（PJR-GH64 より前の道具で移したもの）は、その場で `path` だけを直す。`--dry-run` の出力に `gradeResultPathRewrites`（本文の `path` を書き換える件数）と各結果の `pathFrom`・`pathTo` を足した。`gradeResultMoves` は実際に移す件数だけを数える。
- テスト（完了条件 2・3）: `tests/src/catalog/rewrite-repo-paths-grade.test.ts` を足した。一時ディレクトリに `specdojo-specdojo` と `specdojo-cli` を作り、`specdojo.bdd-sample.yaml` の結果を移した後に `gradeResultPathForDocument`・`readGradeResult`・`validateGradeResult` で読めること、件数・`content_hash`・ほかの項目（`evidence_baseline.refs[].path` を含む）が変わらないこと、2 回目が 0 件であること、移し終えた結果の修復、`repos` 未宣言の扱いを確かめる。本文の `path` の書き換えを止めた状態で流すと 3 件が落ち（`grade result path=docs/ja/specdojo/samples/bdd-sample.yaml` の不一致など）、戻すと 5 件とも通ることを確かめた。既存の `rewrite-repo-paths.test.ts` は新しい引数に合わせた。
- カタログの計画（完了条件 4・SOL-04）: 対象外とした。計画の `inputs[].path`・`template.path` は判定したときに読んだ入力の記録で、計画からカタログを作る `catalog scaffold` と `catalog plan validate` はこれらのパスを開かない。書き換えると当時の判定根拠の記録が変わるため、履歴として残す。コマンドリファレンスに書いた。
- prj-0001 への `--dry-run`（完了条件 5、`--map` は PJR-8FC9 と同じ 5 つ）: 今の設定（`repos` 未宣言）では、カタログ 22 ファイル・270 件の書き換え、grade の結果の移動 0 件、`skipped` 427 件（すべて `repository "cli" is not declared in repos`）。`repos` を `cli=../specdojo-cli`・`vscode=../specdojo-vscode` と仮に置いて計画だけを作ると（ファイルは変えない）、移動 427 件・本文の `path` の書き換え 427 件・`skipped` 0 件で、`specdojo.bdd-sample.yaml` は `cli/` へ移り `path` が `../specdojo-cli/docs/ja/specdojo/samples/bdd-sample.yaml` になる。prj-0001 の記録は変えていない。
- 文書（完了条件 6）: [[specdojo:command-reference|CLIコマンドリファレンス]] と [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]] の「リポジトリを分けるときのカタログと grade の結果」を更新した。
- 残課題: PJR-S3PZ で当てる前に、prj-0001 の設定へ `repos`（`cli` の `path`）を宣言する必要がある（宣言しないと grade の結果は移らない）。`repos` の `path` の値は S3PZ で確定させる。`npm test` の全件などの検証は親の runner の結果を正とする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-8fc9-catalog-repo-path-rewrite]]（道具を作った項目）
- [[prj-0001:pjr-s3pz-move-to-split-repos]]（当てる項目）
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]]
