---
specdojo:
  id: prj-0001:pjr-8fc9-catalog-repo-path-rewrite
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T22:16:54Z"
  due_on: "2026-12-08"
  block_reason: "executor reported incomplete: 移行ツールの実装と検証は未完了。個票・共通規約・運用メモを確認したが、成果物は変更していない。"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
