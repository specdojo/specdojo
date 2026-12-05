---
specdojo:
  id: prj-0001:pjr-5kry-release-publish-script
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: OPS
  registered_at: "2026-12-05T11:46:41Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T13:37:08Z"
  conclusion: tools/release/publish.mjs で、PR の作成・CI の待ち・merge・タグの push・公開の workflow の待ちと stage の ID の表示・承認の待ち・公開の後の確かめを流せるようにした。clean の確認から監視の記録を外した。skill prj-0001-release の手順 8〜10 をこのスクリプトを使う形にした
---

# PJR-5KRY リリースの PR から公開の後の確かめまでを流すスクリプトを用意する

## 1. 概要

利用者が毎回手で行っている main への PR の作成・CI の待ち・merge・タグの push・公開の workflow の待ち・公開の後の確かめを、prj-0001 だけで使う tools/release/publish.mjs にまとめる。npm の公開の承認（npm stage approve）は 2FA を通すため利用者が行う

## 2. 入力

- 利用者の判断（2026-12-05）: リリースは定型業務なので、利用者が手で流している部分をスクリプトにする。担当は OPS、期限は 12/17
- オーケストレーターの案（利用者が了承）: 置き場は prj-0001 だけで使う tools/release/publish.mjs（配る package には入れない）。段は PR の作成・CI の待ち（止めない扱いの CodeQL などは除く）・merge commit での merge・package.json の版からのタグ（`v<版>`・`docs-site-v<版>`・`docs-lint-v<版>`、版を上げていない package は打たない）の作成と push・公開の workflow の待ちと stage の ID の表示・承認の待ち・公開の後の確かめ（npm の latest・provenance・Pages の deploy）。段ごとに確認を挟み、--yes で飛ばせる。止まったら同じコマンドで続きから再開できる
- main への merge とタグの push はオーケストレーターに禁じた操作のため、このスクリプトは利用者だけが流す。npm stage approve は 2FA を迂回する token では 401 になるため自動にしない（skill prj-0001-release の手順 9）
- v0.13.0 のときの実績: PR #50（release: v0.13.0、project/prj-0001/develop → main）、タグ 3 つを merge commit に軽量タグで付けた。公開の workflow は Publish specdojo to npm・Publish @specdojo/docs-site to npm・Publish @specdojo/docs-lint to npm と Deploy VitePress site to GitHub Pages

## 3. 完了条件

- `tools/release/publish.mjs` を作る。`--version <版>`・`--body <PR の本文のファイル>`・`--yes`・`--dry-run`・`--help` を受け付け、Node 標準と `gh`・`git`・`npm` のコマンドだけで動く。`--dry-run` は GitHub・npm 等の状態を読み取り、各段で流すコマンドを表示するが、何も変えない。
- 段は、(1) `package.json` の版と `--version` が合うこと・作業ツリーが develop で clean であることの確認、(2) PR の作成（既にあれば使う）、(3) `gh pr checks` で待ち、止めない扱いの確認（CodeQL など。運用メモの「依存とコードのセキュリティ検査」）を除いて失敗があれば止まる、(4) merge commit での merge、(5) main の merge commit へのタグの作成と push（版を上げた package だけ）、(6) 公開の workflow の終わりを待ち、ログから stage の ID を拾って表示する、(7) 承認されて npm の `latest` が新しい版になるのを待つ、(8) provenance と Pages の deploy の結果の確かめ、の順にする。
- 段ごとに確認を挟み、`--yes` で飛ばせる。どの段まで済んだかを GitHub と npm の実際の状態から判定し、止まった後に同じコマンドで続きから再開できる。
- 版やタグを決める処理、止めない扱いの確認の判定、stage の ID の抜き出しなど、外のコマンドを呼ばない部分の単体テストを作る。外のコマンドは関数の境目で差し替えて確かめる。
- skill `prj-0001-release`（`.agents/skills/prj-0001-release/SKILL.md`）の手順 8〜10 を、このスクリプトを使う形に直した案を書く。skill は保護された設定のため、変更の全文の案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く（prj-0001 だけで使う道具のため）。
- 2 回目の実行（2026-12-05、オーケストレーターの確かめで見つかった点）:
  - 本体の作業ツリーには、監視の routine が書く実行の記録（`docs/ja/projects/<project>/execution/watch/` の `watch-events.jsonl`・`diagnoses/*.json`、`execution/reports/` の `watch-scan` の報告など）が commit されないまま残ることがあり、段 1 の clean の確認が「未コミットの変更があります」で止まった。利用者の判断（案 A）で、clean の確認から、設定の各 project の `execution/watch/` と `execution/reports/` の下の変更・未追跡のファイルを外す。外したファイルがあるときは、その数と置き場を表示する。それ以外の変更が残る場合は今までどおり止まる。
  - 外す条件と表示を単体テストで確かめる。

