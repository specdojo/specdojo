---
specdojo:
  id: prj-0001:pjr-b0r8-derived-from-external-project
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T13:47:02Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T14:07:10Z"
  conclusion: derived_from が external_projects の project を指すとき、宣言した置き場のリポジトリの登録簿で確かめ、確かめられないときは警告にした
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

### 5.1. 解決内容

- `src/register/derivation.ts` の `configuredItemIds` は、`config.projects` に無い project ID を `external_projects` の alias または `project_id` で探すようにした。見つかった場合は `externalItemIds` が相手の項目 ID を集める。`config.projects` の project の扱い（current は作業ツリー、別 project はローカルの統合ブランチ、ブランチが無ければ誤り）は変えていない。
- 置き場の解決は、外部の project への `register add` と同じ `requireExternalProjectRoot` を使う。`loadConfig` が重ねた手元の設定の `path` の差し替えも効く。linked worktree の `path: "."` は main の作業ツリーへ解決する。相手の設定は `loadConfig(<相手のルート>)` で読み、`projects[project_id]` から登録簿の置き場と `integration_branch` を求める。
- 見るブランチ: 相手の `integration_branch` を必ず読む。`sync`（または `register_sync`）が有効なときは、登録簿の専用ブランチ（`refs/heads/<branch>` と `refs/remotes/<remote>/<branch>`）も読み、あるものすべての ID を合わせる。理由は次のとおり。
  - 作業ツリーは読まない。相手のリポジトリがどのブランチを開いているか分からず、`path: "."` では呼び出し元の main の作業ツリー（別 project のブランチのこともある）になるため。
  - 専用ブランチも読む。`sync` を有効にした project では、起票はまず専用ブランチへ載り、統合ブランチへの取り込みはその後になる。統合ブランチだけを読むと、取り込み前の項目を指す `--from` が誤りになるため。
  - 専用ブランチの名前と remote は、`src/shared/register-branch.ts` に足した純粋関数 `registerSyncBranchName` で求める。`resolveSyncBranchTargets` の legacy の既定名もこの関数を使う。
- 確かめられないとき（相手のリポジトリが無い、設定が読めない、相手の設定に project が無い、登録簿の置き場が無い、読むブランチが 1 本も無い）は例外にせず、`WARN: <項目>: cannot verify derived_from <参照> in external project <id>: <理由>` を stderr に出して続ける。`register build` も `register add` / `update` も止まらない。確かめられて項目が無いときは、今までどおり `Derived-from item not found` で誤りにする。
- 統合テスト `tests/src/register/derivation-external.integration.test.ts` を足した。PJR-7QR8 と同じ形（`current_project` が prj-0002、prj-0001 は `external_projects` で `path` は `../specdojo-prj-0001`、linked worktree の手元の設定で `path` を `.` に差し替え）で、次の 4 件を確かめる。
  - `--from prj-0001:PJR-SRC1` の起票と `register build --project prj-0002` が通る。
  - 無い ID（`prj-0001:PJR-ZZZZ`）は、起票でも build でも誤りになる。
  - 手元の設定を外して置き場が無いときは、警告を出して build が通る。
  - 相手が `sync` を有効にしているとき、専用ブランチにしか無い項目も確かめられる。
- `config.projects` の別の project を指す場合の動きは変えていない。既存の `tests/src/register/cross-project.integration.test.ts`（`--from prj-0001:PJR-SRC1` を別 project の統合ブランチから確かめる）が通ることで確かめた。
- `docs/ja/specdojo/references/command-reference.md` の `register add --from` の説明に、`external_projects` の項目の確かめ方、読むブランチとその理由、警告の扱いを足した。

### 5.2. 確認結果

- 足した統合テスト 4 件は、修正を当てると通り、`src/register/derivation.ts` を元に戻すと 4 件とも落ちることを、この 1 ファイルだけを流して確かめた。関連する `cross-project.integration.test.ts`・`external-project.integration.test.ts` も通った。
- 変えた TS ファイルは `npx tsc --noEmit -p tsconfig.json`、`npx eslint`、`npx prettier --check` で問題なし。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run test:integration`・`npm run -s lint:md` は親の検証で流す。

### 5.3. 再発防止策

- `external_projects` を宣言した設定での `derived_from` の確かめ方を、統合テストで固定した。

### 5.4. 残課題

- `src/register/dependency.ts` の `depends_on` の確かめも `config.projects` しか見ず、`external_projects` の project を指すと `depends_on: unknown project` で止まる。この個票の範囲（`derived_from`）の外なので直していない。prj-0002 で `depends_on` が prj-0001 を指す個票があれば同じように止まるため、別の項目で扱うかどうかを決める。

### 5.5. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `register build` / `register add` / `register update` の `derived_from` の確かめで、`external_projects` の project（alias または `project_id`）の項目を、相手のリポジトリの統合ブランチと、`sync` が有効なら登録簿の専用ブランチから確かめるようにした。相手のリポジトリが無いなどで確かめられないときは、止めずに警告を出す（PJR-B0R8）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]: `register add --from` の説明を更新した。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: `derived_from` と `external_projects` の運用の前提。
