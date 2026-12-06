---
specdojo:
  id: prj-0001:pjr-dk3q-split-product-repository
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-06T00:00:57Z"
  due_on: "2026-12-24"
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

| 案  | 内容                                                                                                                                                                    | 利点                                                                                       | 欠点                                                                                        |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| A   | 今のまま。prj-0002 の運用メモに、main の取り込みでは設定を prj-0002 側から採ると書く                                                                                    | 手間が無い                                                                                 | 古い写しと設定の食い違いが残る                                                              |
| C   | prj-0002 だけを別のリポジトリに移す                                                                                                                                     | 古い写しと設定の衝突が無くなる。prj-0002 が npm の specdojo を使う利用者のリポジトリになる | prj-0001 の同居は残る。履歴の切り出しと CI・文書サイトの付け替えが要る                      |
| D   | 同居のまま、`current_project` をブランチの名前から決め、統合ブランチでない project を検査・生成から外し、そのディレクトリへの commit を止める                           | 1 つの設定で回せる。同居の形を SpecDojo の機能として支える                                 | CLI の改修が要る。古い写しは残る                                                            |
| E   | 配る部分を specdojo-cli に分け、今のリポジトリをプロジェクトリポジトリにして prj-0001・prj-0002 を 1 つの develop に並べる。specdojo-cli は prj-0001 の `repos` の 1 つ | 原因が根から無くなる。SpecDojo の勧める構成を自分で使う                                    | 移す範囲が広い（配る型と文書の置き場、実装の run と親の検証、hook と CI、文書サイト、履歴） |

E で決める点: 配る型と文書（`docs/ja/specdojo` など）を成果物として別のリポジトリから grade・review できるか（`<repo>:<path>`）、`src` を直す run をプロダクトリポジトリを対象に流す形と親の検証の置き場、hook と workflow の振り分け、文書サイトの組み立て、履歴の残し方（`git filter-repo` で切り出すか、新しく始めるか）、移す時期と移すまでのしのぎ方（A か D）。

E で分ける範囲（2026-12-06、利用者の指示で整理）:

- specdojo-cli には、CLI（`specdojo`）・`@specdojo/docs-lint`・`@specdojo/docs-site`・配る型・CLI の文書（`docs/ja/specdojo`）を一緒に置く。CLI の検査（`lint:md`・`lint:fm`）が docs-lint に依存し、文書の規約（frontmatter・wikilink・doc id）を CLI と docs-site の両方が前提にし、`tools/release/publish.mjs` が 3 つを同時に公開しているため。
- VS Code の拡張（`vscode-specdojo`）は別のリポジトリに分けるが、CLI を分ける時期とは揃えず後の段階にする。拡張は CLI の生成する `.specdojo/doc-index.json` を読むだけでコードの依存が無く、公開先（VS Code Marketplace）と依存の制約（`@types/vscode`・`@vscode/vsce`）も別のため。分ける前に `doc-index.json` の形を schema にして版を管理する。

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
