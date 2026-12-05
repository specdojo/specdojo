---
specdojo:
  id: prj-0001:pjr-qcv2-release-v0-14-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T13:43:34Z"
  due_on: "2026-12-17"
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

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
