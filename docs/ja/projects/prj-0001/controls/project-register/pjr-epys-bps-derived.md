---
specdojo:
  id: prj-0001:pjr-epys-bps-derived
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
  registered_at: "2026-11-30T14:34:23Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-AK5V
---

# PJR-EPYS 派生生成閲覧提供（P-10）の BPS を作る

## 1. 概要

業務プロセス領域 P-10 の BPS（bps-derived-project-scoped・bps-derived-document-wide・bps-derived-standalone）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-derived-project-scoped`・`bps-derived-document-wide`・`bps-derived-standalone` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-10 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-01）: 統合の後の grade（run-id `bps-a-2026-12-01`、sol-review-executor）で `bps-derived-document-wide` 81、`bps-derived-project-scoped` 91、`bps-derived-standalone` 97 の needs-work になった。次の major を直す。
  - `bps-derived-document-wide`: 表示対象の YAML がゼロ件のときに飛ばすのは表示のページの生成だけとし、索引が求められていれば S-03 へ進む分岐を書く（コマンドリファレンスと `build` の動きでは、YAML の件数で索引を省かない）。完了条件と期待結果もそろえる。
  - `bps-derived-project-scoped`: 未設定の区分を一括生成から外す判断が 3 か所で書かれているのを、1 か所を正本にして他は参照にする。運用・検証の章が本文の 30% を超えているため、共通の正本の再掲を参照に置き換えて縮める。
  - 直すのは grade の major と明らかな誤りだけとする。minor・info は直さなくてよい。直さなかった指摘と理由を個票の対応結果に書く。
  - CDFD のプロセス ID（`P-07-01` などの枝番）の `_ASSUMPTION_` は、詳細の CDFD が無いことによる未決のため解かずに残す（人が決める）。
  - grade の指摘を確かめるときは、grade の結果の YAML（文書の id と同じ名前）を読む。結果の YAML は変えない。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。

## 4. 作業内容

| No  | 作業                                                   | 担当               | 状態 | メモ                                                                            |
| --- | ------------------------------------------------------ | ------------------ | ---- | ------------------------------------------------------------------------------- |
| 1   | カタログ・BPS の型・関連設計・実装・実行記録を照合する | BA                 | done | カタログの配置、現行 CDFD の P-10、BES・SF の ID と既存 BPS の境界を確認        |
| 2   | P-10 の BPS 3 文書を作る                               | BA                 | done | 起点・前提・入出力・処理・例外・受入観点・未決事項を記載。すべて `draft`        |
| 3   | 判断と照合材料を記録する                               | BA                 | done | 第 5 章に復元根拠、境界の判断、PJR-AK5V へ渡す差分を記載                        |
| 4   | 整形と executor 担当の検査を行う                       | BA                 | done | 整形・カタログ検証・履歴リンク検査・登録簿表示の生成が成功。結果は第 5.4 節     |
| 5   | 親の検証を行う                                         | runner             | open | pipeline 指定の lint・schema・test などは executor 終了後に親 runner が実行する |
| 6   | 統合後に型の grade を行う                              | オーケストレーター | open | agent 起動を伴うため executor では実施しない。統合後にオーケストレーターが行う  |

## 5. 対応結果

### 5.1. 実施内容と復元根拠

- カタログの `base_path`・`path` に従い、`docs/ja/product/010-business-specs/030-business-model/` に次の文書を追加した。
  - [[prj-0001:bps-derived-project-scoped|project 構成依存の派生生成]]: 対象構成の解決、カタログ・登録簿の表示生成、一括要求の適用判定・停止と再実行。
  - [[prj-0001:bps-derived-document-wide|文書全体対象の派生生成]]: YAML 表示ページ、文書索引、親検証に先立つ表示再生成、既存表示の保護。
  - [[prj-0001:bps-derived-standalone|一括再生成の外で起動する派生生成]]: 個別要求の委譲、変更監視の対象と通知集約、失敗後の継続、サイト生成・閲覧提供。
- `bps-rulebook` と template の章立てに従い、観測可能な開始条件、責任主体、分岐・例外と再開条件、第三者が確認できる成果を記載した。成果物の `status` はすべて `draft`、`based_on` は依存閉包内で実在する `bes-index` のみとした。
- 根拠は [[specdojo:command-reference|CLI コマンドリファレンス]]、[[specdojo:exec-operation-guide|exec 運用ガイド]]、`src/commands/build.ts`・`build-freshness.ts`・`watch.ts`、`src/catalog/build.ts`、`src/register/maintenance-commands.ts`、`src/docs/` の YAML 表示・索引生成、`src/exec/worktree-yaml-pages.ts`、`packages/docs-site/bin/specdojo-docs-site.js`・`README.md`。
- [[prj-0001:pjr-e73z-docs-generate-fresh-per-step|PJR-E73Z]] と [[prj-0001:xer-pjr-e73z-20261123t043039z-44fc5dac|その実行結果]]、[[prj-0001:pjr-tf6f-lint-generated-yaml-pages|PJR-TF6F]] と [[prj-0001:xer-pjr-tf6f-20261122t080311z-36b64d00|その実行結果]] を読み、変更時だけの再生成と親検証前の再生成を実装と照合した。

### 5.2. executor の判断と理由

- 一括 build の起動順と業務領域の境界を分けた。実行情報の再計算は `P-04`、ダッシュボード・ガントなど進捗表示は `P-09` に委ね、P-10 では対象確定と要求の受け渡しだけを扱う。理由は現行 CDFD の「派生ビュー・索引」が進捗報告に属する生成ビューを除外しているため。
- 旧 `archive/ja/product/trash/cdfd-derived-content.md` の区分を現行仕様として転記しなかった。旧文書は廃止済みで、成果物本体の初期材料化まで派生生成に含めていた。現行の `sf-index` は本体の用意を `SF-PLAN-01` に含めるため、今回の standalone は個別生成・監視・サイト提供を扱い、本体の材料化は対象外とした。
- _ASSUMPTION_: 現行 CDFD に個別プロセスの一覧がないため、カタログの概要から `P-10-01` を対象確定、`P-10-02` を生成、`P-10-03` を閲覧提供へ仮に対応付けた。3 文書の第 9 章に根拠と再照合条件を記載し、CDFD 側には定義を追加していない。
- _UNDECIDED_: 人の実際の閲覧を保存する仕組みは確認できないため、提供成果はファイル・索引・サイトを参照可能にするまでとした。閲覧済みの証跡が要る場合は ARC が別に確認する。コマンドの成功を品質評価・完了承認とせず、既存の `bps-deliverable-evaluation`・`bps-task-completion` の責務を維持した。

### 5.3. PJR-AK5V への照合材料

| 対象                            | 確認結果・留保                                                                                                                                                                | 次のアクション                                                                |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 領域・担当                      | 3 文書とも現行 CDFD の `P-10`・主担当 ARC に対応。BES の要求発生主体である人間の参加者・生成を要する処理と、生成責任の ARC を区別した                                         | BPS を材料に `bes-index` の主体の留保を照合する                               |
| `SF-VIEW-02`                    | 領域 P-10 と索引・YAML 表示・サイト・監視の責務は一致するが、BPS 欄は `bps-derived-project-scoped` 1 件だけで、今回作った残り 2 件の対応がない                                | PJR-AK5V で 3 文書への対応を確認する。`sf-index` は今回変更しない             |
| カタログ・登録簿の表示          | 一括 build が P-10 の提供経路として起動する一方、`sf-index` はカタログ表示を `SF-PLAN-01`、登録簿管理を `SF-REG-01` にまとめている。単一機能への割当ては BPS 側で決められない | PJR-AK5V で機能のまたがりを整理する。機能 ID・領域 ID を BPS 側で新設しない   |
| `bes-derived-content-requested` | 3 文書の起点は同じ ID に対応する。個別 BES は未作成で、正本更新要求と明示要求が重なる場合の件数・識別規則は未確定                                                             | 個別 BES で確定後に再照合する。監視の通知集約をイベントの一意性の保証にしない |
| 完了・評価との関係              | 派生表示から正本の `status`、grade・finding、完了記録を変更しないため、既存 BPS 2 件の責務と衝突しない                                                                        | PJR-AK5V の照合に利用する                                                     |
| CDFD の個別 ID・閲覧の証跡      | 第 5.2 節の仮定・未決事項が残る                                                                                                                                               | CDFD の個別プロセス定義と閲覧確認の要否が決まった時点で 3 文書を照合する      |

### 5.4. 検証と後段への引き継ぎ

- `npx --no-install prettier --write`（BPS 3 文書と本個票）で整形した。
- `node --import tsx tools/catalog-validate-if-configured.mjs` は終了コード 0。BPS カタログと `based_on` を含めて検証成功。未作成文書や既存の根拠参照など、今回の変更外の警告は残る。
- `npm run validate:history-links` は終了コード 0。
- `node --import tsx src/specdojo.ts register build --project prj-0001` は終了コード 0。hook に対応する検査として、個票・参照・イベントを検証し、Git 管理外の派生表示を生成した。
- 文書 ID の収集 API を読み取りだけで使い、変更 4 文書の文書参照 49 件が実在することを確認した。索引ファイルは書き換えていない。`git diff --check` も成功。
- 親検証に指定された Markdown・frontmatter・Mermaid などの lint、schema・test は重複実行していない。親 runner が実施する。
- 型の grade は実行していない。統合後にオーケストレーターが行う。
- 保護された設定、成果物カタログ、`sf-index`、`bes-index`、`CHANGELOG.md`、登録簿一覧と個票のステータス項目は変更していない。result は後段の reporter・runner が記入する。

### 5.5. CHANGELOG に書く事項

なし。製品の業務仕様文書の追加であり、CLI の挙動変更はない。

## 6. 関連ドキュメント

- [[prj-0001:dct-business-model-bps|成果物カタログ（業務モデル／業務プロセス仕様）]]
- [[specdojo:bps-rulebook|業務プロセス仕様 作成ルール]]
- [[prj-0001:cdfd-overview|概念データフロー図（全体概要）]]
- [[prj-0001:cdfd-uc-schedule|スケジュール計画から完了まで]]
- [[prj-0001:sf-index|システム化機能一覧]]
- [[prj-0001:bes-index|業務イベント一覧]]
- [[prj-0001:bps-task-completion|タスク完了]]
- [[prj-0001:bps-deliverable-evaluation|成果物評価]]
- [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V：BPS 作成後の対応照合]]
