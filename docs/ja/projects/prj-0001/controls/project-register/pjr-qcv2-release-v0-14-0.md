---
specdojo:
  id: prj-0001:pjr-qcv2-release-v0-14-0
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
  registered_at: "2026-12-05T13:43:34Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T15:02:16Z"
  conclusion: "v0.14.0 を公開した（specdojo 0.14.0・@specdojo/docs-site 0.9.1・@specdojo/docs-lint 0.6.1。PR #55 を main に merge し 5a83130ffc にタグ）。初めて tools/release/publish.mjs で公開した"
---

# PJR-QCV2 v0.14.0 をリリースする

## 1. 概要

v0.13.0 の後に close した項目の「CHANGELOG に書く事項」を集めて 0.14.0 の節にまとめ、版を上げる案と main への PR の本文の案を作る。公開は利用者が tools/release/publish.mjs で行う

## 2. 入力

- 利用者の判断（2026-12-05）: v0.13.0 の後の直しを v0.14.0 としてリリースする（機能の追加があるため minor を上げる）。担当は DEV、期限は 12/17。公開は PJR-5KRY で作った tools/release/publish.mjs を使う
- オーケストレーターの洗い出し（2026-12-05）: v0.13.0 の後に close した主な項目は PJR-FWBW・PJR-3ZT2・PJR-CX0J・PJR-4J1Y・PJR-NE6A・PJR-WG00・PJR-QKZT・PJR-B9FC・PJR-FY4Q。PJR-5KRY は prj-0001 だけで使う道具で CHANGELOG は「なし」。PJR-PCBP は reject（利用側の報告の誤り）
- 登録簿の項目の無い変更: feature/prj-0001/deps-2026-12-05（develop の 18ffd8ccf9）で dompurify 3.5.1（docs-site、high の脆弱性の修正）・minimatch 11.0.10（4 つの lockfile）・@types/node・eslint-config-prettier を上げ、puppeteer 26・@types/vscode・@vscode/vsce の major などを dependabot.yml で除外した。lefthook.yml の format・markdown を tools/hook-tool.mjs から起動するよう替えた（PJR-4J1Y の反映）
- skill prj-0001-release（.agents/skills/prj-0001-release/SKILL.md）の手順に従う。手順 9 は、利用者が project/prj-0001/develop で node tools/release/publish.mjs --version `<版>` --body `<PR の本文のファイル>` を流す形になった

## 3. 完了条件

- v0.13.0（2026-12-05、PR #50）の後に close した項目の個票の「CHANGELOG に書く事項」を集め、`CHANGELOG.md` の `## [Unreleased]` の内容と合わせて `## [0.14.0] - <リリースの日>` の節にまとめる。項目の ID を行に付け、区分は既存の節に合わせる。漏れの確認のため、集めた項目の一覧（close した項目と、事項が「なし」の項目、reject の項目）を個票の対応結果に表で書く。入力にある登録簿の項目の無い依存の更新も「依存関係」の区分に書く。
- PJR-WG00 の事項にあるとおり、0.10.0 の節の「移行用の 4 コマンドに代わるコマンドはなく、旧記録は `git mv` で移す」への案内（古い記録は `dist/migrations/migrate-run-records.js` で移せる）を 0.14.0 の節に入れる。過去の節は書き換えない。
- specdojo の版を 0.14.0 に上げる案を書く。`@specdojo/docs-site`・`@specdojo/docs-lint` は、v0.13.0 のタグの後に `packages/` の中身の変更があれば版を上げる案を書き、無ければ据え置く。判断の理由を書く。`package.json`・`package-lock.json` は保護された設定のため、版の変更は案を個票の対応結果と報告の `handoff` に書き、反映はオーケストレーターが行う。
- main への PR の本文の案（主な変更・確かめたこと・引き継ぐこと）を、`tmp/release-v0.14.0-pr.md` にそのまま書き出せる形で個票の対応結果に書く。「確かめたこと」は、オーケストレーターが検査の結果を入れる欄を空けておく。
- release の作業ツリーで、ルートと `packages/*` の `npm ci`・`npm run check:release`・`npm audit --omit=dev --audit-level=high`・`npm run docs:build` が通ること、`npm pack` の tarball を空のリポジトリに入れて `init`・`register add`・`kata list`・`exec plan --register`・`config show` と `node node_modules/specdojo/dist/migrations/migrate-run-records.js --help` が動くことは、オーケストレーターが確かめる。その手順を対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- 2 回目の実行（2026-12-05、利用者の判断で v0.14.0 に足す項目）:
  - 1 回目の後に close した PJR-V303（移行のスクリプトが移せない記録を移す）と PJR-B0R8（`derived_from` が `external_projects` の project を確かめられない）の「CHANGELOG に書く事項」を、`## [0.14.0]` の節に足す。V303 は v0.14.0 で初めて配るスクリプトの直しのため、PJR-WG00 の行にまとめてよい（まとめた場合は理由を書く）。集めた項目の表にも 2 件を足す。
  - `@specdojo/docs-site`・`@specdojo/docs-lint` の版の案を、2 件の変更を含めて見直す。
  - main への PR の本文の案に 2 件を足す。

