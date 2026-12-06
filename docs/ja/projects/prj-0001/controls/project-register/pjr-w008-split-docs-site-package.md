---
specdojo:
  id: prj-0001:pjr-w008-split-docs-site-package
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
  registered_at: "2026-12-06T06:31:37Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T09:28:18Z"
  conclusion: 文書サイトのプロジェクトの入口を手元に無い project では external_projects の相手の概要へ向け、specdojo-cli の形で個票・YAML・実行記録・入口が相手の URL に引けること、未 checkout の警告、配る文書のリンクの境界、npm pack の中身（型・schema が入り docs/ja/projects が入らない）、配布物だけの空リポジトリの init・記帳・参照をテストにした。2 つのリポジトリでの stable・next の組み立てと deploy.yml の反映は PJR-S3PZ の完了条件へ移した
  derived_from:
    - PJR-DK3Q
  depends_on:
    - PJR-WW5X
---

# PJR-W008 公開サイトと配布物を分けた形に合わせる

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 F: 公開サイトと配布物を分けた形に合わせる

## 2. 入力

- PJR-PEZN の移行の前の todo の案 F を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- 文書サイトが `specdojo-cli` 側の文書から stable と next を作れ、wikilink・相対リンク・YAML の表示・実行記録への URL が切れないことを確かめる。相手のリポジトリが checkout されていないときは警告を出す。
- `npm pack` で作る配布物に型と schema が入り、`docs/ja/projects` が入らないことをテストで確かめる。
- 空のリポジトリで `init` と登録簿の参照・記帳が通ることを確かめる。
- `npm test` が通る。
- コマンドリファレンスと構成のガイド（`docs/ja/specdojo/guides/`）の該当箇所を直す。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                                                                     | 担当 | 状態 | メモ                                                                                                                                                                                              |
| --- | ------------------------------------------------------------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | サイトの上のメニューのプロジェクトの入口を、手元の project の概要か、`external_projects` の相手の概要の URL へ向ける     | DEV  | done | `packages/docs-site/.vitepress/project-nav.ts`、`config.mts`。手元にも相手にも無ければ入口を出さず警告する                                                                                        |
| 2   | `specdojo-cli` の形のサイトで、個票・YAML・実行記録・入口が相手の URL に引け、相手の未 checkout を警告することを確かめる | DEV  | done | `tests/packages/docs-site/project-nav.test.ts`。設定の案 `tests/fixtures/project-docs/specdojo-cli.config.json` に `external_projects`（prj-0001・prj-0002）を足した                              |
| 3   | 配る文書から project の文書へのパスのリンクが無く、修飾付きの wikilink が宣言した project だけを指すことを確かめる       | DEV  | done | `tests/docs/specdojo/shipped-doc-links.test.ts`（`test:docs` に追加）                                                                                                                             |
| 4   | `npm pack` の配布物に型・schema・templates が入り、project とプロダクトの文書・設定が入らないことをテストで確かめる      | DEV  | done | `tests/package-distribution.integration.test.ts`                                                                                                                                                  |
| 5   | 配布物を展開して型の参照先にし、空のリポジトリで `init`・`register add`・`register history`・`kata show` を通す          | DEV  | done | 同上。`SPECDOJO_PACKAGE_ROOT` で展開した package だけを型の参照先にした                                                                                                                           |
| 6   | 構成のガイド・設定リファレンスを直す                                                                                     | DEV  | done | ドキュメント構成ガイドに「文書サイトと配布物の分担」、設定リファレンスの「リポジトリをまたぐ wikilink」に入口の扱い。コマンドリファレンスは該当する節が無いため変えていない（対応結果の据え置き） |
| 7   | `specdojo-cli` の公開の workflow（stable・next）の案を書く                                                               | DEV  | done | 対応結果の「公開の workflow の案」。workflow は保護された設定のため変えていない                                                                                                                   |
| 8   | `npm test` が通ることを確かめる                                                                                          | DEV  | open | executor の sandbox では親の検証を実行しない取り決めのため、親 runner の `test:unit`・`test:integration`・`test:docs` の結果で確かめる。手元では足したテストのファイルを通した                    |
| 9   | `specdojo-cli` から stable・next を実際に組み立て、リンクの警告を確かめる                                                | DEV  | open | 2 つのリポジトリがまだ無く、VitePress の全体のビルドは sandbox で流さないため、移行（PJR-S3PZ）で workflow を反映した後に確かめる                                                                 |

