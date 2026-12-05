---
specdojo:
  id: prj-0001:pjr-ak5v-bps-mapping-check-after-bps
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-15T09:55:07Z"
  due_on: null
  completed_at: "2026-12-04T17:32:03Z"
  conclusion: BPS の 29 文書と sf-index・bes-index を CDFD と実装に照らして対応表を作り、食い違いと grade の major を直した。grade し直し（run id ak5v-after-2026-12-05 と -r2）で、BPS は pass 6・needs-work 23 から pass 16・needs-work 13 に、major は 49 件から 23 件に減った。sf-index の major は 7 件から 4 件に減り、bes-index は 1 件から 5 件に増えた。増えた分は、更新後の cdfd-overview の P-05（定時の起動・即時実行の指示）と P-11（登録項目の完了照合）が起点の一覧に入っていないという新しい指摘で、別の項目で扱う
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

BPS の 29 文書を、プロセスグループ別の CDFD（`cdfd-project-config`・`cdfd-register`・`cdfd-schedule`・`cdfd-routine`・`cdfd-exec-cycle`・`cdfd-deprecation`・`cdfd-orchestrator`）と `src/` に照らし、sf-index・bes-index と対応付けた。CDFD 列の個別プロセス ID は 29 文書すべてで CDFD に定義のある ID になった（`tmp/ak5v/check_ids.py` で確認）。文書の `status`、成果物カタログ、`CHANGELOG.md`、BPS の 10 件の個票は変えていない。

### 5.1. 照合表

「判定」は照合の時点の別で、「改訂」は本タスクで本文を直して一致させたものを示す。「領域内」は、起点イベントを受けた後の領域内の引き渡しで始まり、bes-index の行（領域の起点だけを扱う）に当たらないものを示す。