## 4. 作業内容

| No  | 作業                                                    | 担当                  | 状態 | メモ                                                                                         |
| --- | ------------------------------------------------------- | --------------------- | ---- | -------------------------------------------------------------------------------------------- |
| 1   | register event と個票を照合し、CHANGELOG の事項を集める | DEV                   | done | 5.1 の表に追加 2 件を含む close 12 件・reject 1 件を記録                                     |
| 2   | 0.14.0 の節と移行の注意を書く                           | DEV                   | done | `CHANGELOG.md`。過去の節は変更していない                                                     |
| 3   | 版の変更案と判断を書く                                  | DEV                   | done | 5.2。追加 2 件を含めて再確認。保護された設定への反映はオーケストレーター                     |
| 4   | リリース検査と配布物の確認手順を書く                    | DEV                   | done | 5.3・5.4。実行結果の記入はオーケストレーター                                                 |
| 5   | main への PR 本文案を書く                               | DEV                   | done | 5.5 に追加 2 件を反映。コードブロックをそのまま書き出せる                                    |
| 6   | 版の変更を反映する                                      | specdojo-orchestrator | open | executor は保護された `package.json`・`package-lock.json` を編集できないため、5.2 を反映する |
| 7   | 版を反映した release の作業ツリーで検査・導入確認する   | specdojo-orchestrator | open | 完了条件の指定により sandbox 外で実施する。5.3・5.4 と WSL の結果は未確認                    |
| 8   | 公開スクリプトの実行・npm stage の承認・公開後の確認    | 利用者                | open | 完了条件の指定により利用者が行う。5.6 のコマンドを渡す                                       |

## 5. 対応結果

### 5.1. 集めた項目と漏れの照合

v0.13.0（PR #50、タグの commit `214a645629`、2026-12-05T09:33:19Z）より後の register event を日時順に再照合した。2 回目の確認点は `f5b3ca6993a5`、最後の対象イベントは 2026-12-05T14:07:10Z。前回のリリース自身である PJR-79FE の close（09:56:51Z）は除き、close / complete 12 件（close 12・complete 0）と個票 12 件が一致した。事項あり 11 件、なし 1 件を確認し、reject 1 件も下表に記録した。