## 5. 対応結果

文書サイトの上のメニューのプロジェクトの入口を、手元に project の文書が無いとき `external_projects` の相手の概要へ向けるようにし、project の文書を持たない `specdojo-cli` の形のサイトで、個票・YAML・実行記録・入口が `specdojo-specdojo` の URL に引けること、相手が checkout されていないと警告することをテストで確かめた。配る文書が project の文書をパスで指さないこと、`npm pack` の配布物の中身、配布物だけで空のリポジトリの `init`・記帳・参照が通ることもテストにした。実際の stable・next の組み立ては移行（PJR-S3PZ）で確かめる（作業内容の 9）。

### 5.1. 実施内容

- 入口（`project-nav.ts`）: 手元の `docs/ja/projects/<id>/` がある project は doc index の `<id>:prj-overview` のページ（無ければ `/ja/projects/<id>/`）へ、手元に無く `external_projects` に `source_url` 付きで宣言した project は相手の索引の `<id>:prj-overview` の URL へ向ける。1 件ならリンク、2 件以上ならドロップダウン、0 件なら入口を出さない。これまでは project の文書が無くても prj-0001 の概要への固定リンクを出していた（PEZN R19）。
- `specdojo-cli` の設定の案: WW5X の `projects: {}` に、prj-0001・prj-0002 を `../specdojo-specdojo` と `source_url: https://github.com/specdojo/specdojo-specdojo/blob/develop` で引く `external_projects` を足した。schema の検査（`specdojo-config-schema.test.ts`）を通る。
- リンクの確かめ（`project-nav.test.ts`）: この設定の形で、個票の md、行番号付きの YAML（`#L3`）、実行記録の result が `specdojo-specdojo` の blob の URL へ、入口が両 project の概要へ引けること、相手が無いときに `[external-links] skip external project ... not found` と `[project-nav] skip external project ...` の警告を出し、リンクと入口を出さないことを確かめた。
- 配る文書の境界（`shipped-doc-links.test.ts`）: `docs/ja/specdojo`・`docs/en/specdojo`（テンプレートを除く）が `docs/<locale>/projects/` をパスで指さないこと、修飾の無い wikilink が product の文書の id、修飾付きは `specdojo:` か設定の案で宣言した project（prj-0001・prj-0002）だけであることを確かめる。今の文書はすべて通る（`prj-0001:pjr-27z9-codex-bwrap-proc-mount` は `external_projects` で引ける）。
- 配布物（`package-distribution.integration.test.ts`）: `npm pack --json --ignore-scripts` で tarball を作り、`pjr-rulebook`・日英の `pjr-index-template`・`templates/init-agent-members.yaml`・`docs/specdojo/schemas/v1/*.schema.yaml` の全件が入り、`docs/ja/projects/`・`docs/ja/product/`・`.specdojo/`・`src/`・`tests/`・`packages/` と、配る 3 つの文書のディレクトリの外の `docs/`、`generated/` が入らないことを確かめる。展開した package を `SPECDOJO_PACKAGE_ROOT` にして、空のリポジトリで `init --yes --provider none`・`register add`・`register history --json --id`・`kata show specdojo:pjr-rulebook`（本文が配布物のファイルと一致）・`kata status`（`referenced`）が通る。`dist` は prepack の build で作るため、このテストでは確かめない。

### 5.2. 公開の workflow の案

`deploy.yml` を `specdojo-cli` へ移すときに、次のように直す。workflow は保護された設定のため、反映は利用者の承認の後に移行（PJR-S3PZ）で行う。

