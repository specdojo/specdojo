---
specdojo:
  id: prj-0001:pjr-7hjc-bps-planning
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
  registered_at: "2026-11-30T14:32:46Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-05T23:03:45Z"
  conclusion: BPS の文書（planning-catalog-strategy-update・planning-schedule-event-update）を作り、型の grade がすべて pass した
  derived_from:
    - PJR-AK5V
---

# PJR-7HJC 成果物カタログとスケジュール計画（P-03・P-04）の BPS を作る

## 1. 概要

業務プロセス領域 P-03・P-04 の BPS（bps-planning-catalog-strategy-update・bps-planning-schedule-event-update）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-planning-catalog-strategy-update`・`bps-planning-schedule-event-update` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-03・P-04 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                  | 担当               | 状態 | メモ                                                                                             |
| --- | ----------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | 型・カタログ・CDFD・既存 BPS・イベント・機能の照合    | BA                 | done | P-03・P-04 の境界と既存 ID を確認。個別プロセスの根拠不足は対応結果へ記録                        |
| 2   | コマンド・runner・ガイド・実行記録から BPS 2 件を復元 | BA                 | done | カタログ指定の配置へ draft で作成。処理・責任・入出力・例外・受入観点と根拠を記載                |
| 3   | 決定理由と PJR-AK5V 向け照合材料の記録                | BA                 | done | 対応結果に未決事項・境界の確認事項・CHANGELOG の扱いを記録                                       |
| 4   | executor で可能な整形・検証                           | BA                 | done | Prettier・カタログ・履歴リンク・登録簿表示の検査が成功。親検証は executor 終了後に runner が実行 |
| 5   | 統合後の型の grade                                    | オーケストレーター | open | agent を起動するため executor では実行しない。統合後に bps の型の grade を実施する               |

## 5. 対応結果

### 5.1. 実施内容・成果物

- [[prj-0001:bps-planning-catalog-strategy-update|成果物カタログ定義]] を新設した。P-03 の管理対象判断から、成果物定義・完了条件・根拠参照の整備、検証、PM への引き渡しまでを記述した。
- [[prj-0001:bps-planning-schedule-event-update|スケジュール計画展開]] を新設した。P-04 の戦略定義・Schedule 展開・必要時の plan 生成と実行受入への引き渡しを記述した。
- 両 BPS に、正常系・条件付き処理・主要例外の受入観点と復元根拠を記載した。実装は `src/catalog/`、`src/schedule/`、`src/exec/plans-generation.ts`、`src/exec/run/schedule-prepare.ts` の該当箇所を確認し、PJR-6MCW・PJR-STM9 の個票と実行結果を実績の根拠にした。

### 5.2. 決めた内容と理由

- P-03 の入口は `bes-catalog-scope-decided`、出口と P-04 の入口は `bes-catalog-prepared` とした。bes-index に合わせ、カタログ保存や戦略変更を別イベントに読み替えない。専用イベントの永続化を実装済みとは主張しない。
- P-03 はカタログ定義の確定までとした。SF-PLAN-01 に含まれる成果物ファイルの雛形作成は、CDFD が P-03 の出力に置いていないため処理へ加えず、下記の照合材料に残した。
- P-04 の plan は対象タスクの必要時に生成するものとし、全件生成や `exec refresh` による生成とはしなかった。`src/exec/run/schedule-prepare.ts` と Schedule ガイドの現在の動作を優先した。human タスクは plan を作らず Schedule を渡す経路とした。
- 進め方の導出に必要な grade の不足と、評価済みの結果を利用できる場合を区別した。P-04 自身で品質を再評価せず、独立した P-08 の評価に委ねる。計画の生成を P-11 の完了承認や `ready` 昇格と同一視しない。
- frontmatter の `based_on` は実際に参照した依存閉包内だけとし、CDFD・実装・ガイド・実績は本文の根拠へ記載した。成果物カタログ、sf-index、bes-index、保護された設定、CHANGELOG、登録簿のステータスは変更しない。

### 5.3. PJR-AK5V への照合材料・残る確認

- _UNDECIDED_: `cdfd-overview.md` と `cdfd-uc-schedule.md` に P-03・P-04 の領域と入出力はあるが、`P-03-01`・`P-04-01`〜`P-04-03` の個別プロセス定義はない。BPS は `dct-business-model-bps.yaml` の overview に従い、P-03-01 を成果物カタログ定義、P-04-01〜03 を戦略定義・Schedule 展開・実行計画生成へ順に対応付けた。両 BPS の Q-01 に根拠と当面の扱いを記載した。PJR-AK5V で CDFD と個別プロセスの対応を確認するまで、その粒度での一致は未確定とする。
- SF-PLAN-01 のカタログ定義・検証と、SF-PLAN-02 の Schedule 展開は BPS の処理と対応する。SF-PLAN-01 は成果物ファイルの雛形作成も含むが、CDFD の P-03 には成果物 / deliverable の書き込みがない。PJR-AK5V で雛形作成の領域上の配置を判断する。
- SF-PLAN-02 の機能一覧は P-04 の BPS を参照する一方、代表 BPS は P-03 の BPS である。sf-index の Q-02 が定める代表の方針として維持し、P-04 本文の代わりに P-03 本文だけで照合済みとはしない。P-04-03 の plan 生成は SF-EXEC-01 の実行準備との接続として整理した。
- bes-index の対象イベント ID・領域・受領情報との食い違いは見つからなかった。ただし同文書で留保されている主体の確定とデータモデル・schema の詳細照合は、この BPS 追加で解決したとは扱わない。
- Schedule 設計ガイドの責務分担表には Schedule がタスクの実行状態を持つという記述があるが、CDFD は Schedule に状態を保持せず、実行記録を正本としている。BPS は CDFD と現在のイベントから状態を再構築する動作に合わせた。ガイドの差異はここに残し、本タスクでは修正しない。
- 統合後の grade と親 runner の検証結果は後段で確認する。型の grade は agent 起動を伴うため executor では実行していない。

### 5.4. 検証

- `npx prettier --write`（BPS 2 件と本個票）: 成功。
- `node --import tsx tools/catalog-validate-if-configured.mjs`: 成功。既存の未作成文書や再 export の実装根拠等に関する警告はあるが、検証エラーはない。
- `npm run validate:history-links`: 成功。
- `node --import tsx src/specdojo.ts register build --project prj-0001`: 成功。登録簿の表示を生成し、追跡される変更ファイルは増えていない。
- `git diff --check`: 成功。
- `npm run validate:schema:file`: 非適用。変更は Markdown のみで YAML を変更していない。
- Markdown・frontmatter・Mermaid 等の親検証は executor で重複実行せず、終了後の runner に委ねる。統合後の型の grade は作業内容 No. 5 に残す。

### 5.5. CHANGELOG に書く事項

なし（プロジェクトの製品業務仕様 2 件の追加であり、CLI の変更はない）。

## 6. 関連ドキュメント

- 成果物: [[prj-0001:bps-planning-catalog-strategy-update|成果物カタログ定義]]、[[prj-0001:bps-planning-schedule-event-update|スケジュール計画展開]]
- 型: [[specdojo:bps-rulebook|BPS 作成ルール]]、[[specdojo:bps-template|BPS テンプレート]]
- 領域・イベント・機能: [[prj-0001:cdfd-overview|CDFD 全体概要]]、[[prj-0001:cdfd-uc-schedule|schedule 系の横断フロー]]、[[prj-0001:bes-index|業務イベント一覧]]、[[prj-0001:sf-index|システム化機能一覧]]
- 既存 BPS: [[prj-0001:bps-task-completion|タスク完了]]、[[prj-0001:bps-deliverable-evaluation|成果物評価]]
- 実績: [[prj-0001:pjr-6mcw-catalog-uis-ifx-overview-align|PJR-6MCW]]、[[prj-0001:pjr-stm9-business-specs-reps-strategy|PJR-STM9]]
- 後続照合: [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]
