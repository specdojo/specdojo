---
specdojo:
  id: prj-0001:pjr-67pj-cdfd-orchestrator-rework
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
  registered_at: "2026-12-01T19:24:05Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T10:55:17Z"
  conclusion: 利用者の判断 a・c に従い、実行機会の判定は routine 系が担い、Orchestrator は承認を受けた稼働構成の書き込みを P-12 の代行として行うと、Orchestrator の CDFD と全体概要に書いた。再 grade は pass 91（major 0）
  derived_from:
    - PJR-0YZX
  commit_type: docs
  commit_scope: cdfd
---

# PJR-67PJ プロセスグループ別の CDFD（Orchestrator）の grade の major を直す

## 1. 概要

cdfd-orchestrator の最新の grade（needs-work）の major の指摘を直す手直しの 1 回目

## 2. 入力

- 夜間の手直しは 2 回までとし、major と明らかな誤りだけを直す（2026-12-01 夜の承認）
- 2026-12-02 の判断 a: 実行機会の判定（予定の時刻・取りこぼし・busy）は routine 系が担う。実装に合わせ、ユースケース別の CDFD を直す（利用者の判断）
- 2026-12-02 の判断 c: Orchestrator は人の承認を条件に稼働構成へ書いてよい。P-12 の作業の代行として全体概要に足す（利用者の判断）

