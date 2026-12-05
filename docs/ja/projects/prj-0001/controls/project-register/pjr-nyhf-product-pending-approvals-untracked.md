---
specdojo:
  id: prj-0001:pjr-nyhf-product-pending-approvals-untracked
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: medium
  registered_at: "2026-11-22T00:10:02Z"
  completed_at: "2026-12-04T23:52:42Z"
  conclusion: "候補 B: cpd-specdojo-cli は解消済みとして外し、残りを辞書の作成（PJR-1EZX）と判断の案（PJR-GYAW）の 2 件の todo で追う"
  derived_from:
    - PJR-RS2P
---

# PJR-NYHF 製品の成果物から外した承認と留保のうち、追跡先のない 5 件をどう決めるか

## 1. 確認事項

PJR-RS2P で本文から外した承認と留保のうち、登録簿に追跡先がない 5 成果物（bes-task-ready-selected・stsd-routine-run・cdsd-execution・br-task-selection-strategy・cpd-specdojo-cli）の未決の点を、いつ誰がどう決めるかを決める。

## 2. 入力

- 一覧は PJR-RS2P の個票の 5.4 にある。ほかの 9 件には追跡先の項目がある。
- まとめて 1 件の question として起票し、決める時期は後で決める（indie の決定、2026-11-22）。

## 3. 背景

PJR-RS2P で、製品の成果物の本文から承認と留保の進み具合の記述を外した。そのうち次の 5 件は、まだ終わっておらず、登録簿に追跡先の項目がない。

| 成果物                       | 終わっていないもの                                                       |
| ---------------------------- | ------------------------------------------------------------------------ |
| `bes-task-ready-selected`    | 適用範囲（register・routine 系）、カタログとの整合、業務承認する人の特定 |
| `stsd-routine-run`           | `M-01`〜`M-04` の解消と業務承認                                          |
| `cdsd-execution`             | 業務データ辞書 7 件の作成、実行 event の形式違反の復旧手順               |
| `br-task-selection-strategy` | `U-01`〜`U-07` の採用方針                                                |
| `cpd-specdojo-cli`           | 内部構成と実装の対応、正本の参照の接続、外部依頼・途中変更の回復条件     |

## 4. 回答候補

| 候補 | 内容                                                                                                                                                                                                                           | 利点                                   | 懸念                                             |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ------------------------------------------------ |
| A    | 5 成果物それぞれに追跡の todo を起票する                                                                                                                                                                                       | 追跡先がはっきりする                   | 解消済みの成果物にも項目ができる                 |
| B    | 解消済みの `cpd-specdojo-cli` を外し、辞書の作成が要るもの（`cdsd-execution`、`stsd-routine-run` の M-04）と、判断の案が要るもの（`bes-task-ready-selected`、`br-task-selection-strategy`）を、それぞれ 1 件の todo にまとめる | 項目が少なく、やることの性質で分かれる | 2 件の担当と期限を決める必要がある               |
| C    | 成果物を確定するときにまとめて扱い、追跡は確定のタスクに任せる                                                                                                                                                                 | 追加の起票がない                       | 確定のタスクがない成果物は、また追跡先がなくなる |

## 5. 回答・結論

候補 B を採る。2026-12-05 時点の状態で、`cpd-specdojo-cli` は ready で未決の印がなく、解消済みとして外す。`stsd-routine-run` の M-01〜M-03 は PJR-5G05 で決定済みである。残りは次の 2 件の todo で追う（担当 BA、期限 2026-12-17）。

- 辞書の作成: [[prj-0001:pjr-1ezx-execution-business-data-dictionaries|PJR-1EZX]]（`cdsd-execution` の業務データ辞書 7 件と、`stsd-routine-run` の M-04）
- 判断の案: [[prj-0001:pjr-gyaw-task-selection-pending-options|PJR-GYAW]]（`bes-task-ready-selected` の未決 2 件・仮定 1 件と、`br-task-selection-strategy` の `U-01`〜`U-07`）

## 6. 承認

| 項目     | 内容                                                         |
| -------- | ------------------------------------------------------------ |
| 回答者   | indie                                                        |
| 回答日   | 2026-12-05                                                   |
| 承認方式 | commit                                                       |
| 証跡     | この項目を decided にした登録簿の commit（`register close`） |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- 経緯: [[prj-0001:pjr-rs2p-product-docs-remove-role-assignment|PJR-RS2P]]
- 追跡先: [[prj-0001:pjr-1ezx-execution-business-data-dictionaries|PJR-1EZX]]、[[prj-0001:pjr-gyaw-task-selection-pending-options|PJR-GYAW]]
