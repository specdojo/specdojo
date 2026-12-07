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
    - PJR-QY7M
    - PJR-CVP6
    - PJR-R2R4
    - PJR-3EYP
    - PJR-AV74
    - PJR-8FC9
    - PJR-AR0N
    - PJR-GYVS
    - PJR-6MVW
    - PJR-BNMA
    - PJR-T9ZS
    - PJR-GH64
    - PJR-G67A
    - PJR-VNK4
---

# PJR-S3PZ prj-0001・prj-0002 を specdojo-specdojo へ、CLI を specdojo-cli へ実際に移す

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 G: prj-0001・prj-0002 を specdojo-specdojo へ、CLI を specdojo-cli へ実際に移す

## 2. 入力

- PJR-PEZN の移行の前の todo の案 G を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した
- 利用者の決定（2026-12-06）: プロダクトリポジトリの名前は specdojo-cli のまま（specdojo-core にしない）。repos の名前は cli とし、repos の名前はリポジトリ名から specdojo- を除いたものにする規則とする（後で分ける拡張は specdojo-vscode → vscode）。E・F の案の core は cli に読み替える
- 利用者の決定（2026-12-06）: docs/ja/product は specdojo-cli に置く。specdojo-lp の文書を文書サイトに出し続けるかは、移した後に決める。GitHub のリポジトリ specdojo/specdojo-cli と specdojo/specdojo-specdojo は利用者が作る
- 利用者の決定（2026-12-06）: 実装者は specdojo-orchestrator（会話の中で手順に沿って進める）。移す前に PJR-G2CC・PJR-NKM7 で記録の置き場と名前をそろえ、昔の長いパスの実行記録 230 件は改名せず Windows 向けの注意書き（core.longpaths か WSL）を書く。移すのは 2026-12-07 の午後か 12-08
- 利用者の決定（2026-12-06）: VS Code の拡張も specdojo-vscode へ分ける（repos の名前は vscode、リポジトリは利用者が作る）。分ける前に PJR-R2R4 で見落としを洗い出す。移すのは 12/8 になってよい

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

