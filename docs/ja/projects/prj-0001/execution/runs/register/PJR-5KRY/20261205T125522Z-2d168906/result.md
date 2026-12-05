---
specdojo:
  id: prj-0001:xer-pjr-5kry-20261205t125522z-2d168906
  type: exec-result
  task_id: PJR-5KRY
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5KRY/20261205T125522Z-2d168906/plan.md
  started_at: "2026-12-05T12:55:29.267Z"
  completed_at: "2026-12-05T13:05:09.067Z"
  agent: neon-executor
  block_reason: "parent validation failed: test-unit"
---

# Edit Result

## 1. 実施内容

- リリース作業を進める `tools/release/publish.mjs` と型定義、ユニットテストを追加しました。親 runner の検証では `test:unit` が失敗しており、追加したテストのうち 3 件が再開時の `git fetch origin main --tags` を想定しないコマンドとして失敗しています。

## 2. 変更ファイル

- `tests/tools/release-publish.test.ts`: リリーススクリプトの引数処理、補助関数、各段階の動作を検証するテストを追加しました。
- `tools/release/publish.d.mts`: リリーススクリプトの型定義を追加しました。
- `tools/release/publish.mjs`: リリースの PR 作成、CI 待機、merge、タグの push、公開 workflow と公開後の確認を行うスクリプトを追加しました。

## 3. 申し送り