| 項目                                                                        | イベント（2026-12-05、UTC） | 状態     | 0.14.0 での区分・扱い                                                                      |
| --------------------------------------------------------------------------- | --------------------------- | -------- | ------------------------------------------------------------------------------------------ |
| [[prj-0001:pjr-fy4q-codeql-open-alerts\|PJR-FY4Q]]                          | close 10:37:01              | done     | 不具合修正。夜間の統合テスト報告の表のエスケープ                                           |
| [[prj-0001:pjr-fwbw-stopped-run-records-block-push\|PJR-FWBW]]              | close 11:10:46              | done     | 不具合修正。止まった未統合 run の記録の検査                                                |
| [[prj-0001:pjr-3zt2-sync-worktree-docs-lint-bin\|PJR-3ZT2]]                 | close 11:33:28              | done     | 不具合修正。docs-lint の主の作業ツリーからの依存探索                                       |
| [[prj-0001:pjr-cx0j-agy-template-gemini-4\|PJR-CX0J]]                       | close 11:35:06              | done     | 不具合修正・移行の注意。agy の model と既存 scripts の移行                                 |
| [[prj-0001:pjr-pcbp-update-post-install-compare\|PJR-PCBP]]                 | reject 12:00:48             | rejected | 対象外。事項は「なし」。利用側の出力の絞り込みによる報告の誤りで、修正なし                 |
| [[prj-0001:pjr-4j1y-sync-worktree-other-hook-tools\|PJR-4J1Y]]              | close 12:41:56              | done     | 不具合修正。本体の Prettier・Mermaid・D2 の起動。`lefthook.yml` の反映済みの状態に合わせた |
| [[prj-0001:pjr-wg00-migrate-run-records-script\|PJR-WG00]]                  | close 12:54:34              | done     | 追加・移行の注意。独立スクリプトと 0.10.0 の案内への補足                                   |
| [[prj-0001:pjr-ne6a-agy-1525-headless-stops\|PJR-NE6A]]                     | close 13:07:21              | done     | 不具合修正。agy の sandbox を使えない環境での起動                                          |
| [[prj-0001:pjr-5kry-release-publish-script\|PJR-5KRY]]                      | close 13:37:08              | done     | なし。prj-0001 専用の公開スクリプト                                                        |
| [[prj-0001:pjr-qkzt-stale-index-after-parent-validation-failure\|PJR-QKZT]] | close 13:37:19              | done     | 不具合修正。停止後の index のずれ                                                          |
| [[prj-0001:pjr-b9fc-denial-detection-false-positive\|PJR-B9FC]]             | close 13:37:30              | done     | 不具合修正。権限拒否と引用の区別                                                           |
| [[prj-0001:pjr-v303-migrate-run-records-moves-missing\|PJR-V303]]           | close 14:07:00              | done     | 追加。欠けた組を旧配置に残す仕様を PJR-WG00 の行に統合                                     |
| [[prj-0001:pjr-b0r8-derived-from-external-project\|PJR-B0R8]]               | close 14:07:10              | done     | 不具合修正。`external_projects` の `derived_from` の確認                                   |

`[Unreleased]` は空で、旧方の行の移動はなかった。個票の Added / Fixed は既存の「追加」「不具合修正」にそろえ、事項あり 11 件の文案をすべて反映した。PJR-V303 は v0.14.0 で初めて配る移行スクリプトの直しであり、初公開時の仕様として PJR-WG00 の「追加」の行に統合した。登録簿の項目のない依存更新（`18ffd8ccf9`）は lockfile の差分でも確認し、「依存関係」に記載した。Dependabot の major 更新の除外は開発運用の設定として、利用者向けの CHANGELOG には載せない。

節の日付は作成日（2026-12-05）で仮置きした。オーケストレーターは公開直前に、この確認点より後から PJR-QCV2 の close 直前までの close / complete / reject を再照合し、追加分と実際のリリース日を反映する。

### 5.2. 版の変更の案

`git diff v0.13.0..HEAD -- packages/` と各 manifest / lockfile で判断した。

| package               | 今     | 案     | 理由                                                                                                                |
| --------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------- |
| `specdojo`            | 0.13.0 | 0.14.0 | 利用者の minor 更新の判断。旧実行記録の移行スクリプトを追加する                                                     |
| `@specdojo/docs-site` | 0.9.0  | 0.9.1  | dompurify 3.5.1 と minimatch 11.0.10 の lockfile、`@types/node` の宣言に変更がある。依存の修正として patch を上げる |
| `@specdojo/docs-lint` | 0.6.0  | 0.6.1  | PJR-3ZT2 で `bin/specdojo-docs-lint.js` の依存探索を修正し、lockfile も更新している。patch を上げる                 |

`packages/vscode-specdojo` は lockfile の開発依存の更新だけで、今回の npm 公開対象ではないため 0.1.0 を据え置く。

2 回目も `git diff v0.13.0..HEAD -- packages/` を確認した。PJR-V303・PJR-B0R8 は本体の `src/`・`tests/` とガイドの変更であり、前回の確認点 `47418c400dc7` 以降の `packages/` の差分はない。このため docs-site 0.9.1・docs-lint 0.6.1 の案を維持する。

オーケストレーターは `feature/prj-0001/release-v0.14.0` で次を流し、各 manifest と lockfile のルートの版がそろうことを確認する。この executor は保護された設定を変更していない。

```sh
npm version 0.14.0 --no-git-tag-version --ignore-scripts
npm --prefix packages/docs-site version 0.9.1 --no-git-tag-version --ignore-scripts
npm --prefix packages/docs-lint version 0.6.1 --no-git-tag-version --ignore-scripts
```

