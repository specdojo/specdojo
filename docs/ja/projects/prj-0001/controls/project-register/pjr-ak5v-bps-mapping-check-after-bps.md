---
specdojo:
  id: prj-0001:pjr-ak5v-bps-mapping-check-after-bps
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-15T09:55:07Z"
  due_on: null
  block_reason: "executor reported incomplete: BPS の 29 文書を CDFD・src と照合し、29 文書・sf-index・bes-index の本文と PJR-AK5V の個票の対応結果を更新した。CDFD 列の ID はすべて CDFD に定義のある ID になった。sf-index の Q-03 と、bes-index の主体の推定と bes-routine-due の留…"
---

# PJR-AK5V BPS を作った後に、sf-index と bes-index の業務プロセスとの対応を照合する

## 1. 課題内容

対応する BPS とデータモデルができた時点で照合し、差があれば本文を直す

## 2. 入力

- kata-wave-1 で sf-index と bes-index を確定するとき、BPS が未作成のため照合できない項目を期限付きの留保とした（indie が 2026-11-15 に承認、PJR-TN43）
- sf-index: Q-01（BPS・clis-index との対応が暫定）、Q-03（非推奨化の反映をシステムが担う範囲）。bes-index: 主体（誰が／何が）の推定、事実データと正本のデータモデル・schema の照合、bes-routine-due と P-14 の対応
- 利用者の判断（2026-12-04）: BPS の 10 件（26JZ・7HJC・AV2X・C816・EPYS・F0C7・MP91・NRTZ・PBKP・XXHP）の 29 文書の grade（run id bps-2026-12-04、pass 6・needs-work 23、major 1〜4 件）の指摘は、この照合とまとめて扱う

## 3. 影響範囲

| 観点         | 影響                                                                                   |
| ------------ | -------------------------------------------------------------------------------------- |
| スコープ     | BPS の 29 文書、sf-index、bes-index。実装は変えない                                    |
| スケジュール | BPS の 10 件と sf-index・bes-index の手直し（VEHX・X1RW）を close するための前提になる |
| コスト       | 1 回の executor の実行と、オーケストレーターの grade し直し                            |
| 品質         | 業務仕様の間の食い違いと、BPS の grade の major が減る                                 |
| 関係者       | BA（本文）、PO（留保の判断）                                                           |

## 4. 対応方針

BPS の 10 件（26JZ・7HJC・AV2X・C816・EPYS・F0C7・MP91・NRTZ・PBKP・XXHP）でできた 29 文書と、sf-index・bes-index の業務プロセスとの対応を照らし合わせ、食い違いを直す。BPS の grade（run id `bps-2026-12-04`）の major も、この照合で一緒に直す（2026-12-04 の利用者の判断）。

完了条件:

- BPS の 29 文書（`docs/ja/product/010-business-specs/030-business-model/` の `bps-*.md` のうち、上の 10 件が作ったもの）と、sf-index・bes-index の業務プロセスの対応を表にする。表には、BPS の文書、対応する sf-index の機能の行と bes-index のイベントの行、一致・食い違い・対応なしの別を書く。
- sf-index の留保 Q-01（BPS・clis-index との対応が暫定）と Q-03（非推奨化の反映をシステムが担う範囲）、bes-index の留保（主体の推定、事実データと正本のデータモデル・schema の照合、bes-routine-due と P-14 の対応）を、照合の結果で解けるものは解いて本文を直す。解けないものは留保に残し、理由と判断に要る点を書く。
- BPS の 10 件の個票の「食い違い」「_ASSUMPTION_」「_UNDECIDED_」のうち、照合で答えが出たものは、BPS の本文を直して印を外す。答えが出ないものは残す。
- BPS の 29 文書の grade の major（各文書の grade の結果にある severity が major の指摘）を、1 件ずつ直す。直さないものは、理由と扱う先を表に書く。minor は直さなくてよい。
- 直すときの根拠は今の実装（`src/`）と、確定した上流の文書（全体概要の CDFD、プロセスグループ別の CDFD、データモデル）とする。実装と文書が食い違う場合は、実装へ無条件に合わせず、`_UNDECIDED_` として判断に要る点を書く。
- 文書の `status` は変えない。直した文書を grade し直すのはオーケストレーターが行う。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