| BPS                                    | CDFD の個別プロセス             | sf-index の機能の行                                 | bes-index のイベントの行                                  | 判定                                                                              |
| -------------------------------------- | ------------------------------- | --------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `bps-config-change-evaluation`         | `P-12-01`                       | `SF-SETUP-02`                                       | `bes-runtime-config-change-requested`                     | 食い違い → 改訂（ID・Kata の扱い）                                                |
| `bps-config-change-proposal-approval`  | `P-12-02`・`P-12-03`            | `SF-SETUP-02`                                       | 領域内                                                    | 食い違い → 改訂（ID、sf の BPS 列へ追加）                                         |
| `bps-config-change-apply-verify`       | `P-12-04`・`P-12-05`            | `SF-SETUP-02`                                       | 領域内                                                    | 食い違い → 改訂（ID、sf の概要・CLI に `update` を追加）                          |
| `bps-deprecation-process`              | `P-13-01`                       | `SF-DEPR-01`（反映は担わない）                      | `bes-document-retired`                                    | 食い違い → 改訂（ID、sf の `Q-03` を解消）                                        |
| `bps-deprecation-storage`              | `P-13-02`                       | `SF-DEPR-01`                                        | 対応なし（CDFD の廃棄要求が起点。bes-index に行はない）   | 食い違い → 改訂（ID・担当、sf の概要）                                            |
| `bps-derived-document-wide`            | `P-10-01`・`P-10-02`            | `SF-VIEW-02`                                        | `bes-derived-content-requested`                           | 食い違い → 改訂（`P-10-03` を除去）                                               |
| `bps-derived-project-scoped`           | `P-10-01`・`P-10-02`            | `SF-VIEW-02`                                        | `bes-derived-content-requested`                           | 食い違い → 改訂（同上）                                                           |
| `bps-derived-standalone`               | `P-10-01`・`P-10-02`            | `SF-VIEW-02`                                        | `bes-derived-content-requested`                           | 食い違い → 改訂（同上）。サイト生成・監視の集約は CDFD にない（BPS の未決事項）   |
| `bps-init-required`                    | `P-01-01`〜`P-01-03`・`P-01-05` | `SF-SETUP-01`                                       | `bes-project-launched`                                    | 食い違い → 改訂（ID、整合の確かめを `S-02` に一本化）                             |
| `bps-init-optional`                    | `P-01-01`〜`P-01-05`            | `SF-SETUP-01`                                       | `bes-project-launched`                                    | 食い違い → 改訂（ID、整合の正本を必須側へ）。開発環境の配置は CDFD の対象外       |
| `bps-parallel-required`                | `P-07-01`                       | `SF-EXEC-01`                                        | `bes-task-execution-requested`・`bes-task-ready-selected` | 一致（ID の仮定を除去）                                                           |
| `bps-parallel-isolation-work`          | `P-07-02`                       | `SF-EXEC-01`                                        | 領域内                                                    | 一致（sf の注記へ追加）                                                           |
| `bps-parallel-sync-integration`        | `P-07-03`・`P-07-04`            | `SF-EXEC-01`                                        | 領域内                                                    | 食い違い → 改訂（`S-02` を `P-07-03`、担当を PM）                                 |
| `bps-parallel-main-promotion`          | `P-07-04`                       | `SF-EXEC-01`                                        | 領域内                                                    | 食い違い → 改訂（ID・担当を PM）                                                  |
| `bps-planning-catalog-strategy-update` | `P-03-01`・`P-03-02`            | `SF-PLAN-01`                                        | `bes-catalog-scope-decided`・`bes-catalog-prepared`       | 食い違い → 改訂（ID）。雛形の作成の位置づけは BPS の `Q-02` に残す                |
| `bps-planning-schedule-event-update`   | `P-04-01`〜`P-04-03`            | `SF-PLAN-02`                                        | `bes-catalog-prepared`                                    | 一致（`Q-01` を解消）                                                             |
| `bps-register-required`                | `P-02-01`・`P-02-03`・`P-02-04` | `SF-REG-01`                                         | `bes-register-item-found`・`bes-decision-made`            | 食い違い → 改訂（ID、`U-01` を解消）                                              |
| `bps-register-response`                | `P-02-03`                       | `SF-REG-01`（自動 close は `SF-EXEC-01`）           | 領域内                                                    | 食い違い（自動 close と `P-11-02` の人の確定。PO が決める）                       |
| `bps-register-resume-audit`            | `P-02-04`                       | `SF-REG-01`                                         | 領域内                                                    | 一部対応なし（履歴の確認・ID の復旧に当たる個別プロセスが CDFD にない、`U-02`）   |
| `bps-reporting-monitoring-detection`   | `P-09-01`・`P-09-02`            | `SF-VIEW-01`                                        | `bes-report-due`                                          | 食い違い → 改訂（ID、`T-02` を CDFD の生成要求に対応付け）                        |
| `bps-reporting-conditional`            | `P-09-02`                       | `SF-VIEW-01`                                        | 領域内                                                    | 食い違い → 改訂（`P-09-03` を除去）                                               |
| `bps-reporting-consistency-delegation` | `P-09-02`                       | `SF-VIEW-01`                                        | 領域内                                                    | 食い違い → 改訂（同上）                                                           |
| `bps-routine-required`                 | `P-05-01`                       | `SF-ROUT-01`                                        | `bes-routine-need-identified`                             | 一致（担当を CDFD に合わせた）                                                    |
| `bps-routine-job-run`                  | `P-06-01`                       | `SF-ROUT-03`                                        | `bes-job-procedure-defined`                               | 一致                                                                              |
| `bps-routine-register-schedule-cycle`  | `P-05-02`・`P-05-03`・`P-14-03` | `SF-ROUT-01`（要求先は `SF-EXEC-01`・`SF-ROUT-02`） | `bes-cycle-arrived`                                       | 食い違い → 改訂（ID・状態の正本、sf の `P-14` の割当て）。`SF-ORCH-01` は対応なし |
| `bps-task-selection-preparation`       | `P-07-01`                       | `SF-EXEC-01`                                        | `bes-task-execution-requested`・`bes-task-ready-selected` | 一致（ID の仮定を除去）                                                           |
| `bps-task-edit`                        | `P-07-02`                       | `SF-EXEC-01`・`SF-ROUT-02`                          | 領域内                                                    | 一致（`E-01` を CDFD の `E-07-03` に対応付け）                                    |
| `bps-task-verification`                | `P-07-03`                       | `SF-EXEC-01`                                        | 領域内                                                    | 食い違い → 改訂（担当を PM）                                                      |
| `bps-task-judgment-integration`        | `P-07-03`・`P-07-04`            | `SF-EXEC-01`                                        | 領域内                                                    | 食い違い → 改訂（`P-07-05` を除去、担当を PM）                                    |

