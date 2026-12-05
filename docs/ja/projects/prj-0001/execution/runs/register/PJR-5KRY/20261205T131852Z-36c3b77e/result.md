---
specdojo:
  id: prj-0001:xer-pjr-5kry-20261205t131852z-36c3b77e
  type: exec-result
  task_id: PJR-5KRY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5KRY/20261205T131852Z-36c3b77e/plan.md
  started_at: "2026-12-05T13:19:12.210Z"
  completed_at: "2026-12-05T13:23:52.256Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- clean 判定の監視・報告ファイル除外、件数とパスの表示、単体テスト、個票の対応結果を更新した。

## 2. 変更ファイル

- `tests/tools/release-publish.test.ts`: 変更、+60 / -5 行
- `tools/release/publish.d.mts`: 変更、+4 / -0 行
- `tools/release/publish.mjs`: 変更、+50 / -3 行

## 3. 申し送り

- 保護された `.agents/skills/prj-0001-release/SKILL.md` の手順 8〜10 の変更全文案：8. feature ブランチを develop へ `--no-ff` で取り込み、PR の本文ファイル（例: `tmp/release-v&lt;版&gt;-pr.md`）を作って、`project/prj-0001/develop` の push（`npx specdojo guarded-push --project prj-0001 --dry-run` で範囲を示して承認後に送る）と、利用者向けの公開スクリプト実行コマンド（`node tools/release/publish.mjs --version &lt;版&gt; --body &lt;PR本文ファイル&gt;`、先に `--dry-run` で確認可）を利用者に渡す。
- 利用者が `project/prj-0001/develop` で `node tools/release/publish.mjs --version &lt;版&gt; --body &lt;PR本文ファイル&gt;` を流す（段ごとの確認は `--yes` で省略でき、途中で止まっても同じコマンドで再開できる）。スクリプトは PR 作成・必須 CI 待機（CodeQL 等の止めない扱いの確認を除く）・merge commit でのマージ・版を上げた package の軽量タグ作成と push・公開 workflow の完了待機とログからの `stage-id` 抽出までを進める。利用者は表示された `stage-id` を使い、2FA を通した経路で公開を承認する（npmjs.com、または別端末で `npx -y npm@^11.15.0 login` の後に `npx -y npm@^11.15.0 stage approve &lt;stage-id&gt;`。npm 11.15 より前には `npm stage` が無く、2FA を迂回する token では 401 になる）。
- 承認後、スクリプトが npm の `latest` 反映・`provenance`・GitHub Pages の deploy 完了までを確かめて終了する。続いて npm から入れた版での導入を確かめ、リリースの todo を `register close` で close する。変更全文案全体は個票の対応結果にも記載済み。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
