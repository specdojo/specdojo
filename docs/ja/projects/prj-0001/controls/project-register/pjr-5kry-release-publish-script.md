---
specdojo:
  id: prj-0001:pjr-5kry-release-publish-script
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: OPS
  registered_at: "2026-12-05T11:46:41Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: test-unit"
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

- `tools/release/publish.mjs` を作る。`--version <版>`・`--body <PR の本文のファイル>`・`--yes`・`--dry-run`・`--help` を受け付け、Node 標準と `gh`・`git`・`npm` のコマンドだけで動く。`--dry-run` は各段で流すコマンドを表示するだけで、何も変えない。
- 段は、(1) `package.json` の版と `--version` が合うこと・作業ツリーが develop で clean であることの確認、(2) PR の作成（既にあれば使う）、(3) `gh pr checks` で待ち、止めない扱いの確認（CodeQL など。運用メモの「依存とコードのセキュリティ検査」）を除いて失敗があれば止まる、(4) merge commit での merge、(5) main の merge commit へのタグの作成と push（版を上げた package だけ）、(6) 公開の workflow の終わりを待ち、ログから stage の ID を拾って表示する、(7) 承認されて npm の `latest` が新しい版になるのを待つ、(8) provenance と Pages の deploy の結果の確かめ、の順にする。
- 段ごとに確認を挟み、`--yes` で飛ばせる。どの段まで済んだかを GitHub と npm の実際の状態から判定し、止まった後に同じコマンドで続きから再開できる。
- 版やタグを決める処理、止めない扱いの確認の判定、stage の ID の抜き出しなど、外のコマンドを呼ばない部分の単体テストを作る。外のコマンドは関数の境目で差し替えて確かめる。
- skill `prj-0001-release`（`.agents/skills/prj-0001-release/SKILL.md`）の手順 8〜10 を、このスクリプトを使う形に直した案を書く。skill は保護された設定のため、変更の全文の案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く（prj-0001 だけで使う道具のため）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