sf-index の側から見ると、`SF-ORCH-01`（対話型オーケストレーターの起動）に当たる BPS はなく、`SF-EXEC-02` は対象外の `bps-deliverable-evaluation` の ID の誤りのため照合できない。bes-index の側では 16 行のうち `bes-project-started` に当たる BPS がない（定期起点の BPS は対象外としている）。

### 5.2. sf-index の留保の結果

- `Q-01`: BPS との照合は全行で行い、`SF-SETUP-02`（概要・BPS 3 件・CLI に `update`）、`SF-ROUT-01`（BPS に `bps-routine-register-schedule-cycle`）、`SF-EXEC-01`（`P-07` の BPS を注記に列挙）、`SF-DEPR-01`（概要を保管・`path` の更新・警告に）を直し、照合表の「BPS 本文との照合」を更新した。`clis-index` が未作成のため CLI 列の照合は留保に残し、`SF-EXEC-02`・`SF-ORCH-01` は `Q-04`・`Q-02` で追う。
- `Q-03`: 解消した。`src/deliverable/deliverable.ts` は保管の移動で `deprecated` でない文書を警告するだけで、`status`・`supersedes`・カタログの対応を書き換えも検査もしない。反映は editor の手作業とし、`bps-deprecation-process` に書いた。sf-index は `SF-DEPR-01` の注記と機能構成の「人間に残す判断」（非推奨化の判断と反映）を直し、`Q-03` の行を外した。
- `Q-02`: 照合で `P-14` の自動運転を `SF-ROUT-01` などへ割り当てたが、対話型の起動を書く BPS がない点は残る。PO・BA が BPS を作るか対象外とするかを決める。
- `Q-04` を追加した: `bps-deliverable-evaluation` が CDFD にない `P-08-03` を使う。本タスクの対象外の BPS のため直していない。

### 5.3. bes-index の留保の結果

- 主体の推定: 解消した。`P-09` は時間の経過、`P-10` は人間の参加者と生成を要する処理、`P-14` のサイクル到来は時間の経過（定時の起動）で、BPS のトリガーと一致した。定時の起動を発行する主体は `cdfd-orchestrator` の未決事項であり、bes-index の列は変えていない。
- `bes-routine-due` と `P-14` の対応: 否定した。定時の起動 1 回が `bes-cycle-arrived` の 1 回に当たり、定期実行定義ごとの期日の到来は `P-05-02` の中で判定する事実（起動 1 回から 0 件以上）である。bes-index の規則に従い、詳細化表から外し、「網羅の確認」と未決事項を直した。
- 事実データとデータモデル・schema の照合: 留保に残した。本タスクは BPS との照合で、データモデル・schema との照合は行っていない。イベント処理・メッセージング設計への引き渡しの前に、担当を決めて照合する必要がある。

### 5.4. BPS の 10 件の個票の食い違いの扱い

