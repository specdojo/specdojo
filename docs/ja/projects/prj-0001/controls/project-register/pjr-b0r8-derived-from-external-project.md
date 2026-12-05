---
specdojo:
  id: prj-0001:pjr-b0r8-derived-from-external-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T13:47:02Z"
  due_on: "2026-12-17"
---

# PJR-B0R8 derived_from が external_projects の project の項目を確かめられず、register build が止まる

## 1. 課題内容

src/register/derivation.ts の derived_from の確認は config.projects の project しか見ないため、prj-0001 を external_projects にした prj-0002 の設定では、prj-0001 の項目を --from で指す個票があると register build が止まる

## 2. 入力

- 由来: prj-0002 の PJR-7QR8（prj-0002 の develop の設定を、`current_project` を prj-0002 にし prj-0001 を `external_projects` として宣言する形に直す、期限 12/17）を feature ブランチで試しに当てた（2026-12-05、prj-0001 の develop 1ba752cc68 を取り込んだ後）。
- 試しに当てた設定: 共有の設定で `current_project` を prj-0002 にし、projects.prj-0001 を外し、`external_projects.prj-0001`（`project_id` prj-0001、path ../specdojo-prj-0001）を足した。linked worktree の手元の設定で `external_projects.prj-0001.path` を . にした。QX7H の手元の設定の重ね合わせと、BPYT の hook の --all-projects は期待どおり動き、--project を付けないときは prj-0002 を相手に動いた。
- register build --project prj-0002 が exit 1 で止まった。Invalid register item files として、`derived_from` で prj-0001 の項目を指す 5 件（pjr-7mb3・pjr-9gb9・pjr-jj3g・pjr-ns33・pjr-vjk8）が「Cannot verify `derived_from` item: unknown project prj-0001」になった。configuredItemIds は config.projects[projectId] が無いと例外を投げ、`external_projects` を見ない。
- 直し方（`external_projects` の project の登録簿を相手のリポジトリやブランチから確かめる、確かめられないときは警告にする、など）は prj-0001 で決める。prj-0002 の 7QR8 は、これが prj-0002 の develop に入るまで設定を反映しない。試しに当てた設定は元に戻した。

## 3. 影響範囲

| 観点         | 影響                                                                                                                               |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `src/register/derivation.ts` の `derived_from` の確かめ（`configuredItemIds`）と、それを使う `register build`・`register add` など |
| スケジュール | 期限 12/17。prj-0002 の PJR-7QR8（Windows の端末での試験の前提）がこれを待つため、v0.14.0 に含める                                 |
| コスト       | 外部の project の登録簿の読み方の追加と、統合テスト                                                                                |
| 品質         | prj-0001 を `external_projects` にした設定でも、`--from prj-0001:PJR-XXXX` を持つ個票で `register build` が止まらない              |
| 関係者       | DEV、prj-0002 のオーケストレーター                                                                                                 |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                            |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `src/register/derivation.ts` の `configuredItemIds` が `config.projects` だけを見て、`external_projects` の project では「unknown project」で例外を投げる                                       |
| 対応策   | 利用者の判断（2026-12-05）: `external_projects` の project は、宣言した置き場（`path`、手元の設定の差し替えを含む）のリポジトリの登録簿で項目を確かめる。確かめられないときは止めずに警告にする |
| 依存事項 | なし                                                                                                                                                                                            |
| 完了条件 | 下の一覧                                                                                                                                                                                        |

完了条件:

- `derived_from` が `external_projects` の alias または `project_id` の project を指すとき、その置き場のリポジトリの設定から登録簿の置き場を求め、個票の ID を集めて確かめる。置き場の解決は、外部の project への `register add` と同じ共通の解決（手元の設定の `path` の差し替えを含む）を使う。相手が登録簿の専用ブランチ（`sync`）を有効にしているときに、どのブランチ・作業ツリーの個票を見るかを決め、理由を書く。
- 置き場のリポジトリが手元に無い、相手の設定が読めない、などで確かめられないときは、`register build` を止めずに警告（どの項目の、どの `derived_from` を確かめられなかったか）を出す。項目が見つからないとき（確かめられたが無いとき）は、今までどおり誤りにする。
- 統合テストで、prj-0002 の PJR-7QR8 と同じ形の設定（`current_project` が prj-0002、prj-0001 は `external_projects`、linked worktree の手元の設定で `path` を差し替え）で、`--from prj-0001:PJR-XXXX` を持つ個票があっても `register build --project prj-0002` が通ること、無い ID は誤りになること、置き場が無いときは警告で通ることを確かめる。今の `config.projects` の別の project を指す場合の動きは変わらないことも確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
