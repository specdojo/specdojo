---
specdojo:
  id: prj-0001:pjr-790v-bundled-sample-warn
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T10:51:24Z"
  derived_from:
    - PJR-G434
---

# PJR-790V rulebook が宣言しない配布物の sample の WARN を利用者のリポジトリで出さない

## 1. 概要

rulebook が宣言しない sample を知らせる `WARN:`（`src/catalog/build.ts`）は、npm package の中の sample も対象にしている。そのため、利用者が直せない配布物の sample の WARN が、利用者のリポジトリの `catalog validate`・`exec run`・`exec refresh` のたびに出る。利用者のリポジトリでは、利用者のリポジトリにある sample（eject したものと project が書いたもの）だけを対象にする。

## 2. 入力

- 2026-12-02 に空のリポジトリで入門ガイドの第5章を通したとき、npm package の sample の WARN が利用者の操作のたびに出た（PJR-G434 の確かめ）

## 3. 完了条件

- rulebook が宣言しない sample の `WARN:` を、利用者のリポジトリでは npm package から読む sample について出さない。利用者のリポジトリにある sample（eject したもの、project が書いたもの）は、これまでどおり対象にする。
- SpecDojo 自身のリポジトリ（package root と repository root が同じ）では、これまでどおりすべての sample を対象にし、WARN を出す。配布物の sample の不整合は、ここで見つける。
- 配布物かどうかの判定は、PJR-QQYH で `src/schedule/approach.ts` に入れた判定と同じ考え方にする。共通にできるなら共通の関数にまとめてよい。
- 単体テストで、利用者のリポジトリでの配布物の sample（出さない）、利用者のリポジトリにある宣言の無い sample（出す）、SpecDojo 自身のリポジトリ（出す）の 3 つを確かめる。
- 今 WARN が出ている 4 つの sample（`cdfd-uc-lanes-sample`・`cdfd-lanes-sample`・`cdfd-overview-lanes-sample`・`opd-sample`）は、この項目では消したり宣言したりしない。レーンの比較版の 3 つは PJR-JH69 の判断待ちで、`opd-sample` は扱いを調べて個票の対応結果に案を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- 空のリポジトリでの確かめは、executor の sandbox で流せなければ流さず、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ |
| --- | ---------------------------------------------------- | ---- | ---- | ---- |
| 1   | 配布物の sample を WARN の対象から外す判定を実装する | DEV  | open | -    |
| 2   | 単体テストで 3 つの場合を確かめる                    | DEV  | open | -    |
| 3   | `opd-sample` の扱いを調べ、案を対応結果に書く        | DEV  | open | -    |
| 4   | 検査と親の検証を通す                                 | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
