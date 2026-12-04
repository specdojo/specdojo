---
specdojo:
  id: prj-0001:pjr-0rmv-release-v0-12-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-03T13:51:26Z"
  due_on: null
  completed_at: "2026-12-03T17:08:58Z"
  conclusion: "v0.12.0 を公開した（specdojo 0.12.0、@specdojo/docs-site 0.8.0、@specdojo/docs-lint 0.5.2、PR #48、タグ v0.12.0・docs-site-v0.8.0・docs-lint-v0.5.2）。npm の latest は 0.12.0 で、npm から入れた版で init・register add・kata list が通った。文書サイトは site/next の 03EC の個票の記述で build が止まっていたため site/next を develop へ進め、GitHub Pages の公開の段が 2 回時間切れになった後、3 回目で本番と開発中の版を公開した"
---

# PJR-0RMV v0.12.0 をリリースする

## 1. 概要

v0.11.0 の後に close した項目の CHANGELOG に書く事項をまとめ、版を 0.12.0 に上げ、検査と空のリポジトリでの導入を確かめて、利用者の PR・タグ・npm の公開へ引き渡す

## 2. 入力

- 利用者の指示（2026-12-03）: CDFD の文書は ready にせず、v0.12.0 のリリースを先に進める。CDFD の文書の直しと確定はリリースの後（PJR-GHVT）
- 利用者の判断（2026-12-03）: R8Q3（Dependabot の major）と BPS の 10 件は v0.12.0 の後に持ち越す。03EC の 3 回目は流し、CI の Windows で確かめる

## 3. 完了条件

- v0.11.0 以降に close した項目の「CHANGELOG に書く事項」を `## [0.12.0] - 2026-12-03` の節にまとめ、版を 0.12.0（docs-site 0.8.0・docs-lint 0.5.2）に上げる。
- release ブランチで `npm ci`・`npm run check:release`・`npm audit --omit=dev --audit-level=high`・`npm run docs:build` が通る。
- `npm pack` した tarball を空のリポジトリで確かめる。
- npm の `latest` が 0.12.0 になり、npm から入れた版で導入でき、文書サイトの本番と開発中の版が公開される。

## 4. 作業内容

| No  | 作業                                                                              | 担当                  | 状態 | メモ                                                         |
| --- | --------------------------------------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------ |
| 1   | CHANGELOG を集め、版を 0.12.0（docs-site 0.8.0・docs-lint 0.5.2）に上げる         | specdojo-orchestrator | done | feature/prj-0001/release-v0.12.0（3f365aef06）               |
| 2   | check:release・npm audit・docs:build・npm pack の空のリポジトリでの導入を確かめる | specdojo-orchestrator | done | テスト 5706 件、脆弱性 0 件                                  |
| 3   | develop の push と PR #48 の作成・マージ、タグの push、npm の stage の承認        | indie                 | done | タグ v0.12.0・docs-site-v0.8.0・docs-lint-v0.5.2             |
| 4   | npm の latest と、npm から入れた 0.12.0 の導入、文書サイトの公開を確かめる        | specdojo-orchestrator | done | init・register add・kata list。Pages の公開は 3 回目で通った |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
