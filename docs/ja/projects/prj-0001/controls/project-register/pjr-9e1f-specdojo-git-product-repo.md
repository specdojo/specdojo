---
specdojo:
  id: prj-0001:pjr-9e1f-specdojo-git-product-repo
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T13:06:14Z"
  due_on: "2026-12-10"
---

# PJR-9E1F プロダクトリポジトリへの書き込みの git 操作を specdojo git で流せない

## 1. 課題内容

プロダクトリポジトリとプロジェクトリポジトリを分けた構成で、プロダクトリポジトリへの書き込みの git 操作を specdojo git で流せない。-C を付けても、-C の先で設定を探して No config found で止まる

## 2. 入力

- 利用者の報告（2026-11-29、indie 経由）: プロダクトリポジトリとプロジェクトリポジトリを分けた際に、プロダクトリポジトリで npx specdojo git が動かなかった。-C を付けてもうまく動かなかった
- オーケストレーターの再現（2026-11-29）: specdojo 0.11.0 を入れたプロジェクトリポジトリから npx specdojo git --project prj-0001 -- -C ../product の status は通り、add と commit は No config found: ../product/.specdojo/specdojo.config.json で止まった
- オーケストレーターの見立て: src/commands/git.ts の runSerializedGit が gitRoot(globals, cwd) で -C の先のルートを求め、そこで設定を読む
- 担当 DEV・期限 2026-12-10 は indie の承認（推奨どおり）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