## 3. 完了条件

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md` について、grade の結果の `cdfd-orchestrator`（2026-12-02 の review の段で出たもの）の severity が major の指摘を、1 件ずつ直す。minor と note は直さなくてよい。
- 直すときは、業務の事実を捏造しない。実装（`src/`）や関連の文書で確かめられない点は、`_ASSUMPTION_` または `_UNDECIDED_` の目印を付けて残す。
- 指摘ごとに、直した内容、または直さなかった理由を、個票の対応結果に表で書く（指摘の ID・直した内容・確かめた根拠）。
- 図と表（プロセスの一覧、入出力の表）の間で、プロセス ID とデータの名前を食い違わせない。
- ほかのプロセスグループの CDFD、全体概要の CDFD、業務プロセス仕様は変えない。直す必要がある点を見つけたら、個票の対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。
- 2 回目の実行（2026-12-02）: 利用者の判断（入力の 2026-12-02 の判断 a・c）に従い、再 grade で残った major の F002・F003・F011 を直す。`docs/ja/product/010-business-specs/010-data-flow/cdfd-orchestrator.md` の実行機会の判定の責務と稼働構成への書き込みの `_UNDECIDED_` を、判断に沿った記述へ置き換える。実行機会の判定は routine 系が担い、Orchestrator は起動・停止・再開の調整を担う。Orchestrator は人の承認を受けた稼働構成の変更を、稼働構成管理（`P-12`）の作業として代わりに書き込める。`docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md` の `P-12` の説明と「Orchestrator による PDCA の調整」の図に、この代行を足す。全体概要は、この点の記述だけを変えてよい。routine 系のユースケース別の CDFD は別の項目（PJR-3GT6）で直すため変えない。定時の起動を発行する主体の `_UNDECIDED_` は残す。 この回に限り、上の「変えない」の条件の例外とする。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                                                  |
| --- | ---------------------------- | ---- | ---- | --------------------------------------------------------------------- |
| 1   | major の調査と応答経路の修正 | BA   | done | F003・F004 の経路を図と表に追加した                                   |
| 2   | 文書間の責務の整合           | BA   | done | F001・F002 は業務判断のため対象文書の 9 章に `_UNDECIDED_` で残した   |
| 3   | 2 回目: 判断 a・c の反映     | BA   | done | 再 grade の F002・F003・F011 を直し、全体概要に `P-12` の代行を足した |

## 5. 対応結果

| 指摘 ID・観点                             | 対応または未対応の理由                                                                                                    | 確かめた根拠                                                                                                         |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| F001・`vp-arc-cross-document-consistency` | 業務判断のため直さず、対象文書の 9 章に `_UNDECIDED_`（担当 PM・ARC）で残した。対象外のユースケース別 CDFD は変えていない | [[cdfd-routine\|routine 系の CDFD]] の `P-05-02`、[[cdfd-uc-routine\|routine 系ユースケースの CDFD]] の適用範囲・3章 |
| F002・`vp-arc-cross-document-consistency` | 業務判断のため直さず、対象文書の 9 章に `_UNDECIDED_`（担当 ARC）で残した。対象外の全体概要は変えていない                 | [[cdfd-project-config\|プロジェクト構成の CDFD]] の `P-12-04`、[[cdfd-overview\|全体概要]] の 5.3 節                 |
| F003・`vp-dev-implementation-readiness`   | 要求先からの応答と実行記録の参照を区別。機会なしの理由の応答は仮定として明示し、実装確認を残した                          | [[cdfd-routine\|routine 系の CDFD]] の `E-05-02` は記録なしで正常終了する                                            |
| F004・`vp-qe-omissions-consistency`       | 6 要求先からの結果・理由の線を追加し、入出力と委譲先の戻り条件を合わせた。機会なしの理由の応答は仮定                      | 対象文書の `P-14-03` と委譲表、routine 系の `E-05-02`                                                                |

応答の仮定は `_ASSUMPTION_` として残した。後続で、実装との照合と F001・F002 の責務の決定、関連 CDFD の整合が必要。修正前の対象文書は `wc -c` で 27282 バイト、修正後は 28193 バイト。`CHANGELOG.md` への記載事項はなし。

### 5.1. オーケストレーターの記録（2026-12-02）

- 再開の後の再 grade（opus の評価者）は needs-work 85、major 3 件・minor 8 件だった。
- 残る major の F002（実行機会の判定を routine 系と Orchestrator のどちらが担うか。ユースケース別の CDFD の routine と食い違う）と F003（Orchestrator が稼働構成へ書くか。全体概要の CDFD と食い違う）は、責務の境界の判断が要る。F011 は残した目印の指摘である。文書の中で直せる major が無いため、2 回目は流さずに止め、review のまま残す。

### 5.2. 2 回目の対応（2026-12-02）

再 grade の major 3 件を、入力の判断 a・c に従って直した。

| 指摘 ID・観点                             | 対応または未対応の理由                                                                                                                                                                                                                                    | 確かめた根拠                                                                                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| F002・`vp-arc-cross-document-consistency` | 実行機会の判定の `_UNDECIDED_` を消し、判定（予定の時刻・取りこぼし・busy）は routine 系、Orchestrator は起動・停止・再開の調整と書いた（適用範囲の対象外・`P-14-03`・凡例・委譲表）。ユースケース別の CDFD の routine は PJR-3GT6 で直すため変えていない | 入力の判断 a、[[cdfd-routine\|routine 系の CDFD]] の `P-05-02`、`src/routine/routine.ts` の busy skip と期限判定 |
| F003・`vp-arc-cross-document-consistency` | 稼働構成への書き込みの `_UNDECIDED_` を消し、稼働構成を参照・更新とし、図に 32「承認済構成（`P-12` の代行）」、入出力表・委譲表・適用範囲に代行を足した。全体概要の `P-12` の業務目的と 5.3 節の図・説明に代行を足した                                    | 入力の判断 c、[[cdfd-project-config\|プロジェクト構成の CDFD]] の `P-12-04`（担当: 人・対話型 Orchestrator）     |
| F011・`vp-qe-config-validity`             | 8.2 節の `_ASSUMPTION_` を、実装で確かめた事実（期限の来た定期実行がない場合はその旨を出力して正常終了する）に置き換えた                                                                                                                                  | `src/routine/routine.ts` の `routine run --due`（`no due routines` を出力し終了コードを設定せずに戻る）          |

定時の起動を発行する主体の `_UNDECIDED_` は完了条件どおり残した。`CHANGELOG.md` は変えていない。後続: [[cdfd-uc-routine|routine 系ユースケースの CDFD]] の実行機会の判定の責務は、PJR-3GT6 で本書に合わせる必要がある。

## 6. 関連ドキュメント

- [[cdfd-routine|routine 系の CDFD]]
- [[cdfd-uc-routine|routine 系ユースケースの CDFD]]
- [[cdfd-project-config|プロジェクト構成の CDFD]]
- [[cdfd-overview|全体概要]]
