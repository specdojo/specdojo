---
specdojo:
  id: prj-0001:pjr-8fc9-catalog-repo-path-rewrite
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
  registered_at: "2026-12-06T22:16:54Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-06T23:06:10Z"
  conclusion: specdojo catalog rewrite-repo-paths を作った。prj-0001 への --dry-run はカタログ 22 ファイル・270 件の書き換えと grade の結果 427 件の移動、skipped 0 件。2 回目は 0 件（テストで確認）。当てるのは PJR-S3PZ
  derived_from:
    - PJR-R2R4
---

# PJR-8FC9 カタログのプロダクト文書のパスを repo 付きへ変える道具を作る

## 1. 概要

PJR-R2R4 の監査 STR-01 への対応。移す日に、prj-0001 の成果物カタログのプロダクト文書のパスと grade の結果の置き場を、分けた後の形へ一度で変えられる道具を作る。道具を作るだけで、prj-0001 の記録にはまだ当てない（当てるのは PJR-S3PZ）。

## 2. 入力

- 利用者が 2026-12-07 に、R2R4 の仕分けの B2 として起票を承認した（担当 DEV・期限 12/8）

## 3. 完了条件

1. カタログ（`dct-*.yaml`）の `base_path`・`path`・`trash` のパス・`evidence_refs[].path` のうち、指定した接頭辞（例: `/docs/ja/product/`・`/docs/ja/specdojo/`・`packages/vscode-specdojo/`）に当たるものを、`repos` の名前付きの `<repo>:<path>` 形式（例: `cli:docs/ja/product/...`、`vscode:src/extension.ts`）へ書き換える処理がある。対応表は引数か設定で渡し、`cli`・`vscode` を決め打ちしない。
2. `execution/grade/results/` 直下の、本体の成果物（product・kata）の評価の結果を `grade/results/<repo>/` へ移し、1 行目の `$schema=` の相対の階層を直す処理がある。
3. `specdojo` のコマンドとして入口があり（名前・置き場は既存のコマンド体系に合わせて選び、理由を対応結果に書く）、`--dry-run` で書き換え・移動の件数と対象を出す。2 回目の実行は 0 件になる（冪等）。
4. 単体テストで、書き換え・移動・冪等・対象外のパスを変えないこと・未知の接頭辞の扱いを確かめる。
5. prj-0001 に `--dry-run` を流した件数（カタログ 21 ファイル前後・grade の結果 427 件前後の見込み）を対応結果に書く。prj-0001 の記録そのものは変えない。
6. コマンドリファレンスと、移すときの手順を書くガイド（記録の移行の箇所など、適切な 1 か所）に使い方を書く。
7. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                                                  | 担当 | 状態 | メモ                                                                      |
| --- | --------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 書き換え・移動の処理を `src/catalog/rewrite-repo-paths.ts` に実装する | DEV  | done | 対応表は `--map <prefix>=<repo>[:<replacement>]`。repo 名は決め打ちしない |
| 2   | `catalog rewrite-repo-paths` を登録し、`--dry-run` と冪等を持たせる   | DEV  | done | 2 回目は 0 件になることをテストで確認                                     |
| 3   | 単体テストを `tests/src/catalog/rewrite-repo-paths.test.ts` に書く    | DEV  | done | 10 件通過                                                                 |
| 4   | prj-0001 に `--dry-run` を流して件数を確かめる                        | DEV  | done | 記録は変更していない                                                      |
| 5   | コマンドリファレンスと記録の移行のガイドに使い方を書く                | DEV  | done | 後述                                                                      |
| 6   | `npm test` の全件                                                     | 親   | open | 親の検証で確かめる。executor は流さない                                   |

## 5. 対応結果

- 入口は `specdojo catalog rewrite-repo-paths`。リポジトリ分割は成果物カタログのパスを直す作業であり、対応表を引数で受ける一度きりの道具のため、カタログを扱う `catalog` の下に置いた。版を上げるたびに流す `migrate-records.js` の段には加えていない。
- カタログの `base_path`・`path`・`trash`・`trash_path`（`evidence_refs[].path` を含む）の接頭辞に当たる値を `<repo>:<path>` へ書き換える。`execution/grade/results/` 直下の結果は、`path` が対応表に当たるものを `grade/results/<repo>/` へ移し、1 行目の `$schema=` を 1 階層深くする。対応表外のパスと、すでに修飾された値は変えない。対応表にない `<name>:` の接頭辞は変えず、`skipped` に出す。移す先が既にあれば何も変えず終了コード 1 で止まる。stage と commit はしない。
- prj-0001 への `--dry-run`（`--map /docs/ja/product/=cli --map /docs/ja/specdojo/=cli --map docs/specdojo/=cli --map src/=cli --map packages/vscode-specdojo/=vscode:`）は、カタログ 22 ファイル・270 件の書き換え、grade の結果 427 件の移動、`skipped` 0 件だった。prj-0001 の記録は変えていない。
- 使い方は [[specdojo:command-reference|CLIコマンドリファレンス]] の `catalog` と、[[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]] の「既存記録の移行」の末尾に書いた。
- 検証は `npm run typecheck`・`npm run lint:ts`（エラー 0）・関連の単体テスト（879 件）が通った。
- 残課題: 結果ファイル内の `path:` の値は書き換えていない（完了条件の範囲外）。S3PZ で当てるときに、移した後の `path:` を repo 付きにするかを決める。`--map` の値は S3PZ で確定させる。

## 6. 関連ドキュメント

- `PJR-R2R4`（監査 STR-01）。移行の適用は `PJR-S3PZ`。