## 4. 作業内容

| No  | 作業                                                                                     | 担当 | 状態 | メモ                                                                |
| --- | ---------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------- |
| 1   | 公開スクリプト `tools/release/publish.mjs` と型定義 `tools/release/publish.d.mts` を作成 | OPS  | done | Node 標準と `gh`・`git`・`npm` のみで 8 段・`--dry-run`・再開に対応 |
| 2   | 単体テスト `tests/tools/release-publish.test.ts` を作成                                  | OPS  | done | 純粋関数と外部コマンド差し替えによる 8 段・`--dry-run`・再開を検証  |
| 3   | skill `prj-0001-release` の手順 8〜10 を更新する変更全文案を作成                         | OPS  | done | 保護された設定のため対応結果と `handoff` に全文案を記載             |

## 5. 対応結果

2 回目の対応では、設定の各 project の `execution_path`（未指定時は `execution`）配下の `watch/`・`reports/` の変更を clean 判定から除外し、件数とパスを表示する。その他の変更や除外範囲をまたぐ rename は停止する。未追跡ファイルも個別に判定し、条件と表示を単体テストに追加した。

prj-0001 専用のリリース公開スクリプト `tools/release/publish.mjs`、型定義 `tools/release/publish.d.mts`、および単体テスト `tests/tools/release-publish.test.ts` を作成した。

- `tools/release/publish.mjs`: `--version`・`--body`・`--yes`・`--dry-run`・`--help` を受け付け、Node 標準モジュールと `gh`・`git`・`npm` のみで動作する。
  - 8 段（事前確認 → PR 作成・再利用 → 必須 CI 待機 → merge commit マージ → 版を上げた package の軽量タグ作成・push → 公開 workflow 待機と `stage-id` 抽出・表示 → 2FA 承認後の npm `latest` 反映待機 → `provenance` と GitHub Pages deploy 検証）を順に実行する。
  - 止めない扱いの確認（CodeQL・`Warn on ready document evidence changes`・`(report only)` の audit）を除いて必須 CI の失敗で停止する。
  - 段ごとに確認を挟み、`--yes` で省略できる。GitHub の PR / タグ状態と npm の `latest` から済んだ段を判定し、中断後も同じコマンドで続きから再開できる。
  - `--dry-run` は `npm view` を含む読み取りで現在の状態を調べ、各段で実行するコマンドを表示する。変更を伴うコマンドは実行しない。
- `tests/tools/release-publish.test.ts`: 引数解析、タグ・対象 package 解決、非ブロッキング確認判定、`stage-id` 抽出、workflow run 選定の純粋関数テストと、外部コマンドを差し替えた 8 段通し・`--dry-run`・再開・失敗停止の単体テストを追加した。

### 5.1. CHANGELOG に書く事項

なし

### 5.2. skill `prj-0001-release` の変更全文案

`.agents/skills/prj-0001-release/SKILL.md` は保護された設定のため直接編集していない。オーケストレーターが利用者の承認を得て feature ブランチで反映する変更の全文案を次に記す。

```markdown
---
name: prj-0001-release
description: パッケージ specdojo（prj-0001）の新しい版を公開するリリースの手順。リリースの todo を起票・実行するときに使う。CHANGELOG の事項の集め方、版の更新、検査、npm pack と WSL での導入確認、develop への取り込み、利用者による PR・タグ・npm stage の承認、公開後の確かめまでを扱う。prj-0001 だけで使い、配布しない。
---

# prj-0001 のリリース

この skill は、パッケージ `specdojo`（prj-0001）の新しい版を公開するときの手順である。0.4.1 から使ってきた手順を、prj-0001 のオーケストレーター運用メモから移した。CHANGELOG の決まり、依存とコードのセキュリティ検査、文書サイトの 2 つの版は、運用メモ（`npx specdojo where playbook --project prj-0001` で引く）を正とし、ここに再掲しない。

## 前提

- 書き込みを伴う git 操作は `npx specdojo git --project prj-0001 -- <git の引数>` で流す。
- `package.json`・`package-lock.json` は保護された設定のため、版の更新は agent の run に渡さず、オーケストレーターが feature ブランチで行う。
- PR の作成と merge、タグの push、npm の公開の承認は利用者が行う。オーケストレーターが feature ブランチを送るときは、`npx specdojo guarded-push --project prj-0001 --dry-run` で範囲を示し、承認を得てから送る。

## 手順

PJR-EPQ3 以降は、各項目が `CHANGELOG.md` を書かず、個票の対応結果の「CHANGELOG に書く事項」から集める。旧方の行は `## [Unreleased]` に書かれたまま残り、リリースでそのまま版の節へ移す。