公開スクリプトが作るタグの案は `v0.14.0`・`docs-site-v0.9.1`・`docs-lint-v0.6.1`。版の反映後、CHANGELOG の不具合修正の区分にも docs-site 0.9.1・docs-lint 0.6.1 の公開を追記する（この案の時点では版は未反映）。

### 5.3. リリース検査（オーケストレーターが実行）

版を反映した release の作業ツリーで、次を順に実行し、終了コード・実施日・対象 commit を記録する。

```sh
npm ci
npm --prefix packages/docs-lint ci
npm --prefix packages/docs-site ci
npm --prefix packages/vscode-specdojo ci
npm run check:release
npm audit --omit=dev --audit-level=high
npm run docs:build
```

`check:release` は単体・統合テストを含むため `test:integration` を重ねて実行しない。`docs:build` は他の run やビルドと重ねずに流す。今回の executor の文書検査は下の記録と evidence に残し、上のリリース検査の成功とは区別する。親 runner に指定された `npm run lint:md` などは executor 終了後の evidence を正とする。

### 5.4. tarball の導入確認（オーケストレーターが実行）

Node.js 22.17 以上、Git の名前・メールが設定済みの環境を用意する。release のルートから、まだ存在しない空の確認用ディレクトリで実行する。

```sh
mkdir -p tmp/pack tmp/release-v0.14.0-smoke
npm pack --pack-destination tmp/pack
cd tmp/release-v0.14.0-smoke
git init -b main
npm init -y
npm install --save-dev ../pack/specdojo-0.14.0.tgz
npx specdojo --version
npx specdojo init --yes --project prj-0001 --name "Release check" --nickname indie --display-name indie --provider claude --exec
npx specdojo register add --project prj-0001 --type todo --title "導入の確かめ"
npx specdojo kata list
```

`register add` が返した ID を使い、次を流す。

```sh
npx specdojo exec plan --register <起票したID>
npx specdojo config show
node node_modules/specdojo/dist/migrations/migrate-run-records.js --help
node node_modules/specdojo/dist/migrations/migrate-run-records.js --project prj-0001 --dry-run
```

確認点は、版が 0.14.0 であること、`init` の設定・名簿・登録簿と `register add` の個票が作られること、配布物の kata が列挙されること、plan が生成されること、`config show` が読んだ設定を表示すること、移行スクリプトのヘルプと旧記録のない状態の `--dry-run` が終了コード 0 で終わること。実際に旧記録を移す試験は [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]] の「`exec/plans`・`results`・`evidence` からの移行」の空のリポジトリ用の手順で行う。

実際の agent を起動する `exec run --register <起票したID>` は、認証・利用枠を伴うため利用者側の環境で確認する。WSL2 の手元と tmux の 2 通りの導入確認は `prj-0001-release` の WSL の手順に従い、WSL の版・package の版・実施日・結果を本票に記録する。Windows の npm shim の起動確認と CodeQL の操作は PJR-FY4Q の申し送りも参照する。いずれも本 executor では未実施。

### 5.5. main への PR の本文の案

次のコードブロック内を `tmp/release-v0.14.0-pr.md` にそのまま書き出せる。「確かめたこと」の結果欄はオーケストレーターが埋め、実際の版・日付と一致させてから使う。

