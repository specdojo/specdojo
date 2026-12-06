---
specdojo:
  id: prj-0001:pjr-dk3q-split-product-repository
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-06T00:00:57Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-06T04:44:28Z"
  conclusion: "案 E: specdojo/specdojo を残して archive にし、specdojo-cli（プロダクト）と specdojo-specdojo（プロジェクト）を履歴なしで新しく作って v0.15.0 に組み込む。拡張は後の段階で分ける"
---

# PJR-DK3Q npm で配る部分をプロダクトリポジトリ（specdojo-cli）に分け、今のリポジトリをプロジェクトリポジトリにするか

## 1. 背景

今のリポジトリは、prj-0001 のプロジェクトリポジトリと、specdojo のプロダクトリポジトリ（npm のリリース）を兼ねている。main がリリースのブランチのため、prj-0002 は別の統合ブランチ（`project/prj-0002/develop`）に分かれ、main からの取り込みだけを受けている。その結果、prj-0002 のブランチに古い prj-0001 の写しが残り、共有の設定（`.specdojo/specdojo.config.json`）がブランチごとに違い、main を取り込むたびに衝突しうる。2026-12-05〜06 の PJR-FWBW・PJR-B0R8・PJR-7QR8 はこの同居から起きた。

## 2. 入力

- 利用者の判断（2026-12-06）: 恒久対策として、npm で配る部分を specdojo-cli としてリポジトリを分ける方向で decision を起票する。担当は ARC、期限は 12/24
- きっかけ（2026-12-05〜06）: prj-0002 の develop には main から取り込んだ古い prj-0001 の写し（18,000 ファイルほど）が残り、PJR-FWBW（止まった run の記録の検査）・PJR-B0R8（`derived_from` が外部の project を確かめられない）・PJR-7QR8（prj-0002 を主にする設定）・共有の設定のブランチごとの違いと main の取り込みの衝突が起きた。main には prj-0001 だけが入り、prj-0002 の develop は main に merge されていない
- オーケストレーターの整理: 原因はプロジェクトリポジトリとプロダクトリポジトリの同居で、main がリリースのブランチのため project ごとに統合ブランチが分かれていること。SpecDojo の構成（1 つのプロジェクトリポジトリが複数の project と複数のプロダクトリポジトリ repos を管理する）そのものの無理ではない
- 比べる案: A 今のまま（prj-0002 の運用メモに「main の取り込みでは設定を prj-0002 側から採る」と書く）。C prj-0002 だけを別のリポジトリに移す。D 同居のまま `current_project` をブランチの名前（project/`<id>`/…）から決め、統合ブランチでない project を検査・生成から外し、そのディレクトリへの commit を止める。E 配る部分を specdojo-cli に分け、今のリポジトリをプロジェクトリポジトリにして prj-0001・prj-0002 を 1 つの develop に並べる（恒久対策の第一候補）
- E の分け方の案: specdojo-cli に src・tests・tools・templates・`packages/*`・配る型と文書（docs/ja/specdojo・docs/en/specdojo・docs/specdojo/schemas）・CHANGELOG.md・package.json。プロジェクトリポジトリに docs/ja/projects/prj-0001・prj-0002 と製品の設計書（docs/ja/product）。specdojo-cli は prj-0001 の repos の 1 つ
- 利用者の当面の運用: 移すまでの間は A か D でしのぐ。段階は、decision で形と移し方を決める → 別のリポジトリを相手にした run・grade・文書サイトの組み立てを小さく試す → 移す

## 3. 検討した選択肢

