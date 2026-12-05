---
specdojo:
  id: prj-0001:pjr-qttk-trace-stale-baseline
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-05T04:58:09Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-BEQ7
---

# PJR-QTTK 照らした版の記録と、古くなった文書の一覧（trace stale）を作る（BEQ7 の 1）

## 1. 概要

evidence_refs に任意の項目 symbol を足し、文書を照らしたとき（grade の pass・人の確認）に根拠の内容のハッシュを記録して、今の実装と比べて根拠が変わった文書を一覧にするコマンドを作る

## 2. 入力

- 利用者の判断（2026-12-05）: BEQ7 を推奨どおり決め、実装を 2 件の todo に分けて v0.13.0 に含める。担当は ARC、期限は 12/17
- BEQ7 の決定: 対応はカタログの `evidence_refs` を正本とし、要素に任意の項目 symbol を足して範囲を絞る（path#symbol は採らない）。別のリポジトリの実装は path: `<repo>`:`<path>` と symbol の組。照らした版の記録は grade の結果に足す案を第一とし、grade の pass または人の確認（理由を残す確認のコマンド）で更新する。TypeScript は関数・クラスの単位でハッシュを取り、整形だけの変更は無視する。コード以外はファイル全体のハッシュ
- PJR-KGZY で共通の解決（src/shared/repo-ref.ts・repo-resolver.ts）を実装済み。`evidence_refs` の `<repo>`:`<path>` の存在と re-export の検査は宣言したリポジトリの中で行う。手元に無いリポジトリは requireAvailable で誤りにする。宣言したリポジトリの文書の grade の結果の参照は KGZY で据え置いた

## 3. 完了条件

- 成果物カタログの schema（`dct.schema.yaml` の `EvidenceRef`）に任意の項目 `symbol` を足す。`catalog validate` は、`symbol` があるとき、そのファイル（`<repo>:<path>` を含む）に該当の関数・クラス・export があるかを確かめ、無ければ誤りにする。TypeScript 以外のファイルに `symbol` を書いた場合の扱いを決めて書く。
- 文書を照らしたときの記録（baseline）を残す。記録には、文書の `content_hash` と、各 `evidence_refs` の根拠のハッシュ（`symbol` があればその部分、TypeScript は整形を除いた構文の単位、それ以外はファイル全体）、照らした時刻と手段（grade の run id か、人の確認と理由）を持たせる。置き場は grade の結果を第一とし、別に置く場合は理由を書く。
- grade が pass を出したときに記録を更新する。人が「文書は直さなくてよい」と判断したときに、理由を残して記録を更新するコマンドを作る（名前は既存のコマンドの付け方に合わせて決める）。
- 記録と今の実装を比べ、根拠が変わった文書を一覧にするコマンド（例: `trace stale`）を作る。一覧には、文書・変わった根拠（ファイルと symbol）・記録の時刻と、その後に根拠を変えた commit を出す。記録の無い文書は別に数える。
- 単一のリポジトリと、宣言したリポジトリ（`<repo>:<path>`）の両方で動くことを、単体テストと統合テスト（実際の Git の変更で一覧に出ること・整形だけの変更では出ないこと）で確かめる。
- コマンドリファレンス・dct の rulebook（`evidence_refs` の書き方）・関係するガイドに、`symbol` と記録と一覧の使い方を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` を通し、親の検証を通す。保護された設定を変える必要があれば、案を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