1. 範囲の項目がすべて close されていることを確かめ、リリースの todo を `register add` で起票する。
2. 集める範囲を決める。前のリリースの `## [<直近の版>] - <日付>` の日時から、このリリースの todo が `close` される直前までに `close`（register event で `close` / `complete` が記録）された項目をすべて対象とする。登録簿の一覧または register event を日時の順で読み、close の記録から項目を引く。
3. 各対象の個票の対応結果から、見出しの文言「CHANGELOG に書く事項」（連番付きで `### <n>.<m>. CHANGELOG に書く事項` のように書かれている）を探して集め、区分（追加・変更・不具合修正など）と行の文案を、CHANGELOG の `## [<版>] - <日付>` の節へまとめる。『なし』の項目は外す。`## [Unreleased]` に書かれていた行（旧方）もここへ取り込み、取り込んだ分は `## [Unreleased]` から消す。
4. 漏れを確かめる。手順 2 の範囲について、register event の `close` 件数と集めた個票の件数を照合し、未確認の項目が残っていないかを確かめる。『なし』以外の文案がすべて手順 3 の節に取り込まれたことを確かめてから手順 5 へ進む。
5. feature ブランチ（`feature/prj-0001/release-v<版>`）で `npm version <版> --no-git-tag-version --ignore-scripts` と、手順 3 の節を commit する。docs-lint に変更があれば、その版も上げる。
6. そのブランチで `npm ci`（`packages/*` も）をしてから `npm run check:release` を流す。`npm run check` と同じ検査を、静的な検査は並べて（11 段で、docs-site の型検査 `docs-site:typecheck` を含む）、`npm test` は並列 4 で流す（PJR-5RAY）。`npm test` が unit と integration の両方を流すため、`npm run test:integration` は重ねて流さない。`npm audit --omit=dev --audit-level=high` も流し、公開の workflow の関門で止まらないことを先に確かめる（運用メモの「依存とコードのセキュリティ検査」）。文書の公開前の確認が要る場合は `npm run docs:build` を流す。
7. `npm pack` した tarball を空のリポジトリに入れ、`init` と、その版で変えた機能（lefthook、名簿の雛形など）、`register add` と `exec run --register` を確かめる。WSL では「WSL の導入確認」に従う。
8. feature ブランチを develop へ `--no-ff` で取り込み、PR の本文ファイル（例: `tmp/release-v<版>-pr.md`）を作って、`project/prj-0001/develop` の push（`npx specdojo guarded-push --project prj-0001 --dry-run` で範囲を示して承認後に送る）と、利用者向けの公開スクリプト実行コマンド（`node tools/release/publish.mjs --version <版> --body <PR本文ファイル>`、先に `--dry-run` で確認可）を利用者に渡す。
9. 利用者が `project/prj-0001/develop` で `node tools/release/publish.mjs --version <版> --body <PR本文ファイル>` を流す（段ごとの確認は `--yes` で省略でき、途中で止まっても同じコマンドで再開できる）。スクリプトは PR 作成・必須 CI 待機（CodeQL 等の止めない扱いの確認を除く）・merge commit でのマージ・版を上げた package の軽量タグ作成と push・公開 workflow の完了待機とログからの `stage-id` 抽出までを進める。利用者は表示された `stage-id` を使い、2FA を通した経路で公開を承認する（npmjs.com、または別端末で `npx -y npm@^11.15.0 login` の後に `npx -y npm@^11.15.0 stage approve <stage-id>`。npm 11.15 より前には `npm stage` が無く、2FA を迂回する token では 401 になる）。
10. 承認後、スクリプトが npm の `latest` 反映・`provenance`・GitHub Pages の deploy 完了までを確かめて終了する。続いて npm から入れた版での導入を確かめ、リリースの todo を `register close` で close する。

## WSL の導入確認

手順 7 で、WSL2 の Linux 側のホーム配下に空の Git リポジトリを 2 つ作り、その版の `npm pack` の tarball をそれぞれ `npm install --save-dev` で導入する。Node.js 22.17 以上、Git の名前・メールと agent CLI を用意する。Dev Container も試す場合は Docker Desktop の WSL 連携を有効にする。実際の agent の認証情報は記録に残さない。

- [ ] 手元: `npx specdojo doctor`、`npx specdojo init --yes --provider claude --no-tmux`、`npx specdojo register add --project prj-0001 --type todo --title "WSL check"` を実行する。
- [ ] tmux: 別の空リポジトリで `npx specdojo doctor --tmux`、`npx specdojo init --yes --provider claude --tmux`、同じ `register add` を実行する。`tmux new -s specdojo-check` で入り、`Ctrl-b`、`d` で離脱し、`tmux attach -t specdojo-check` で再接続できることを確かめる。
- [ ] 両方で各コマンドが成功し、生成された個票に指定したタイトルがあることを確かめる。WSL の版、package の版、実施日と結果をリリースの個票に記録し、失敗時は直して流し直す。
```

## 6. 関連ドキュメント

- [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]
