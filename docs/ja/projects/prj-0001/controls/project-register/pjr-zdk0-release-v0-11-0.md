---
specdojo:
  id: prj-0001:pjr-zdk0-release-v0-11-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-11-29T13:24:29Z"
  due_on: "2026-11-29"
  completed_at: "2026-11-29T13:26:36Z"
  conclusion: "specdojo 0.11.0 と @specdojo/docs-site 0.7.2 を公開した（PR #46、タグ v0.11.0・docs-site-v0.7.2、npm の latest を確認）"
---

# PJR-ZDK0 v0.11.0 をリリースする

## 1. 概要

sync の専用 worktree で repos を宣言した project の記帳が止まる不具合などを早く届けるため、v0.10.0 以降の変更を 0.11.0 として出す

## 2. 入力

- indie の指示（2026-11-29）: 不具合を早めにリリースしたい。案 A（不具合とコードの変更を確かめて出す）で、25TB と package.json を今回の版に入れる

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業                                                                              | 担当                  | 状態 | メモ                                           |
| --- | --------------------------------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------- |
| 1   | CHANGELOG を集め、版を 0.11.0（docs-site 0.7.2）に上げる                          | specdojo-orchestrator | done | feature/prj-0001/release-v0.11.0（0b5c79d1ad） |
| 2   | check:release・npm audit・docs:build・npm pack の空のリポジトリでの導入を確かめる | specdojo-orchestrator | done | テスト 5434 件、脆弱性 0 件                    |
| 3   | develop の push と PR #46 の作成・マージ、タグの push、npm の stage の承認        | indie                 | done | タグ v0.11.0・docs-site-v0.7.2                 |
| 4   | npm の latest と、npm から入れた 0.11.0 の導入を確かめる                          | specdojo-orchestrator | done | init・register add・kata list                  |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