| 個票     | 答えが出て本文を直したもの                                                                                            | 残したもの（理由）                                                                                                                                                                                                                   |
| -------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PJR-26JZ | 1（個別 ID を `P-13-01`・`P-13-02` に）、3（保管の担当を CDFD の ARC に）、6（`Q-03` の解消と `SF-DEPR-01` の概要）   | 2（実際の保管先 `archive/`、標準と CDFD の改訂が要る）、4（STSD に後継なしの遷移がない）、5（保管の要求の起点が bes-index にない）、7（BR が未作成）。いずれも BPS の外の正本の改訂                                                  |
| PJR-7HJC | 個別 ID（`P-03-01`・`P-03-02`・`P-04-01`〜`P-04-03`）を CDFD と照合し、両 BPS の `Q-01` を解いた                      | `SF-PLAN-01` の雛形の作成の配置（CDFD の `P-03` に成果物ファイルの書き込みがない、catalog-strategy-update の `Q-02`）、Schedule 設計ガイドの記述の差（ガイドの改訂）                                                                 |
| PJR-AV2X | 個別 ID の仮定、担当（検証・統合は PM）、sf の `SF-EXEC-01` への BPS の対応（注記）                                   | カタログの `overview` の 3 件（main への昇格、隔離の要否、sync）、`sf-task-execution` の「未作成」の表記。いずれもカタログ・別成果物の改訂                                                                                           |
| PJR-C816 | 個別 ID、`SF-SETUP-02` の代表と CLI（`update` を追加し、反映の経路を注記に）、Kata の版の変更を扱う領域               | カタログの apply-verify の概要（成果物カタログを反映先に含む）、承認・反映の完了に当たるイベントがない点（領域内の引き渡しとした）、承認者のロール（`_UNDECIDED_`）、`pm-members.yaml` の保護                                        |
| PJR-EPYS | 個別 ID（`P-10-03` を除去）、`SF-VIEW-02` の対応                                                                      | 閲覧の証跡（`_UNDECIDED_`）、カタログ・登録簿の表示の機能のまたがり、派生の要求の重なりの数え方（個別 BES が未作成）                                                                                                                 |
| PJR-F0C7 | 1・2（`P-14` の割当てを sf の注記に）、4（実行状態の正本を CDFD の「定期実行状態」に）、6（bes の主体）、7（個別 ID） | 3（照合表の代表は sf の `Q-02` の方針どおり）、5（「条件」による起動の `_UNDECIDED_`）、PM の即時実行に当たる起点が bes-index にない点、定時の起動の主体（`cdfd-orchestrator` の未決事項）                                           |
| PJR-MP91 | 個別 ID（`U-01`）、主担当の仮定（`U-04`）、整合の確かめの場所（`src/commands/init.ts` に合わせて必須側へ）            | 2 件目のプロジェクト追加の領域（`U-02`）、`config scaffold` の領域（`U-03`）、`SF-SETUP-01` の CLI の `kata`（`clis-index` で照合）                                                                                                  |
| PJR-NRTZ | 個別 ID（`P-09-03` を除去）、`T-02` と CDFD の生成要求の対応                                                          | 同じ時点の固定の仕組み、`watch-scan` の位置づけ、`cdsd-planning`・`cdsd-sharing` の古い記述、確認記録の保存先（いずれも `_UNDECIDED_` またはデータモデル側）                                                                         |
| PJR-PBKP | 個別 ID（`U-01`）                                                                                                     | 自動 close と `P-11-02` の人の確定（`U-01`、PO の判断）、ID の重複時に移す側（`U-01`）、対応・再開・監査の一部に当たる個別プロセスが CDFD にない（`U-02`）、sf の BPS 列の 2 文書（代表の方針で列挙しない）                          |
| PJR-XXHP | 1（個別 ID）、検証・統合の担当（PM）、`P-07-05` を除去                                                                | 2（`SF-EXEC-02` の代表は `Q-02` の方針どおり）、3（`br-review-verdict` の依存、カタログ）、4（CDFD のデータストアの保管先）、5（自動 close、PO の判断）、6（register 系の実行計画、`_ASSUMPTION_`）、7（`sf-task-execution` の表記） |

### 5.5. grade の major の扱い

run id `bps-2026-12-04` の対象の 29 文書の major（grade の結果の YAML）を 1 件ずつ扱った。`bps-planning-schedule-event-update`・`bps-register-response`・`bps-register-resume-audit`・`bps-reporting-conditional`・`bps-reporting-consistency-delegation` は major がない。

