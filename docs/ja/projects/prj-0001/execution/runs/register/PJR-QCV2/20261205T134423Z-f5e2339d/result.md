---
specdojo:
  id: prj-0001:xer-pjr-qcv2-20261205t134423z-f5e2339d
  type: exec-result
  task_id: PJR-QCV2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QCV2/20261205T134423Z-f5e2339d/plan.md
  started_at: "2026-12-05T13:44:30.458Z"
  completed_at: "2026-12-05T13:51:19.855Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- CHANGELOG.md に 0.14.0 の節を追加し、個票に対象一覧・版更新案・PR 本文案・リリース検査手順を記載しました。対象9件の反映と過去の節の不変を確認済みです。

## 2. 変更ファイル

- `CHANGELOG.md`: 変更、+26 / -0 行

## 3. 申し送り

- 保護された設定への反映はオーケストレーターが行う。版の案は specdojo 0.14.0、@specdojo/docs-site 0.9.1、@specdojo/docs-lint 0.6.1。個票5.2のコマンドで各 manifest と lockfile を更新し、CHANGELOG に副パッケージの版を追記する。
- 公開直前に確認点 47418c400dc7 より後の close / complete / reject を再照合し、追加事項と実際のリリース日を反映する。
- 版の反映後、個票5.3・5.4に従ってルートと `packages/*` の npm ci、check:release、audit、docs:build、tarball の導入と移行スクリプトを確認する。実際の agent、WSL2・tmux、Windows の npm shim は利用者側の環境で確認する。
- 個票5.5のコードブロックを tmp/release-v0.14.0-pr.md に書き出し、検査結果の空欄を埋める。利用者が project/prj-0001/develop で node tools/release/publish.mjs --version 0.14.0 --body tmp/release-v0.14.0-pr.md を実行する。先に --dry-run で確認できる。
- main 反映後、PJR-FY4Q に従って CodeQL #9 の解消と #20・#11〜#19 の扱いを利用者が確認する。公開後は latest・provenance・Pages と npm からの導入を確認して close する。作業内容6〜8は担当者への引き継ぎとして理由付きで open にしている。
- 適用外の検証: `npm run validate:schema:file`（executor の変更は Markdown 2ファイルのみで、YAML の変更がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