| No  | 作業                                                                                                                                                                                                                                                                                                                                                                                                                              | 担当                          | 状態 | メモ                                                                                   |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 移す前の項目（PJR-G2CC・PJR-NKM7・PJR-4N8Z）を close し、記録の移行の道具を元の作業ツリーで流して commit する（`--dry-run` の後に本番、`exec validate --records-only` を通す）                                                                                                                                                                                                                                                    | specdojo-orchestrator         | done | 実行記録・event・trials・Job の状態・reports などを最終の置き場へ。archive を trash へ |
| 2   | 残る feature ブランチ 2 件・exec の worktree 1 件・review の項目の扱いを決め、片付ける                                                                                                                                                                                                                                                                                                                                            | specdojo-orchestrator         | done | 利用者に案を示して決める                                                               |
| 3   | 2 つのリポジトリの下書き（`staging/specdojo-cli`・`staging/specdojo-specdojo`）を develop の今の状態から作り、設定の案を別の commit で当て、全件のテスト・文書サイト・照合を流す                                                                                                                                                                                                                                                  | specdojo-orchestrator         | open | 手元だけ。公開しない                                                                   |
| 4   | 止める: cron（`/etc/cron.d/specdojo-routine`）・exec run・queue を止め、専用ブランチを develop に取り込み、develop を push する                                                                                                                                                                                                                                                                                                   | specdojo-orchestrator         | open | cron を止めるのは利用者の承認の後                                                      |
| 5   | 止めた時点の develop から下書きを作り直し、元と下書きの tree・文書 ID・event・実行記録の件数を照合した表を対応結果に残す                                                                                                                                                                                                                                                                                                          | specdojo-orchestrator         | open | 最初の commit に元の SHA を書く                                                        |
| 6   | 保護された設定の差分（2 つのリポジトリの設定・名簿・exec-defaults・lefthook・workflow・deploy.yml・オーケストレーターの指示の push の範囲、`repos` は `cli`）を示し、承認を得る                                                                                                                                                                                                                                                   | 利用者                        | open | WW5X・W008 の案                                                                        |
| 7   | GitHub に `specdojo/specdojo-cli`・`specdojo/specdojo-specdojo` を空で作り、下書きの `develop` を最初に push する                                                                                                                                                                                                                                                                                                                 | 利用者                        | open | 私の push の範囲の外                                                                   |
| 8   | 新しい側を `/workspaces/specdojo-workspace/specdojo-cli`・`specdojo-specdojo` に clone し、`npm ci`・build、登録簿の専用ブランチを初期化する                                                                                                                                                                                                                                                                                      | specdojo-orchestrator         | open |                                                                                        |
| 9   | 新しい側で、登録簿の記帳・`exec run --register`・`grade run` を 1 回ずつ通し、記帳の commit が `specdojo-cli` に入らないこと、文書サイトの stable・next の組み立てを確かめる                                                                                                                                                                                                                                                      | specdojo-orchestrator         | open | W008 から引き継いだ確かめ                                                              |
| 10  | 古い側への記帳を止め、cron を新しい側へ向け直し、オーケストレーターの運用メモと私のメモを新しいパスへ写す                                                                                                                                                                                                                                                                                                                         | specdojo-orchestrator         | open |                                                                                        |
| 11  | npm の trusted publishing を `specdojo-cli` の workflow に付け替え、v0.15.0 を出すときに Pages の独自ドメインを付け替えて `specdojo/specdojo` を archive にし、README に移り先を書く                                                                                                                                                                                                                                              | 利用者                        | open | 公開は利用者                                                                           |
| 12  | 戻し方を対応結果に書く（新しい側の増分を保全し、古い側の記帳と cron を戻す）。Windows で clone するときの注意（`core.longpaths` か WSL）を README に書く                                                                                                                                                                                                                                                                          | specdojo-orchestrator         | open | 昔の長いパスの実行記録 230 件は改名しない                                              |
| 13  | prj-0002 側と、`specdojo-specdojo` へ加わる日を合わせる                                                                                                                                                                                                                                                                                                                                                                           | specdojo-orchestrator         | open | prj-0002 の作業はしない                                                                |
| 14  | PJR-G67A で拡張のテスト 3 件を `packages/vscode-specdojo/test/` へ移した後は、`packages/vscode-specdojo/` をそのまま `specdojo-vscode` へ写し、拡張の `npm test`・lint・compile・package を通す                                                                                                                                                                                                                                   | specdojo-orchestrator         | open | PJR-AV74・PJR-AR0N の残課題。SOL-01 は PJR-G67A                                        |
| 15  | 移す前の項目（PJR-GH64・PJR-G67A）を close する                                                                                                                                                                                                                                                                                                                                                                                   | specdojo-orchestrator         | open | SOL-02・SOL-04・SOL-01・NEW-04                                                         |
| 16  | 振り分けを、ファイル単位の対象・対象外の一覧にする。追跡しているファイルだけを `git archive` で取り出す                                                                                                                                                                                                                                                                                                                           | specdojo-orchestrator         | open | NEW-02・STR-06・SEC-02・SEC-03・NEW-03                                                 |
| 17  | `specdojo-specdojo` の下書きに `package.json`・`.gitignore`・lefthook・workflow・agent の設定・README・LICENSE を置き、hook・`lint:md`・`exec run`・`grade run` を下書きの中で 1 回ずつ流す                                                                                                                                                                                                                                       | specdojo-orchestrator         | open | NEW-01・POL-03・BRK-07・NEW-12                                                         |
| 18  | prj-0001 の設定へ `repos` の `cli`・`vscode` を宣言してから、カタログと grade の結果に `catalog rewrite-repo-paths` を当て、代表の product・kata で grade の結果を読めることを確かめる（宣言しないと grade の結果 427 件は飛ばされる）                                                                                                                                                                                            | specdojo-orchestrator         | open | STR-01・SOL-02・SOL-04（PJR-GH64）                                                     |
| 19  | 設定の案（`index-config`・`.remarkrc`・`parent_validations`・`post_integration`・`specdojo-docs-lint` のサブコマンド）を作業 6 の差分に入れる。`commit_hook_skips` は cli の検査を `cli:typecheck` の形で指し、`lint-md-changed`・`lint-fm-changed` は project と cli の両方に置く（下書きで見つけた漏れ）                                                                                                                        | specdojo-orchestrator         | open | BRK-02〜04・PJR-T9ZS                                                                   |
| 20  | 文書サイトを `docs.specdojo.org`（base `/`）へ移し、URL を新しいリポジトリへ替える（文書サイトの設定・`repository`・README・拡張の `repository`、`site-channel.ts`・`NextChannelBanner.vue`・`deploy.yml`・`src/shared/specdojo-config.ts` など 25 か所）。古い `specdojo.github.io/specdojo/` には、古いリポジトリを archive する前に新しい URL への転送のページを置く。DNS の CNAME と Pages の独自ドメインの設定は利用者が行う | 利用者・specdojo-orchestrator | open | URL-01〜04・OTH-02。2026-12-07 に利用者が `docs.specdojo.org` を承認                   |
| 21  | CI を整える。全件を流す workflow を `specdojo-cli`・`specdojo-vscode` に置き、dependabot を分ける                                                                                                                                                                                                                                                                                                                                 | specdojo-orchestrator         | open | POL-01・POL-04                                                                         |
| 22  | Job・routine の定義と devcontainer の固定パスを、新しい置き場に合わせる                                                                                                                                                                                                                                                                                                                                                           | specdojo-orchestrator         | open | BRK-05・BRK-06                                                                         |
| 23  | リリースの道具と skill を `specdojo-cli` 前提にし、新しいリポジトリでの最初のタグと文書サイトの公開の順番を決める                                                                                                                                                                                                                                                                                                                 | specdojo-orchestrator         | open | STR-04・SOL-05                                                                         |
| 24  | GitHub の設定（ブランチの保護・Pages・trusted publishing・Marketplace）                                                                                                                                                                                                                                                                                                                                                           | 利用者                        | open | POL-07・URL-06                                                                         |
| 25  | 個人の情報（PJR-EX5E のメールアドレス 1 か所、PJR-NV5T の個票・event・plan のホームのパス 7 か所）を `<メールアドレス>`・`/Users/<名前>/` に伏せ字にしてから下書きを作る                                                                                                                                                                                                                                                          | specdojo-orchestrator         | open | NEW-10。2026-12-07 に利用者が伏せ字を承認                                              |
| 26  | 移した後でよい低い指摘を、1 つの todo に起票する                                                                                                                                                                                                                                                                                                                                                                                  | specdojo-orchestrator         | open | NAM-08・NAM-10・URL-05・POL-05・OTH-04・STR-05・NEW-05〜09・NEW-11・SOL-03・SOL-06     |
| 27  | 作業 7 の前に、作業 16・17 で完成させた下書きを Fable と sol で監査する。観点は、初めて使う人（clone から README のとおりに導入できるか）・公開と配布（tarball・VSIX の中身、リリースの試し）・運用（記帳・`exec run`・`grade run`・cron・hook）・戻し方・混入（伏せ字・手元の設定・秘密）。指摘を直してから作業 7 へ進む                                                                                                         | specdojo-orchestrator         | open | 2026-12-07 に利用者が承認。sol は codex の枠を確かめてから流す                         |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
