---
specdojo:
  id: prj-0001:pjr-qb4m-cdfd-deprecation-rework
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-01T19:24:03Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T20:04:14Z"
  conclusion: major の指摘を直し、再 grade で pass（project-config 94・register 98・schedule 95・deprecation 96、残りは minor だけ）
  derived_from:
    - PJR-0YZX
  commit_type: docs
  commit_scope: cdfd
---

# PJR-QB4M プロセスグループ別の CDFD（文書の廃棄）の grade の major を直す

## 1. 概要

cdfd-deprecation の最新の grade（needs-work）の major の指摘を直す手直しの 1 回目

## 2. 入力

- 夜間の手直しは 2 回までとし、major と明らかな誤りだけを直す（2026-12-01 夜の承認）

## 3. 完了条件

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md` について、grade の結果の `cdfd-deprecation`（2026-12-02 の review の段で出たもの）の severity が major の指摘を、1 件ずつ直す。minor と note は直さなくてよい。
- 直すときは、業務の事実を捏造しない。実装（`src/`）や関連の文書で確かめられない点は、`_ASSUMPTION_` または `_UNDECIDED_` の目印を付けて残す。
- 指摘ごとに、直した内容、または直さなかった理由を、個票の対応結果に表で書く（指摘の ID・直した内容・確かめた根拠）。
- 図と表（プロセスの一覧、入出力の表）の間で、プロセス ID とデータの名前を食い違わせない。
- ほかのプロセスグループの CDFD、全体概要の CDFD、業務プロセス仕様は変えない。直す必要がある点を見つけたら、個票の対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。

## 4. 作業内容

| No  | 作業                                                                             | 担当   | 状態 | メモ                                                         |
| --- | -------------------------------------------------------------------------------- | ------ | ---- | ------------------------------------------------------------ |
| 1   | grade の major 4 件（F002・F004・F006・F007）を確認し、`cdfd-deprecation` を直す | BA     | done | 実装 `src/deliverable/trash.ts` の `applyTrash` を根拠にした |
| 2   | `npm run -s lint:md` を実行する                                                  | BA     | done | 通過                                                         |
| 3   | 親の検証と grade の再評価                                                        | runner | open | executor は grade を起動しない。親の検証は runner が実行する |

## 5. 対応結果

| 指摘 ID | 直した内容                                                                                                                                                                                     | 確かめた根拠                                                                   |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| F002    | 例外 `E-13-08`（移動後のカタログ保存失敗）を追加し、停止範囲・通知内容（移動済みの文書の位置と未更新の `path`）・整合回復の受入条件を定めた                                                    | `applyTrash` は `git mv` の後に `writeFileSync` で書き込み、失敗しても戻さない |
| F004    | `P-13-02` の完了条件に、片方だけ済んだ状態は完了と扱わず `E-13-08` に従う旨を追加した。復旧の責務は ARC、再開は整合回復の後と定めた。戻すか補完するかは `_UNDECIDED_` として未決事項へ追加した | 同上。自動で戻す実装はない                                                     |
| F006    | `E-13-08` で部分更新を主要例外として検出条件・完了扱いの停止・回復条件を補った                                                                                                                 | 同上                                                                           |
| F007    | `E-13-03` の再開条件に、移動済みでカタログだけが旧位置を指す場合は `E-13-08` に従う旨を追加した                                                                                                | 再実行は旧位置に文書がなく `Document not found` で止まる                       |

minor（F001・F003・F005）は対象外のため直していない。ほかのプロセスグループの CDFD、全体概要、業務プロセス仕様、`CHANGELOG.md` は変えていない。図と表のプロセス ID・データ名は変えていない。

## 6. 関連ドキュメント

- [[cdfd-deprecation]]