| 案  | 内容                                                                                                                                                                                                                                                                                   | 利点                                                                                                                                                                                                      | 欠点                                                                                                                             |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| A   | 今のまま。prj-0002 の運用メモに、main の取り込みでは設定を prj-0002 側から採ると書く                                                                                                                                                                                                   | 手間が無い                                                                                                                                                                                                | 古い写しと設定の食い違いが残る                                                                                                   |
| C   | prj-0002 だけを別のリポジトリに移す                                                                                                                                                                                                                                                    | 古い写しと設定の衝突が無くなる。prj-0002 が npm の specdojo を使う利用者のリポジトリになる                                                                                                                | prj-0001 の同居は残る。履歴の切り出しと CI・文書サイトの付け替えが要る                                                           |
| D   | 同居のまま、`current_project` をブランチの名前から決め、統合ブランチでない project を検査・生成から外し、そのディレクトリへの commit を止める                                                                                                                                          | 1 つの設定で回せる。同居の形を SpecDojo の機能として支える                                                                                                                                                | CLI の改修が要る。古い写しは残る                                                                                                 |
| E   | 今の `specdojo/specdojo` は残して移した後に archive にし、プロダクトリポジトリ `specdojo-cli` とプロジェクトリポジトリ `specdojo-specdojo` を新しく作って移す。prj-0001・prj-0002 は `specdojo-specdojo` の 1 つの develop に並べ、`specdojo-cli` は prj-0001 の `repos` の 1 つにする | 原因が根から無くなる。SpecDojo の勧める構成を自分で使う。古い名前を作り直さないので、公開済みの npm（〜0.14.0）のリンクと既存の clone が壊れない。`specdojo-cli` を実行の記録の混じらない状態で始められる | 移す範囲が広い（配る型と文書の置き場、実装の run と親の検証、hook と CI、文書サイト、公開の設定）。今の履歴は archive の側で引く |

E で決める点: 配る型と文書（`docs/ja/specdojo` など）を成果物として別のリポジトリから grade・review できるか（`<repo>:<path>`）、`src` を直す run をプロダクトリポジトリを対象に流す形と親の検証の置き場、hook と workflow の振り分け、文書サイトの組み立て、履歴の残し方（`git filter-repo` で切り出すか、新しく始めるか）、移す時期と移すまでのしのぎ方（A か D）。

E で分ける範囲と進め方（2026-12-06、利用者の指示で整理）:

- specdojo-cli には、CLI（`specdojo`）・`@specdojo/docs-lint`・`@specdojo/docs-site`・配る型・CLI の文書（`docs/ja/specdojo`）を一緒に置く。CLI の検査（`lint:md`・`lint:fm`）が docs-lint に依存し、文書の規約（frontmatter・wikilink・doc id）を CLI と docs-site の両方が前提にし、`tools/release/publish.mjs` が 3 つを同時に公開しているため。
- VS Code の拡張（`vscode-specdojo`）は別のリポジトリに分けるが、CLI を分ける時期とは揃えず後の段階にする。拡張は CLI の生成する `.specdojo/doc-index.json` を読むだけでコードの依存が無く、公開先（VS Code Marketplace）と依存の制約（`@types/vscode`・`@vscode/vsce`）も別のため。分ける前に `doc-index.json` の形を schema にして版を管理する。
- 時期は v0.20.0（普及の公開の目標）の前とする。PJR-PEZN（2026-12-01、プロジェクトの文書を v0.20.0 の前にプロジェクトリポジトリへ移す）の決定に沿い、PEZN の移行の前の todo の案 B〜G をこの構成に合わせて進める（A は PJR-KGZY で済み）。
- 名前の入れ替え（今のリポジトリを改名し、古い名前で作り直す）は採らない。GitHub は古い名前で新しいリポジトリを作ると改名の転送を止めるため、公開済みの npm の `repository`・`bugs` と既存の clone が別のリポジトリを指す。
- `specdojo-cli` は履歴なしで新しく始め、最初の commit に移した元（`specdojo/specdojo` の SHA）を書く。`specdojo-specdojo` も新しく始める（登録簿と実行の記録はファイルとして移るため、履歴が無くても内容は失われない）。
- 手で設定し直すもの: npm の trusted publishing の信頼する先（3 パッケージ）、GitHub Pages の公開元と `specdojo.org` の独自ドメイン、branch の保護・secrets・Dependabot・code scanning・必須のチェック、`package.json` の `repository`・`bugs`（0.15 以降の版で反映）、利用する project の設定にある今のリポジトリへの参照（PJR-XDAY の移行のお知らせで伝える）。
- 2026-12-06 時点で今のリポジトリは star・fork・開いている issue が 0 のため、移す手間はほぼ無い。

- 名前は、ドキュメント構成ガイドの別リポジトリ構成の例（プロダクト `app1` に対してプロジェクトリポジトリ `app1-specdojo`）に合わせ、プロダクト名 `specdojo`（npm のパッケージ名）に `-specdojo` を付けて `specdojo-specdojo` とする。プロダクトのリポジトリは `specdojo` の名前を archive に残すため `specdojo-cli` とする（2026-12-06、利用者の判断）。

## 4. 決定内容

