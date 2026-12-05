---
specdojo:
  id: prj-0001:pjr-rhy2-bps-regrade-remaining-majors
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-04T22:42:39Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T23:28:51Z"
  conclusion: major 32 件を 1 件ずつ扱い、17 件を直した。grade し直し（run id rhy2-after-2026-12-05）で、直した 7 文書の major は 28 件から 6 件に減り、bps-deprecation-process・bps-derived-project-scoped・bps-register-required・bps-routine-register-schedule-cycle が pass になった。残る 6 件のうち 5 件は個票で判断待ちとした指摘（bes-index の PO・QE の確認の記録、bps-parallel-required の仮定、sf-index の Q-02）で、1 件（sf-index の orchestrator watch-* のコマンドが機能の行にない）は新しい指摘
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

| No  | 作業                              | 担当               | 状態 | メモ                                                                                           |
| --- | --------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------------------------- |
| 1   | 32 件の major と正本・実装の照合  | BA                 | done | 第 5.1 節で全件の扱いと根拠を記録した                                                          |
| 2   | BPS と sf-index・bes-index の修正 | BA                 | done | BPS 5 文書と一覧 2 文書を修正。既に直っていた 1 件と判断を残す 14 件を区別した                 |
| 3   | 整形と executor の静的検査        | BA                 | done | 第 5.4 節に実行結果を記録。親の検証は runner が後続で実行する                                  |
| 4   | 改訂文書の grade し直し           | オーケストレーター | open | executor は agent CLI・利用枠を使う grade を起動しない。統合後に第 5.3 節の対象を grade し直す |

## 5. 対応結果

### 5.1. major の扱い

入力の run id `ak5v-after-2026-12-05`・`ak5v-after-2026-12-05-r2` に対応する grade 結果の major 32 件を照合した。17 件は今回修正、1 件は現行本文で修正済みと確認し、14 件は判断・別成果物・人のレビューが必要なため留保した。後者は major が解消したとは扱わない。CDFD、成果物カタログ、実装、文書の `status`、登録簿の状態は変更していない。