- 保護された設定 .agents/skills/prj-0001-release/SKILL.md の変更全文案（手順 8〜10 を tools/release/publish.mjs 利用に更新。オーケストレーターが利用者の承認を得て feature ブランチで反映する）: --- name: prj-0001-release description: パッケージ specdojo（prj-0001）の新しい版を公開するリリースの手順。リリースの todo を起票・実行するときに使う。CHANGELOG の事項の集め方、版の更新、検査、npm pack と WSL での導入確認、develop への取り込み、利用者による PR・タグ・npm stage の承認、公開後の確かめまでを扱う。prj-0001 だけで使い、配布しない。 --- # prj-0001 のリリース この skill は、パッケージ `specdojo`（prj-0001）の新しい版を公開するときの手順である。0.4.1 から使ってきた手順を、prj-0001 のオーケストレーター運用メモから移した。CHANGELOG の決まり、依存とコードのセキュリティ検査、文書サイトの 2 つの版は、運用メモ（`npx specdojo where playbook --project prj-0001` で引く）を正とし、ここに再掲しない。 ## 前提 - 書き込みを伴う git 操作は `npx specdojo git --project prj-0001 -- &lt;git の引数&gt;` で流す。 - `package.json`・`package-lock.json` は保護された設定のため、版の更新は agent の run に渡さず、オーケストレーターが feature ブランチで行う。 - PR の作成と merge、タグの push、npm の公開の承認は利用者が行う。オーケストレーターが feature ブランチを送るときは、`npx specdojo guarded-push --project prj-0001 --dry-run` で範囲を示し、承認を得てから送る。 ## 手順 PJR-EPQ3 以降は、各項目が `CHANGELOG.md` を書かず、個票の対応結果の「CHANGELOG に書く事項」から集める。旧方の行は `## [Unreleased]` に書かれたまま残り、リリースでそのまま版の節へ移す。 1. 範囲の項目がすべて close されていることを確かめ、リリースの todo を `register add` で起票する。 2. 集める範囲を決める。前のリリースの `## [&lt;直近の版&gt;] - &lt;日付&gt;` の日時から、このリリースの todo が `close` される直前までに `close`（register event で `close` / `complete` が記録）された項目をすべて対象とする。登録簿の一覧または register event を日時の順で読み、close の記録から項目を引く。 3. 各対象の個票の対応結果から、見出しの文言「CHANGELOG に書く事項」（連番付きで `### &lt;n&gt;.&lt;m&gt;. CHANGELOG に書く事項` のように書かれている）を探して集め、区分（追加・変更・不具合修正など）と行の文案を、CHANGELOG の `## [&lt;版&gt;] - &lt;日付&gt;` の節へまとめる。『なし』の項目は外す。`## [Unreleased]` に書かれていた行（旧方）もここへ取り込み、取り込んだ分は `## [Unreleased]` から消す。 4. 漏れを確かめる。手順 2 の範囲について、register event の `close` 件数と集めた個票の件数を照合し、未確認の項目が残っていないかを確かめる。『なし』以外の文案がすべて手順 3 の節に取り込まれたことを確かめてから手順 5 へ進む。 5. feature ブランチ（`feature/prj-0001/release-v&lt;版&gt;`）で `npm version &lt;版&gt; --no-git-tag-version --ignore-scripts` と、手順 3 の節を commit する。docs-lint に変更があれば、その版も上げる。 6. そのブランチで `npm ci`（`packages/*` も）をしてから `npm run check:release` を流す。`npm run check` と同じ検査を、静的な検査は並べて（11 段で、docs-site の型検査 `docs-site:typecheck` を含む）、`npm test` は並列 4 で流す（PJR-5RAY）。`npm test` が unit と integration の両方を流すため、`npm run test:integration` は重ねて流さない。`npm audit --omit=dev --audit-level=high` も流し、公開の workflow の関門で止まらないことを先に確かめる（運用メモの「依存とコードのセキュリティ検査」）。文書の公開前の確認が要る場合は `npm run docs:build` を流す。 7. `npm pack` した tarball を空のリポジトリに入れ、`init` と、その版で変えた機能（lefthook、名簿の雛形など）、`register add` と `exec run --register` を確かめる。WSL では「WSL の導入確認」に従う。 8. feature ブランチを develop へ `--no-ff` で取り込み、PR の本文ファイル（例: `tmp/release-v&lt;版&gt;-pr.md`）を作って、`project/prj-0001/develop` の push（`npx specdojo guarded-push --project prj-0001 --dry-run` で範囲を示して承認後に送る）と、利用者向けの公開スクリプト実行コマンド（`node tools/release/publish.mjs --version &lt;版&gt; --body &lt;PR本文ファイル&gt;`、先に `--dry-run` で確認可）を利用者に渡す。 9. 利用者が `project/prj-0001/develop` で `node tools/release/publish.mjs --version &lt;版&gt; --body &lt;PR本文ファイル&gt;` を流す（段ごとの確認は `--yes` で省略でき、途中で止まっても同じコマンドで再開できる）。スクリプトは PR 作成・必須 CI 待機（CodeQL 等の止めない扱いの確認を除く）・merge commit でのマージ・版を上げた package の軽量タグ作成と push・公開 workflow の完了待機とログからの `stage-id` 抽出までを進める。利用者は表示された `stage-id` を使い、2FA を通した経路で公開を承認する（npmjs.com、または別端末で `npx -y npm@^11.15.0 login` の後に `npx -y npm@^11.15.0 stage approve &lt;stage-id&gt;`。npm 11.15 より前には `npm stage` が無く、2FA を迂回する token では 401 になる）。 10. 承認後、スクリプトが npm の `latest` 反映・`provenance`・GitHub Pages の deploy 完了までを確かめて終了する。続いて npm から入れた版での導入を確かめ、リリースの todo を `register close` で close する。 ## WSL の導入確認 手順 7 で、WSL2 の Linux 側のホーム配下に空の Git リポジトリを 2 つ作り、その版の `npm pack` の tarball をそれぞれ `npm install --save-dev` で導入する。Node.js 22.17 以上、Git の名前・メールと agent CLI を用意する。Dev Container も試す場合は Docker Desktop の WSL 連携を有効にする。実際の agent の認証情報は記録に残さない。 - [ ] 手元: `npx specdojo doctor`、`npx specdojo init --yes --provider claude --no-tmux`、`npx specdojo register add --project prj-0001 --type todo --title "WSL check"` を実行する。 - [ ] tmux: 別の空リポジトリで `npx specdojo doctor --tmux`、`npx specdojo init --yes --provider claude --tmux`、同じ `register add` を実行する。`tmux new -s specdojo-check` で入り、`Ctrl-b`、`d` で離脱し、`tmux attach -t specdojo-check` で再接続できることを確かめる。 - [ ] …

## 4. 進め方

検証結果は executor evidence と runner の検証結果に記録されています。