案 E を採る。今の `specdojo/specdojo` は残し、プロダクトリポジトリ `specdojo-cli` とプロジェクトリポジトリ `specdojo-specdojo` を新しく作って移す。

- `specdojo-cli` には CLI（`specdojo`）・`@specdojo/docs-lint`・`@specdojo/docs-site`・配る型・CLI の文書（`docs/ja/specdojo`）・CI・公開の workflow を置き、履歴なしで始める。最初の commit に移した元の SHA を書く。
- `specdojo-specdojo` には prj-0001・prj-0002 の文書と記録を 1 つの develop に並べて置き、履歴なしで始める。prj-0001 の `repos` に `specdojo-cli` を宣言する。
- 移した後、`specdojo/specdojo` は archive にし、README に移り先を書く。
- VS Code の拡張（`vscode-specdojo`）も、この移行と一緒に `specdojo-vscode` へ分ける（`repos` の名前は `vscode`）。前提の `.specdojo/doc-index.json` の schema は PJR-19VW でできた（2026-12-06、利用者の決定。当初は後の段階で分けるとしていた）。
- 時期は v0.15.0 に組み込む（2026-12-06、利用者の決定。当初は v0.20.0 の前としていた）。B〜G の todo の期限は 12/17 とする。それまでのしのぎは案 A（prj-0002 は main の取り込みで設定を prj-0002 側から採る）とする。

- npm のパッケージ名は `specdojo` のまま変えない。導入前の `npx specdojo init`・`npx specdojo@<版> update` が名前で取りに行くこと、利用する側の依存と `specdojo update` の移行の手間、付属品を `@specdojo/*` に置く今の形が広く使われる形であることによる（2026-12-06、利用者の決定）。リポジトリ名 `specdojo-cli` とは別に決め、`package.json` の `repository` を `specdojo-cli` へ向ける。

- `specdojo-cli` のブランチは git flow を軽くした形で管理する。`main`（公開した版）・`develop`（1 本）・`feature/<project-id>/<topic>`・`exec/*` を使い、公開後の急ぎの修正だけ `hotfix/*` を切る。`release/*` は使わず、`develop` から `main` へ取り込んで版を付ける。push の範囲と規範（ブランチの標準）の更新は PEZN E で行う（2026-12-06、利用者の決定）。

## 5. 採択理由

- 原因（プロダクトとプロジェクトの文書が同じリポジトリに同居し、main に prj-0001 だけが入り、prj-0002 の develop に prj-0001 の古い写しと別の設定が残る）を根から無くせる。SpecDojo が既定とする別リポジトリ構成を自分で使える。
- 古い名前を作り直さないため、公開済みの npm（〜0.14.0）の `repository`・`bugs` と既存の clone が壊れない（GitHub は古い名前で新しいリポジトリを作ると改名の転送を止める）。
- `specdojo-cli` を実行の記録の混じらない状態で始められる。過去の履歴は archive の側で引ける。
- docs-lint・docs-site は CLI の検査・文書の規約・同時の公開でつながるため CLI と一緒に置く。拡張は CLI とのコードの依存が無く、公開先と依存の制約も別のため後で分けられる。
- PJR-PEZN（2026-12-01）の「プロジェクトの文書を v0.20.0 の前にプロジェクトリポジトリへ移す」決定と向きが合う。2026-12-06 時点で今のリポジトリは star・fork・開いている issue が 0 で、移す手間が小さい。

## 6. 承認

| 項目     | 内容                                                                         |
| -------- | ---------------------------------------------------------------------------- |
| 決定者   | indie                                                                        |
| 決定日   | 2026-12-06                                                                   |
| 承認方式 | commit                                                                       |
| 証跡     | オーケストレーターとの対話での承認（2026-12-06）と、本項目の close の commit |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。本決定は今のリポジトリを残して移すため戻せる。

## 7. 影響範囲とフォローアップ

| 項目       | 内容                                                                                                                                                  |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 影響範囲   | リポジトリの構成、CI・hook・公開の workflow、文書サイト、npm の trusted publishing、`package.json` の `repository`・`bugs`、利用する project の参照先 |
| 必要な対応 | PJR-PEZN の移行の前の todo の案 B〜G をこの構成に合わせて起票して進める（A は PJR-KGZY で済み）。利用する project への周知は PJR-XDAY の仕組みで行う  |
| 追跡先     | PJR-PEZN の案 B〜G から起票する todo（起票後にここへ足す）、PJR-XDAY                                                                                  |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
