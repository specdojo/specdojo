---
specdojo:
  id: prj-0001:pjr-s3pz-move-to-split-repos
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: PM
  registered_at: "2026-12-06T06:31:51Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-DK3Q
  depends_on:
    - PJR-WAXV
    - PJR-2H8W
    - PJR-4GAB
    - PJR-WW5X
    - PJR-W008
    - PJR-FDSH
    - PJR-G2CC
    - PJR-NKM7
    - PJR-4N8Z
---

# PJR-S3PZ prj-0001・prj-0002 を specdojo-specdojo へ、CLI を specdojo-cli へ実際に移す

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 G: prj-0001・prj-0002 を specdojo-specdojo へ、CLI を specdojo-cli へ実際に移す

## 2. 入力

- PJR-PEZN の移行の前の todo の案 G を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した
- 利用者の決定（2026-12-06）: プロダクトリポジトリの名前は specdojo-cli のまま（specdojo-core にしない）。repos の名前は cli とし、repos の名前はリポジトリ名から specdojo- を除いたものにする規則とする（後で分ける拡張は specdojo-vscode → vscode）。E・F の案の core は cli に読み替える
- 利用者の決定（2026-12-06）: docs/ja/product は specdojo-cli に置く。specdojo-lp の文書を文書サイトに出し続けるかは、移した後に決める。GitHub のリポジトリ specdojo/specdojo-cli と specdojo/specdojo-specdojo は利用者が作る
- 利用者の決定（2026-12-06）: 実装者は specdojo-orchestrator（会話の中で手順に沿って進める）。移す前に PJR-G2CC・PJR-NKM7 で記録の置き場と名前をそろえ、昔の長いパスの実行記録 230 件は改名せず Windows 向けの注意書き（core.longpaths か WSL）を書く。移すのは 2026-12-07 の午後か 12-08

## 3. 完了条件

- 移す前に run・worktree・登録簿の同期を止め、元と新しい側のファイルの tree・文書の ID・event の件数を照合した記録を個票の対応結果に残す。
- `specdojo-cli` と `specdojo-specdojo` を履歴なしで作り、それぞれの最初の commit に移した元の SHA を書く。
- 新しい側で、登録簿の記帳・`exec run`・`grade run` がそれぞれ 1 回通る。
- 移した後、登録簿の記帳の commit が `specdojo-cli` に入らないことを確かめる。
- `specdojo/specdojo` を archive にし、README に移り先を書く。戻し方を個票の対応結果に残す。
- リポジトリの作成・push・npm の公開は利用者が行う。prj-0002 の作業はせず、prj-0002 側と移す日を合わせるところまでとする。
- PJR-W008 から引き継ぐ確かめ: 2 つのリポジトリの形で、`specdojo-cli` の文書サイトの stable と next を組み立て、ログに `[project-nav]` と新しい `[external-links]` の警告が無いこと、project の入口・個票・YAML・実行記録が `specdojo-specdojo` の URL に引けることを確かめる。`specdojo-cli` で `projects: {}` と `external_projects` だけの設定のまま `specdojo index build` が通ることも確かめる。
- PJR-WW5X・PJR-W008 の保護された設定の案（2 つのリポジトリの設定・agent の名簿・exec-defaults・lefthook・workflow・`deploy.yml`・オーケストレーターの指示の push の範囲）を、利用者の承認の後に反映する。`repos` の名前（案は `core`）、`docs/ja/product` を置くリポジトリ（案は `specdojo-cli`）、`specdojo-lp` の文書をサイトに出し続けるかは、反映の承認のときに利用者が決める。
- `npm test` 相当（test-unit・test-integration・typecheck）は、各リポジトリの親の検証または CI で確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
