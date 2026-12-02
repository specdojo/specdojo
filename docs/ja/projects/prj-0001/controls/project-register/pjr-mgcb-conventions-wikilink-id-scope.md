---
specdojo:
  id: prj-0001:pjr-mgcb-conventions-wikilink-id-scope
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-02T13:52:32Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-ETZ7
---

# PJR-MGCB plan の共通の規約の wikilink の ID の書き方を、project の文書と product の文書で書き分ける

## 1. 概要

plan の共通の規約の雛形が「id は project 修飾 doc id」とだけ書くため、executor が product の文書へのリンクにも prj-0001: を付ける。project の文書と product の文書で書き分け、生成のもとに残る 5 件の誤ったリンクも直す

## 2. 入力

- PJR-ETZ7 の原因の調べ: docs/ja/specdojo/exec-templates/xp-common-conventions-template.md が「id は project 修飾 doc id」と書き、plan の共通の規約に注入されるため、executor が product の文書にも prj-0001: を付けた（2026-12-02）
- ETZ7 の後の docs:dev で、生成されたページに解決できない wikilink が 5 件残った（bdd-register-entry.md の prj-0001:stsd-register-entry、ifx-index.md の prj-0001:ifx-cmd-ai-provider-cli・ifx-cmd-git-cli・ifx-cmd-github-cli、pjr-index.md の prj-0001:cdfd-overview）

## 3. 完了条件

- `docs/ja/specdojo/exec-templates/xp-common-conventions-template.md` の wikilink の ID の書き方を、文書の frontmatter の `specdojo.id` をそのまま書く決まりに直す。project の文書（`docs/ja/projects/<project-id>/` の下）は project 修飾の ID、product の文書と型（`docs/ja/product/`・`docs/ja/specdojo/`）は project を付けない ID または `specdojo:` の ID になることを、例を添えて書き分ける。英語版の雛形があれば同じく直す。
- 同じ書き方をしているほかの規範（ドキュメントメタ情報標準・Markdown 記述ルールの履歴蓄積ファイルのリンク記法など）を調べ、食い違いがあれば揃える。保護された設定（`.agents/`・`.claude/` など）にある場合は変えず、案を個票の対応結果に書く。
- 生成されたページに残る 5 件（入力に書いたもの）について、生成のもと（YAML・個票の `targets`・カタログ・生成のコード）を調べ、正しい ID に直す。登録簿の個票の記述を直す必要がある場合は、exec の commit に入れず、直す内容を個票の対応結果に書き、記帳はオーケストレーターが行う。
- 生成のコードが ID に project を付けている場合は、コードを直し、単体テストで確かめる。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。コードを変えた場合は `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` も通す。docs:dev での未解決の件数の確かめは、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
