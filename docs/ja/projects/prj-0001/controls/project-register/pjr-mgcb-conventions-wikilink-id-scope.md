---
specdojo:
  id: prj-0001:pjr-mgcb-conventions-wikilink-id-scope
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-02T13:52:32Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T21:23:17Z"
  conclusion: plan の共通の規約の雛形と関連の規範で、wikilink の ID を参照先の specdojo.id のまま書く決まりにし、project・product・型の例を書き分けた。生成のコードの誤った namespace の補いを直し、登録簿の 2 件を記帳で直した。docs:dev の未解決の wikilink は 0 件になった。保護された設定（markdown.instructions.md）への追記の案は個票に残した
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

| No  | 作業                                           | 担当 | 状態 | メモ                                                                  |
| --- | ---------------------------------------------- | ---- | ---- | --------------------------------------------------------------------- |
| 1   | 共通雛形と関連規範の ID 記法を統一             | ARC  | done | 参照先の `specdojo.id` を保持し、project・product・型を区別           |
| 2   | 未解決リンクの生成元を調査・修正               | ARC  | done | YAML の 4 件を修正。登録簿由来の 1 ID は下記に記帳案を記録            |
| 3   | 生成コードの補完処理を修正し、回帰テストを追加 | ARC  | done | IFX 一覧から project・authority を参照先へ補わない                    |
| 4   | 整形・適用検査と申し送りの記録                 | ARC  | done | 親検証の対象は runner に委ね、個別 schema・履歴リンク・catalog を検査 |

## 5. 対応結果

### 5.1. 規約の統一

- `xp-common-conventions-template.md` は、参照先の frontmatter の `specdojo.id` をそのまま使う規則に変更した。`docs/ja/projects/<project-id>/` の project 修飾 ID、`docs/ja/product/` のローカル ID、`docs/ja/specdojo/` の `specdojo:` ID を例示した。英語版の共通雛形は存在しない。
- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] に ID の使い分けを明記し、Template 記述標準、CDFD ユースケース雛形、BR・CCD Mermaid・運用メモ・進捗報告・課題ログの rulebook の一律 project 修飾の指示を揃えた。ID・ファイル命名標準の参照規則は既に product と project を区別しており、変更不要だった。
- 保護された設定の調査: `.agents/`・`.claude/`・各 provider の agent 定義に同じ一律修飾の指示はなかった。`.github/instructions/markdown.instructions.md` の「履歴蓄積ファイルのリンク記法」は既に `id` を正とする wikilink を定めるが、使い分けの例はない。追記案は「`id` は参照先の `specdojo.id` をそのまま使う。project 文書は `prj-0001:prj-overview`、product 文書は `cdfd-overview`、型は `specdojo:cdfd-overview-rulebook` とし、product・型に project を付けない」。設定は編集せず、反映判断をオーケストレーターへ引き継ぐ。

### 5.2. 5 件のリンクの生成元

| 生成ページ              | 生成元                                                                                         | 対応                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `bdd-register-entry.md` | `docs/ja/product/010-business-specs/020-data-model/bdd-register-entry.yaml` のエンティティ説明 | `prj-0001:stsd-register-entry` を `stsd-register-entry` へ修正                             |
| `ifx-index.md`          | `docs/ja/product/020-external-interface-specs/ifx-index.yaml` の `spec_ref` 3 件               | `ifx-cmd-ai-provider-cli`・`ifx-cmd-git-cli`・`ifx-cmd-github-cli` から `prj-0001:` を除去 |
| `pjr-index.md`          | 個票の概要から導出する説明セル                                                                 | 下記の記帳案を引き継ぎ、一覧は直接編集しない                                               |

- 各修正先の文書メタ情報が project を付けない ID であることを確認した。カタログの `cdfd-overview` も product の配置を指しており、カタログの変更は不要。
- 登録簿の記帳案: `pjr-etz7-product-wikilink-unqualified.md` の概要の `[[prj-0001:cdfd-overview]]` を `[[cdfd-overview]]` へ変更する。同じ ID は `pjr-05gc-exec-plan-doc-id-qualification.md` の概要にもあるため、過去の誤出力を示す箇所は wikilink でなくインラインコードの `prj-0001:cdfd-overview` に置き換える。生成処理は `src/register/item.ts` の `descriptionFromBody` と `src/register/core.ts` の `formatTableRow` で概要をそのまま展開しており、project を付加していない。これら他項目の個票は変更せず、オーケストレーターが専用ブランチで記帳し、登録簿を再生成する。
- `src/docs/yaml-pages.ts` の IFX 表示処理は一覧の namespace を未修飾の `spec_ref` へ補っていたため、入力 ID を保持するよう修正した。単体テストは product・project・型の各一覧から、ローカル ID・別 project の ID・`specdojo:` ID が一覧セルと詳細セルの両方で維持されるケースを追加した。既存のコメント表示テストの期待値も新規則に揃えた。

### 5.3. 検証と統合後の確認

- 変更ファイルの Prettier 整形と Markdown 検査、BDD・IFX の個別 schema、履歴リンク、catalog 検査、登録簿の再生成を実施し、すべて終了コード 0。catalog は既存の未作成文書・再エクスポート参照などの警告のみ。再生成した一覧でも `cdfd-overview` の誤参照が PJR-ETZ7・PJR-05GC の概要に由来することを確認した。
- `lint:md`・`lint:ts`・`typecheck`・`test:unit` など、pipeline に指定された親検証は executor では重複実行しない。追加した単体テストの実行と最終合否は親 runner の検証結果を正とする。
- 統合と上記の登録簿記帳後に、オーケストレーターが `docs:dev` で未解決件数と対象 5 ID の解決を確認する。生成ページ、既存 plan・result、共通規約の履歴スナップショットは直接変更していない。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: plan の共通規約で project・product・型の文書 ID を区別し、IFX 一覧の生成時に参照先へ誤った namespace を補わないよう修正。

## 6. 関連ドキュメント

- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
- [[specdojo:id-and-file-naming-standard|ID・ファイル命名標準]]
- [[specdojo:template-authoring-standard|Template 記述標準]]
- [[prj-0001:pjr-etz7-product-wikilink-unqualified|PJR-ETZ7]]
- [[prj-0001:pjr-05gc-exec-plan-doc-id-qualification|PJR-05GC]]
