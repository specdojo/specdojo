---
specdojo:
  id: prj-0001:pjr-79fe-release-v0-13-0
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
  registered_at: "2026-12-05T04:58:56Z"
  due_on: "2026-12-17"
  depends_on:
    - PJR-QX7H
    - PJR-6ZXW
    - PJR-SS31
    - PJR-QTTK
    - PJR-3D3D
    - PJR-BPYT
---

# PJR-79FE v0.13.0 をリリースする

## 1. 概要

v0.12.0 の後に close した項目の CHANGELOG の事項を 0.13.0 の節にまとめて版を上げ、検査と配布物の試しを通し、main への PR の本文を用意する。別の Windows の端末での複数人の開発の試験の前に出す

## 2. 入力

- 利用者の判断（2026-12-05）: 別の Windows の端末での複数人の開発の試験の前に v0.13.0 をリリースする。PJR-SS31 と PJR-BEQ7 の実装（PJR-QTTK・PJR-3D3D）も含める。担当は DEV、期限は 12/17
- 含める主な項目: PJR-QX7H（手元の設定を worktree ごとに）、PJR-6ZXW（2 つの clone の統合テスト）、PJR-SS31（外部の project への --batch）、PJR-QTTK・PJR-3D3D（古くなった文書に気づく仕組み）、PJR-KGZY（リポジトリと doc id の共通の解決）、PJR-JSSA（fifo の順など）、PJR-1SN2（語と見出しの置き換え）、PJR-B3BV、PJR-R8Q3（vitest 5・markdown-it 15・actions v7）、PJR-GEZE（agy の Windows のパス）など
- 前回の手順は PJR-0RMV（v0.12.0）。npm の公開・タグの push・main への merge は利用者が行う

## 3. 完了条件

- v0.12.0（2026-12-03）の後に close した項目の個票の「CHANGELOG に書く事項」を集め、`CHANGELOG.md` の `## [Unreleased]` の内容と合わせて `## [0.13.0] - <リリースの日>` の節にまとめる。項目の ID を行に付け、区分（追加・利用者から見て動きが変わる点・型と文書・非推奨・不具合修正・依存関係など）は既存の節に合わせる。漏れの確認のため、集めた項目の一覧を個票の対応結果に表で書く。
- specdojo の版を 0.13.0 に上げる。`@specdojo/docs-site`・`@specdojo/docs-lint` は、v0.12.0 の後に中身の変更があれば版を上げ（変更が無ければ据え置き）、判断を書く。`package.json` は保護された設定のため、版の変更の案を個票の対応結果と報告の `handoff` に書き、反映はオーケストレーターが行う。
- release の作業ツリーで `npm ci`・`npm run check:release`・`npm audit --omit=dev --audit-level=high`・`npm run docs:build` が通る（オーケストレーターが確かめる）。
- `npm pack` した tarball を空のリポジトリで確かめる手順と、確かめる項目（`init`・`register add`・`kata list`・`exec plan --register`・`config show` の手元の設定の表示など）を書く（オーケストレーターが確かめる）。
- main への PR の本文の案（主な変更・確かめたこと・引き継ぐこと）を書く。
- 先行の項目（PJR-QX7H・PJR-6ZXW・PJR-SS31・PJR-QTTK・PJR-3D3D）が close してから流す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