| 文書                                   | 指摘                   | 扱い                                                                         |
| -------------------------------------- | ---------------------- | ---------------------------------------------------------------------------- |
| `bps-config-change-apply-verify`       | F002・F013             | 直した（ID を `P-12-04`・`P-12-05`、仮定を除去）                             |
| `bps-config-change-evaluation`         | F003・F011             | 直した（`P-12-01`、仮定を除去）                                              |
| `bps-config-change-proposal-approval`  | F010                   | 直した（`P-12-02`・`P-12-03`、仮定を除去）                                   |
| `bps-deprecation-process`              | F001・F002・F009       | 直した（`P-13-01`、仮定を除去）。カタログの概要の範囲は対象外（申し送り）    |
| `bps-deprecation-storage`              | F003・F004・F012・F013 | 直した（`P-13-02`、担当 ARC、仮定への言及を除去）                            |
| `bps-derived-document-wide`            | F001・F007・F011       | 直した（`P-10-03` を除去、仮定を除去）                                       |
| `bps-derived-project-scoped`           | F007・F010             | 直した（仮定を除去）                                                         |
| `bps-derived-standalone`               | F003・F010・F014・F015 | 直した（`P-10-03` を除去、仮定を除去）                                       |
| `bps-init-optional`                    | F001                   | 直した（整合の確かめを必須側の `S-02`・`E-01` に一本化、実装に合わせた）     |
| `bps-init-required`                    | F004・F009             | 直した（`P-01-01` などへ対応付け、`cdfd-project-config` を参照、仮定を除去） |
| `bps-parallel-required`                | F002・F004             | 直した（`cdfd-exec-cycle` と照合、重複を整理）                               |
| `bps-parallel-required`                | F013・F014             | 直さない。合流を register の worktree 実行に限る仮定が残る（下記）           |
| `bps-parallel-isolation-work`          | F007・F010             | 直さない。用意の担当・適用範囲・失敗の区分の仮定 3 件が残る（下記）          |
| `bps-parallel-main-promotion`          | F009                   | 直さない。`S-02` の記録のまとまりの仮定が残る（下記）                        |
| `bps-parallel-sync-integration`        | F008                   | 直さない。文書 ID の「sync」の読みの仮定が残る（下記）                       |
| `bps-planning-catalog-strategy-update` | F003                   | 直した（`P-03-01`・`P-03-02`）。カタログの概要は対象外（申し送り）           |
| `bps-register-required`                | F004                   | 直した（`P-02-01`・`P-02-03`・`P-02-04`、`U-01` を解消）                     |
| `bps-reporting-monitoring-detection`   | F003・F006             | 直した（`P-09-01`・`P-09-02` と照合し、同じ時点の扱いを未決事項に）          |
| `bps-routine-job-run`                  | F007・F008             | 直さない。差戻しの記録先の仮定が残る（下記）                                 |
| `bps-routine-register-schedule-cycle`  | F005・F019             | 直した（`P-05-02`・`P-05-03`・`P-14-03`、仮定を定時の起動の主体の未決に）    |
| `bps-routine-required`                 | F008・F009             | 直した（担当を CDFD の PM、OPS に、仮定を除去）                              |
| `bps-task-edit`                        | F009・F010             | 直した（仮定を除去）                                                         |
| `bps-task-judgment-integration`        | F012                   | 直した（`P-07-03`・`P-07-04`、仮定を除去）                                   |
| `bps-task-selection-preparation`       | F012                   | 直さない。register 系の実行計画・範囲指示の仮定 2 件が残る（下記）           |
| `bps-task-verification`                | F009・F010             | 直した（担当を PM、仮定を除去）                                              |

直さない major の理由と扱う先は次のとおりである。いずれも CDFD・データモデルに定めがなく、照合では答えが出ない。印を外すには正本の側の判断が要るため、オーケストレーターが登録簿へ起票して追う。