```markdown
## 主な変更

- 旧実行記録を `execution/runs/` へ移す独立スクリプトを npm 配布物に追加。plan または result が欠けた組は旧配置に残し、残したファイル一覧と理由を missing に出す。dry-run と本実行で同じ組を示す。0.10.0 の移行案内を補足（PJR-WG00・PJR-V303）
- `derived_from` が `external_projects` の project を指すとき、相手の統合ブランチと、sync が有効なら登録簿の専用ブランチで確認。確かめられないときは警告で続け、確認できて存在しない項目は誤りにする（PJR-B0R8）
- 止まった未統合 run の記録検査と、親検証の停止後に残る index のずれを修正（PJR-FWBW・PJR-QKZT）
- 同期用 worktree で docs-lint と本体の Prettier・Mermaid・D2 が主の作業ツリーの依存を探索（PJR-3ZT2・PJR-4J1Y）
- agy の model の雛形を Gemini 4 系へ更新し、sandbox を使えない環境での起動を修正（PJR-CX0J・PJR-NE6A）
- ツール権限拒否の誤検知と夜間の統合テスト報告の表崩れを修正（PJR-B9FC・PJR-FY4Q）
- dompurify 3.5.1、minimatch 11.0.10、@types/node、eslint-config-prettier を更新
- 版の案: specdojo 0.14.0、@specdojo/docs-site 0.9.1、@specdojo/docs-lint 0.6.1
- 詳細は CHANGELOG.md の 0.14.0 の節

## 確かめたこと

| 検査                                                                                                 | 結果・実施日・対象 commit |
| ---------------------------------------------------------------------------------------------------- | ------------------------- |
| ルートと packages/docs-lint・packages/docs-site・packages/vscode-specdojo の npm ci                  |                           |
| npm run check:release                                                                                |                           |
| npm audit --omit=dev --audit-level=high                                                              |                           |
| npm run docs:build                                                                                   |                           |
| npm pack の tarball から --version・init・register add・kata list・exec plan --register・config show |                           |
| 移行スクリプトの --help・--dry-run・旧記録の移行                                                     |                           |
| 実際の agent による exec run --register                                                              |                           |
| WSL2 の手元・tmux の導入確認、Windows の npm shim                                                    |                           |

## 引き継ぐこと

- 既存の orch:flash・orch:argon は自動では置き換わらない。config scaffold --provider antigravity の再実行後に手動で移行する
- 旧実行記録の移行は対象 project の実行を止め、exec worktree を片付けてから --dry-run で確かめる。missing の組は旧配置に残るため、通常の一覧に出ない制約が続く
- main 反映後に CodeQL を再解析し、PJR-FY4Q に従って #9 の解消を確認。#20 は false positive、#11〜#19 は won't fix の文案と最新の検出経路を照合して利用者が dismiss する
- 利用者が project/prj-0001/develop で node tools/release/publish.mjs --version 0.14.0 --body tmp/release-v0.14.0-pr.md を実行する。表示された stage-id は 2FA を通して承認する
```

### 5.6. 申し送りと executor の検証

- オーケストレーターは版の反映・5.3 と 5.4 の確認・イベントの再照合を済ませ、PR 本文の空欄を埋める。公開操作と公開後の npm 導入確認は利用者が行う。作業内容の 6〜8 はこの担当分担のため open のまま残した。
- develop への統合後の push は、オーケストレーターが `npm start -- guarded-push --project prj-0001 --dry-run` で範囲を示し、その都度の承認後に行う。公開スクリプトは利用者が `project/prj-0001/develop` で次を流す。

```sh
node tools/release/publish.mjs --version 0.14.0 --body tmp/release-v0.14.0-pr.md --dry-run
node tools/release/publish.mjs --version 0.14.0 --body tmp/release-v0.14.0-pr.md
```

- スクリプトの `stage-id` を 2FA を通した経路で承認した後、`latest`・provenance・Pages の成功と、npm から入れた 0.14.0 の導入を確認してから本票を close する。
- executor の検証（2 回目、2026-12-05）: `node tools/hook-tool.mjs prettier --write CHANGELOG.md docs/ja/projects/prj-0001/controls/project-register/pjr-qcv2-release-v0-14-0.md`、`npm run validate:history-links`、`node --import tsx tools/catalog-validate-if-configured.mjs`、`node --import tsx src/specdojo.ts register build --project prj-0001`、`git diff --check` は終了コード 0。カタログ検査は未変更の参照先の欠落と re-export に関する警告を出したが、エラーはなかった。登録簿の build は無視対象の派生ビューを生成した。
- 差分の照合で、0.13.0 以前の CHANGELOG と個票の frontmatter が不変であり、CHANGELOG に対象 11 件がそろい、本票に未記入のプレースホルダがないことを確認した。`npm run lint:md` を含む親検証は指定に従い executor では重ねず、runner が追加する evidence で合否を確定する。

## 6. 関連ドキュメント

- [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]: CHANGELOG とセキュリティ検査の正本。
- [[prj-0001:pjr-79fe-release-v0-13-0|PJR-79FE v0.13.0 をリリースする]]: 前回のリリースと検査の手順。
- [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]]: 旧実行記録の移行手順。
- `CHANGELOG.md`: 0.14.0 の節。