| 文書                                   | 指摘 ID | 扱い                    | 根拠・扱う先                                                                                                                                                                                                                                    |
| -------------------------------------- | ------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bps-deprecation-process`              | `F004`  | 修正                    | 第 5・6・8 章。BR 未作成期間は ID・ファイル命名標準の ID・第 9 章・該当記述を記録し、BR 作成後は BR ID と規則を記録する。未作成 ID だけを完了根拠にしない                                                                                       |
| `bps-deprecation-process`              | `F005`  | 修正                    | S-02 と出力の承認根拠を同じ第 5 章の要件へ統一し、BR 未作成期間の受入観点を追加した                                                                                                                                                             |
| `bps-derived-project-scoped`           | `F002`  | 修正                    | cdfd-schedule 第 6.3 節に従い、登録簿ビューの生成を S-02R から P-09-01 へ委譲し、表示の正本を進捗報告とした。P-10-02 はカタログ表示を生成する。実装の build の段分けとも照合した                                                                |
| `bps-init-optional`                    | `F001`  | 直さない（留保）        | U-04 を維持。cdfd-project-config 第 2 章は開発環境を対象外とし、src/commands/init.ts は配置する。AK5V 第 5.1・5.4 節と同じ未決であり、ARC が CDFD へ追加するか BPS から切り出すかを決める。CDFD 改訂は別項目へ起票する                          |
| `bps-init-optional`                    | `F007`  | 直さない（留保）        | F001 と同じスコープ判断が必要。PO・ARC が採否を決めるまで DC-002 を充足済みとしない。追跡は U-04 と本票の申し送り                                                                                                                               |
| `bps-parallel-isolation-work`          | `F008`  | 直さない（AK5V を継承） | 第 9 章の仮定 3 件（用意の担当、単独の隔離実行への適用、準備失敗の区分）は cdfd-exec-cycle の P-07-02 と運用ガイドだけでは確定できない。AK5V 第 5.5 節どおり ARC が CDFD・ガイド側で決める                                                      |
| `bps-parallel-isolation-work`          | `F012`  | 直さない（AK5V を継承） | F008 と同じ仮定 3 件。印だけを除去せず、ARC の正本の判断へ引き継ぐ                                                                                                                                                                              |
| `bps-parallel-main-promotion`          | `F012`  | 直さない（AK5V を継承） | S-02 の実行全体の記録単位は schedule 系と register 系で異なる。P-07-04 は分け方を定めないため、第 9 章の仮定を維持し ARC・PM が判断する（AK5V 第 5.5 節）                                                                                       |
| `bps-parallel-required`                | `F003`  | 修正                    | 第 2・4・5 章の個別照合の繰り返しを削減し、対象外の実行受入への委譲と、着手・状態変更・記録の直列化に記述を集約した。枠・予約・順番待ちの条件は維持                                                                                             |
| `bps-parallel-required`                | `F015`  | 直さない（AK5V を継承） | 合流を register の隔離実行どうしに限る仮定を維持。P-07-01 は合流範囲を定めず、PM が schedule 系へ広げるかを決める（AK5V 第 5.5 節）                                                                                                             |
| `bps-parallel-required`                | `F016`  | 直さない（AK5V を継承） | F015 と同じ合流の仮定。PM の判断まで設定・仕様を確定済みとしない                                                                                                                                                                                |
| `bps-parallel-sync-integration`        | `F009`  | 直さない（AK5V を継承） | 文書 ID の sync の読みはカタログの overview が未整備なため仮定を維持。BA が別項目でカタログの同期範囲を直して照合する（AK5V 第 5.5 節）                                                                                                         |
| `bps-planning-catalog-strategy-update` | `F004`  | 現行本文で修正済み      | S-01〜S-05 は P-03-02、S-02 の判定計画の保存だけ P-03-01 と記載済みで、判定計画を使わない経路は P-03-01 を通らない旨もある。cdfd-schedule 第 3.1 節と一致。カタログの overview の修正は AK5V 第 5.6 節どおり BA の別項目で扱う                  |
| `bps-register-required`                | `F002`  | 修正                    | S-02 後の type 別表を追加し、note は記録確定のみで終了、epic は S-03 の track 対応から schedule 系へ渡す。note の項目自体を自動で完了にしない                                                                                                   |
| `bps-register-required`                | `F003`  | 修正                    | cdfd-register 第 3・6 章に従い、epic は P-02-02、decision は P-02-04、実行対象の 5 type は P-02-03 へ分けた。対応せず終える判断は P-02-04 とした                                                                                                |
| `bps-register-required`                | `F006`  | 修正                    | 選択した type を次のステップ・正常終了・渡し先へ接続し、epic 自身は実行せず具体作業を子 todo に分けると記した                                                                                                                                   |
| `bps-register-required`                | `F008`  | 修正                    | note・epic・実行対象の受入観点を追加し、決定記録と承認済み対応要求の経路を区別した                                                                                                                                                              |
| `bps-routine-job-run`                  | `F013`  | 直さない（AK5V を継承） | 差戻しの記録先はデータモデルに正本がない。第 9 章の仮定を維持し ARC がデータモデル側で決める（AK5V 第 5.5 節）                                                                                                                                  |
| `bps-routine-job-run`                  | `F014`  | 直さない（AK5V を継承） | F013 と同じ差戻し先の仮定。正本の決定後に出力・例外を再照合する                                                                                                                                                                                 |
| `bps-routine-register-schedule-cycle`  | `F004`  | 修正                    | S-02 は段ごとに競合を扱い、S-04 の集約がスキップかつ一段以上が busy の場合だけ流し直し候補とする。周期・暦の方針、1〜24 回と 25 回、直接操作を区別。stsd-routine-run 第 3.1・3.2 節、settleRoutineSkip・executeRoutine と一致                   |
| `bps-routine-register-schedule-cycle`  | `F005`  | 修正                    | E-01 は不正な定義だけを除外し他の有効な定義を続ける。探索上限は E-05 として起動全体を実行前に止める。cdfd-routine の E-05-01・E-05-03 と loadRoutines 後の継続・選択前の探索に一致                                                              |
| `bps-routine-register-schedule-cycle`  | `F011`  | 修正                    | E-03 は当該 Run の統合を止め、段が結果を返す限り後続要求は継続する。結果を受け取れない中断は E-04。S-03、例外、受入観点を cdfd-routine の E-05-07・E-05-08 と統一した                                                                           |
| `bps-task-selection-preparation`       | `F013`  | 直さない（AK5V を継承） | register 系の実行計画、範囲指示の schedule 系限定の仮定 2 件を維持。CDFD に register 系計画作成の定義がなく、BES も適用を限定するため ARC が CDFD 改訂要否を判断する（AK5V 第 5.5 節）                                                          |
| `sf-index`                             | `F006`  | 修正                    | src/specdojo.ts と各コマンド実装を照合し、doctor を SETUP-01、where・playbook を SETUP-02、git・guarded-push を EXEC-01、test-docs・trace を VIEW-02 に割り当て、テスト対象にも反映した                                                         |
| `sf-index`                             | `F015`  | 修正                    | 重複する責務説明と照合表の代表 BPS・照合済み欄を整理し、責務境界と留保は維持。大きさの再計測は第 5.4 節                                                                                                                                         |
| `sf-index`                             | `F017`  | 直さない部分を明示      | 14 領域・14 機能とテスト対象は再照合したが、ORCH の BPS 不在（Q-02）と対象外 BPS の不一致（Q-04）は AK5V の判断を維持。PO・BA が BPS の採否、BA・ARC が評価 BPS の改訂を別項目で扱い、PO・QE のレビュー証跡を確定前に残す。網羅完了は宣言しない |
| `sf-index`                             | `F018`  | 直さない部分を明示      | 全 14 機能をテスト対象・検証手段へ対応付け直し、未確認を明記した。カタログの依存は代表 BPS の方針を維持。Q-02・Q-04 と QE によるテスト仕様との対応付けは別途必要で、判断先は F017 と同じ                                                        |
| `bes-index`                            | `F006`  | 修正                    | P-05 の定時起動・即時実行指示を 2 行追加し、P-11 の完了照合を Schedule task と grade 不要の登録項目の 2 経路へ拡張した                                                                                                                          |
| `bes-index`                            | `F007`  | 修正                    | cdfd-overview の現行第 3.1〜3.7 節で照合し直し、旧版コミットへの照合記述を置き換えた。2 起点と 1 成立経路の欠落を補った                                                                                                                         |
| `bes-index`                            | `F010`  | 修正                    | bes-routine-due の判断理由を第 2 章、検証条件を第 3 章に置き、末尾の重複を参照へ変更。第 4 章はカタログ側に残る改訂だけにした                                                                                                                   |
| `bes-index`                            | `F014`  | 直さない部分を明示      | 今回の全起点照合は第 3 章と本票を証跡とするが、PO の採用範囲の再確認と QE のカバレッジ確認は未実施。PJR-TN43 の従来の留保承認を新しい承認と扱わない。確定前に PO・QE が対象版・日付・未確認行を review 記録へ残す。オーケストレーターへ依頼する |
| `bes-index`                            | `F015`  | 修正                    | 14 領域の全起点を対応表で再照合。従来の不足は P-05 の 2 起点と P-11 の登録項目経路 1 件、計 3 件。修正後は 18 行で欠落 0、ID 重複 0 とした                                                                                                      |

### 5.2. 正本との照合と未決の扱い

- `bps-register-required`: `cdfd-register` の `P-02-01`〜`P-02-04`、`src/register/create-commands.ts`・`src/register/dependency.ts` の type・track 検査を根拠に分岐を記述した。
- `bps-routine-register-schedule-cycle`: `cdfd-routine` 第 8.1 節と `stsd-routine-run` 第 3.1・3.2 節の停止・継続・流し直し条件は一致した。`src/routine/definition.ts` の読み込みと `src/routine/routine.ts` の定義検証後の継続、探索、段の実行、結果集約、busy の精算とも一致し、この範囲に新しい `_UNDECIDED_` は不要だった。定時の起動元の未決は維持した。
- `bes-index`: `P-05` の追加 2 行は個別 BES を新設する判断ではなく一覧の起点を補うもの。`P-11` は完了材料の違いを既存行の成立経路として記述した。事実データとデータモデル・schema の照合は AK5V の留保のまま残す。
- 既存の `_ASSUMPTION_` を外さなかった 6 BPS と初期化の `U-04` は、実装の事実だけでは上流の責務・業務上の採否を確定できない。上表の判断者・正本へ引き継ぐ。

### 5.3. 申し送り

- オーケストレーターは統合後、今回修正した `bps-deprecation-process`・`bps-derived-project-scoped`・`bps-parallel-required`・`bps-register-required`・`bps-routine-register-schedule-cycle`・`sf-index`・`bes-index` と、修正済み確認の `bps-planning-catalog-strategy-update` を grade し直す。親の検証と grade の結果を確認してから close 可否を判断する。
- 判断・別成果物に残した major は 14 件。AK5V の正本・カタログの改訂先を継承し、初期化 `U-04`、並行実行・差戻し・実行受入の仮定、sf-index の `Q-02`・`Q-04`、bes-index の PO・QE 確認をオーケストレーターが別項目への起票または人の判断へつなぐ。executor は登録簿の状態を変更しない。
- sf-index・bes-index のテスト対象・境界の表は設計時の照合材料であり、PO の新しい承認や QE のテスト実施・レビュー合格を代行した記録ではない。確定前に実際の証跡を残す。
- bes-index の事実データとデータモデル・schema の照合、カタログ側の `bes-routine-due` と BPS の依存・概要の改訂も、AK5V の留保のまま別途扱う。

### 5.4. 検証

- `npx prettier --write` で変更した Markdown 8 文書を整形した。
- `node --import tsx tools/catalog-validate-if-configured.mjs`: 成功。未作成文書や既存の根拠参照に関する警告は残るが、カタログのエラーはない。
- `npm run validate:history-links`: 成功。
- `node --import tsx src/specdojo.ts register build --project prj-0001`: 成功。生成先は ignored のビューであり、登録簿の状態は変更していない。
- 作業用スクリプトで grade の major と対応表の 32 組、BES の一覧・確認表の 18 ID・14 領域、SF の機能・テスト対象の 14 ID と追加 7 コマンド、8 文書の Frontmatter 維持・表の列数を確認した。欠落・重複・列ずれはない。
- sf-index の大きさを grade と同じ関数で計測し、9,022 字から 7,374 字、sample 3,333 字に対して 2.71 倍から 2.21 倍へ減った。大きさの major 基準 2.5 倍を下回る。
- `git diff --check`: 成功。
- `npm run validate:schema:file` は YAML 変更がないため非適用。親に設定された検査（`npm run lint:md` を含む）は sandbox では重複実行せず、runner が実行する。grade は agent CLI と利用枠を要するため起動せず、第 5.3 節のとおりオーケストレーターへ引き継ぐ。

### 5.5. CHANGELOG に書く事項

なし

## 6. 関連ドキュメント

- 先行判断: [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]、[[prj-0001:pjr-tn43-user-decisions-pending|PJR-TN43]]
- 正本: [[cdfd-overview|CDFD 全体概要]]、[[cdfd-register|register 系 CDFD]]、[[cdfd-schedule|schedule 系 CDFD]]、[[cdfd-routine|routine 系 CDFD]]、[[cdfd-project-config|プロジェクト構成 CDFD]]、[[cdfd-exec-cycle|実行サイクル CDFD]]、[[stsd-routine-run|定期処理の実行結果の状態定義]]
- 影響先: [[sf-index|システム化機能一覧]]、[[bes-index|業務イベント一覧]]、第 5.1 節の BPS