| 文書と仮定                                                                          | 理由                                                                                                     | 扱う先                                                 |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `bps-parallel-required`: 合流は register の隔離実行どうしに限る                     | 現行の runner の制約で、CDFD の `P-07-01` は合流の範囲を定めない                                         | PM が、schedule 系へ広げるかを決める                   |
| `bps-parallel-isolation-work`: 用意の担当、1 件の隔離実行への適用、失敗の区分       | CDFD の `P-07-02` は作業場所の用意を分けて定めず、exec運用ガイドも用意の失敗の区分を書かない             | ARC が、用意の担当と失敗の区分を CDFD かガイドで決める |
| `bps-parallel-main-promotion`: 実行全体の記録のまとまり（`S-02`）                   | CDFD の `P-07-04` は記録の分け方を定めない。現行は schedule 系と register 系で異なる                     | ARC・PM                                                |
| `bps-parallel-sync-integration`: 文書 ID の「sync」の読み                           | 成果物カタログの `overview` が同期に触れていない                                                         | BA がカタログの `overview` を直す                      |
| `bps-task-selection-preparation`: register 系の実行計画、範囲指示は schedule 系だけ | CDFD は register 系の実行計画を作るプロセスを定めない。範囲指示の適用は `bes-task-ready-selected` に従う | ARC が CDFD の改訂の要否を決める                       |
| `bps-routine-job-run`: 差戻しの記録先                                               | データモデルに差戻しを記録する正本がない                                                                 | ARC がデータモデルで記録先を決める                     |

### 5.6. 本タスクの範囲外で見つけたこと

- `bps-deliverable-evaluation` が CDFD にない `P-08-03` を使い、`S-02` を Kata 評価の `P-08-02` に対応付けている（sf-index の `Q-04`）。
- sf-index の CLI 列に、トップレベルのコマンドの一部（`doctor`・`guarded-push`・`night`・`watch-scan`・`watch-status`・`where`・`launch` など）の割当てがない。`clis-index` の作成時に照合する（`Q-01`）。
- 成果物カタログ `dct-business-model-bps.yaml` の概要（parallel-required・main-promotion・sync-integration・deprecation・planning の範囲）と、`bes-routine-due` の定義、`bps-routine-register-schedule-cycle` の `depends_on` の `bes-routine-due` は、本タスクの照合の結果と合わない。カタログは本タスクで変えていない。

### 5.7. 検証

- 29 文書の CDFD 列の個別プロセス ID が CDFD に定義のある ID であることを、作業用のスクリプトで確かめた（誤りは対象外の `bps-deliverable-evaluation` の `P-08-03` だけ）。
- 残る `_ASSUMPTION_` は 5.5 の 6 文書・9 件だけであることを確かめた。
- `npm run -s lint:md` などの親の検証は runner が行う。直した文書の grade し直しはオーケストレーターが行う。

### 5.8. CHANGELOG に書く事項

- なし

## 6. 関連ドキュメント

- 根拠: [[cdfd-project-config]]、[[cdfd-register]]、[[cdfd-schedule]]、[[cdfd-routine]]、[[cdfd-exec-cycle]]、[[cdfd-deprecation]]、[[cdfd-orchestrator]]
- 影響先: [[sf-index]]、[[bes-index]]、BPS の 29 文書（`docs/ja/product/010-business-specs/030-business-model/` の `bps-*.md`）
- 照合の材料: [[prj-0001:pjr-26jz-bps-deprecation|PJR-26JZ]]、[[prj-0001:pjr-7hjc-bps-planning|PJR-7HJC]]、[[prj-0001:pjr-av2x-bps-parallel|PJR-AV2X]]、[[prj-0001:pjr-c816-bps-config|PJR-C816]]、[[prj-0001:pjr-epys-bps-derived|PJR-EPYS]]、[[prj-0001:pjr-f0c7-bps-routine|PJR-F0C7]]、[[prj-0001:pjr-mp91-bps-init|PJR-MP91]]、[[prj-0001:pjr-nrtz-bps-reporting|PJR-NRTZ]]、[[prj-0001:pjr-pbkp-bps-register|PJR-PBKP]]、[[prj-0001:pjr-xxhp-bps-task|PJR-XXHP]]
- 確定の留保の承認: [[prj-0001:pjr-tn43-user-decisions-pending|PJR-TN43]]