- stable・next とも `specdojo-specdojo` の `develop` を `../specdojo-specdojo` に checkout し、そこで `npx specdojo index build` を流してからサイトを組み立てる。project の文書は版ごとに分けず、どちらの版も同じ `develop` を引く。
- prj-0002 の文書を `project/prj-0002/develop` から重ねる段と、設定を書き換える段、`project/prj-0001/develop` を作る段は外す（prj-0002 は `specdojo-specdojo` に入り、サイトは `external_projects` で引く）。
- `specdojo-lp` の product の文書を重ねる段は、prj-0002 の `repos` を通していたため、`specdojo-cli` のサイトでは使えない。LP の文書をサイトに出し続けるかは移行で決める。
- 公開のパスは `SPECDOJO_DOCS_BASE`・`SPECDOJO_DOCS_STABLE_URL` で `specdojo-cli` の Pages（独自ドメインを付けるならその URL）に合わせる。既定値（`/specdojo/`・`https://specdojo.github.io/specdojo/`）は変えていない。
- 組み立ての後、ログの `[external-links]`・`[project-nav]` の警告が無いことを確かめる段を足す。
- stable は `specdojo-cli` の `main` にある最新の `v*` のタグから作る。v0.14.0 までのタグは `specdojo-cli` に無いため、移した最初の版（v0.15.0）を付けるまで stable を作れない。移すまでは今の `specdojo/specdojo` の Pages を残す。

### 5.3. 据え置き・申し送り

- stable・next の実際の組み立ては、2 つのリポジトリができる移行（PJR-S3PZ）で確かめる（作業内容の 9）。今のリポジトリでの文書サイトの組み立て（`npm run docs:build`）は、統合の後にオーケストレーターが流して確かめる。`npm test` は親 runner の `test:unit`・`test:integration`・`test:docs` の結果で確かめる（作業内容の 8）。
- 利用者が移行（PJR-S3PZ）で決める事項: `docs/ja/product` を `specdojo-cli` に置く前提（次の _ASSUMPTION_）と、`deploy.yml` の変更案（「公開の workflow の案」）。
- _ASSUMPTION_: `docs/ja/product` は、ドキュメント構成ガイドの「プロダクト文書の配置」に合わせて `specdojo-cli` に置く前提にした。DK3Q の入力の E の分け方の案ではプロジェクトリポジトリ側に置いており、そうする場合は配る文書から product の文書の 5 つの id（`sysd-job-execution`・`bps-task-completion`・`cdsd-execution` など、10 か所）への wikilink が `specdojo-cli` のサイトで切れるため、修飾付きにするか product の文書の置き場を決め直す。決めるのは移行（PJR-S3PZ）のときとする。
- 実行記録・`archive/` の旧文書へのリンクの組み立て元（`config.mts` の `GITHUB_SOURCE`、`https://github.com/specdojo/specdojo` の `main`）は変えていない。分けた後のサイトでは、実行記録は `external_projects` で相手の URL になり、旧文書は archive にした `specdojo/specdojo` で引けるため切れない。`archive/` を `specdojo-cli` に移す場合は組み立て元を合わせる。
- コマンドリファレンスは、今回変えた動き（サイトの入口・配布物の中身・空のリポジトリの `init`）に当たる節が無いため変えていない（`specdojo-docs-site` はドキュメント編集ガイドで扱い、`init`・`register` の動きは変えていない）。
- `specdojo-cli` で `projects: {}` と `external_projects` だけの設定のまま `specdojo index build` が通るかは、実リポジトリでは確かめていない。移行で確かめる。

### 5.4. CHANGELOG に書く事項

- 区分: Changed
  - `@specdojo/docs-site`: 上のメニューのプロジェクトの入口を、手元に project の文書が無いとき、`external_projects` に宣言した project の概要（`<project-id>:prj-overview`）の相手のリポジトリの URL へ向けるようにした。概要を引けない project は入口に出さず警告する。project が 1 つも無いサイトでは入口を出さない（これまでは prj-0001 の概要への固定リンクを出していた）。
- 区分: Added（開発者向け、配布物の利用者には影響しない）
  - `npm pack` の配布物の中身と、配布物だけで空のリポジトリの `init`・登録簿の記帳・型の参照が通ることを確かめる統合テストと、配る文書が project の文書をパスで指さないことを確かめるテストを足した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dk3q-split-product-repository]] — 後続 F の起点の決定
- [[prj-0001:pjr-pezn-project-repo-split-survey]] — R18・R19・R21 と案 F
- [[prj-0001:pjr-ww5x-split-config-sync-ci]] — 先行する E（設定の案）
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]] — 「文書サイトと配布物の分担」
- [[specdojo:specdojo-config-reference|specdojo.config.json リファレンス]] — 「リポジトリをまたぐ wikilink」
