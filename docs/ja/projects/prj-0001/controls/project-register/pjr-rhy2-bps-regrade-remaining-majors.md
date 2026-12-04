---
specdojo:
  id: prj-0001:pjr-rhy2-bps-regrade-remaining-majors
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-04T22:42:39Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-AK5V
---

# PJR-RHY2 BPS と sf-index・bes-index の grade し直しで残った major を直す

## 1. 概要

AK5V の後の grade し直し（run id ak5v-after-2026-12-05）で残った BPS 12 文書と sf-index・bes-index の major を直す

## 2. 入力

- 利用者の判断（2026-12-05）: AK5V の後の grade し直しで残った major を直す todo を起票して流す。担当は BA、期限は 12/17
- grade し直しの結果（run id ak5v-after-2026-12-05・ak5v-after-2026-12-05-r2）: BPS の 29 文書は pass 16・needs-work 13、major 23 件。sf-index は major 4 件、bes-index は major 5 件
- bes-index の major の多くは、後で更新された cdfd-overview の P-05 の起点（定時の起動・人の即時実行の指示）と P-11 の経路（登録項目の完了照合）が、起点の一覧に入っていないという指摘
- AK5V の個票の対応結果（照合表・留保の結果・major の扱いの表）を前提とし、そこで「直さない」とした扱いを覆す必要はない

## 3. 完了条件

- 次の文書の grade の結果（`docs/ja/projects/prj-0001/execution/grade/results/` の各文書の YAML）の major の指摘を、1 件ずつ扱う。
  - `bps-deprecation-process`（F004・F005）、`bps-derived-project-scoped`（F002）、`bps-init-optional`（F001・F007）、`bps-parallel-isolation-work`（F008・F012）、`bps-parallel-main-promotion`（F012）、`bps-parallel-required`（F003・F015・F016）
  - `bps-parallel-sync-integration`（F009）、`bps-planning-catalog-strategy-update`（F004）、`bps-register-required`（F002・F003・F006・F008）、`bps-routine-job-run`（F013・F014）、`bps-routine-register-schedule-cycle`（F004・F005・F011）、`bps-task-selection-preparation`（F013）
  - `sf-index`（F006・F015・F017・F018）、`bes-index`（F006・F007・F010・F014・F015）
- 直したもの・直さないものを、文書・指摘の ID・扱い・根拠の表にして個票の対応結果に書く。直さないものは理由と扱う先（CDFD の改訂、カタログ、別の項目、人の判断）を書く。AK5V の対応結果で「直さない」とした指摘が再び出た場合は、同じ扱いとして表に書けばよい。
- bes-index は、今の `cdfd-overview` の各領域の起点（P-05 の定時の起動・人の即時実行の指示、P-11 の登録項目の完了照合を含む）と一覧の行を照らし直し、欠けていた起点の数と照合の結果を本文に書く。
- `bps-register-required` は、`cdfd-register` の P-02 の個別プロセスに合わせて、type（note・epic・decision・実行対象の項目）ごとの次の段・終わり方・渡し先を処理に書く。
- `bps-routine-register-schedule-cycle` は、定義が不正なときに止める範囲と続ける条件を `cdfd-routine` と `stsd-routine-run` に合わせる。正本どうしが食い違う場合は合わせず、`_UNDECIDED_` として判断に要る点を書く。
- 直すときの根拠は今の実装（`src/`）と、上流の文書（`cdfd-overview`、プロセスグループ別の CDFD、データモデル）とする。実装と文書が食い違う場合は、実装へ無条件に合わせず、`_UNDECIDED_` として判断に要る点を書く。CDFD の文書と成果物カタログは変えない。
- minor の指摘は直さなくてよい。文書の `status` は変えない。直した文書を grade し直すのはオーケストレーターが行う。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
