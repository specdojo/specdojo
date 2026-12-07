---
specdojo:
  id: prj-0001:pjr-207x-release-tool-integration-branch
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
  registered_at: "2026-12-07T22:47:01Z"
  due_on: "2026-12-09"
  derived_from:
    - PJR-4KJE
---

# PJR-207X リリースの道具が統合ブランチを決め打ちしないようにし、最初の公開の手順を書く

## 1. 概要

PJR-4KJE（移す前の下書きの監査）の No.4（Fable AUD-06・sol AUD-06）への対応。リリースの道具 `tools/release/publish.mjs` は統合ブランチを `project/prj-0001/develop` に決め打ちしていて（`DEFAULT_DEVELOP_BRANCH`）、分けた後の `specdojo-cli`（統合ブランチは `develop`）では事前確認の段で止まる。また、履歴なしで作る新しいリポジトリでの最初の main・タグ・`site/next`・npm の公開の順番が決まっていない。依存の方式は、利用者の決定（2026-12-08）で「先に `specdojo-cli` を push して v0.15.0 を npm に公開し、`specdojo-specdojo` はその版に依存する」とした。

## 2. 入力

- 利用者が 2026-12-08 に、監査の指摘のうち今の develop で直すもの（A）として起票を承認した（担当 DEV・期限 12/9）

## 3. 完了条件

1. `publish.mjs` が統合ブランチを決め打ちせず、引数（例: `--develop-branch`）か設定から受け取る。既定は、今のリポジトリでも分けた後の `specdojo-cli` でも正しく動く形にする（例: 現在のブランチが `develop` か `project/<id>/develop` のどちらかなら受け付ける、など）。選んだ方式と理由を対応結果に書く。今のリポジトリでの `--dry-run` の結果は変わらない。
2. 使い方の表示（60 行目付近の段の説明）と、関係するガイド・`CONTRIBUTING.md` のリリースの節の、統合ブランチの記述を合わせる。`.agents/skills/prj-0001-release/SKILL.md` は保護された設定のため直接変えず、直す案を個票の対応結果と報告の `handoff` に書く。
3. 新しい `specdojo-cli` での最初の公開の手順書を、個票の対応結果に書く。少なくとも次の順番と、各段の担当（利用者・オーケストレーター）と確かめ方を含める: `develop` の push → `main` の作り方 → v0.15.0 のタグ → npm の 3 パッケージの公開（trusted publishing）→ 文書サイトの stable と `site/next`（`docs.specdojo.org`）→ `specdojo-specdojo` の依存を `^0.15.0` にして push。`deploy.yml` が main 上の `v*` タグを要ること（sol SOL-05）と、`publish-*.yml` が `origin/main` を要ることを踏まえる。
4. 単体テストで、統合ブランチの受け付け（`develop`・`project/<id>/develop`・それ以外を拒否）を確かめる。
5. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
