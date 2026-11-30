---
specdojo:
  id: prj-0001:pjr-av2x-bps-parallel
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
  registered_at: "2026-11-30T14:33:36Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-AK5V
---

# PJR-AV2X タスク実行の並行（P-07）の BPS を作る

## 1. 概要

業務プロセス領域 P-07 の BPS（bps-parallel-required・bps-parallel-isolation-work・bps-parallel-sync-integration・bps-parallel-main-promotion）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-parallel-required`・`bps-parallel-isolation-work`・`bps-parallel-sync-integration`・`bps-parallel-main-promotion` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-07 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-01）: 統合の後の grade（run-id `bps-a-2026-12-01`、sol-review-executor）で `bps-parallel-required` 74、`bps-parallel-isolation-work` 79、`bps-parallel-main-promotion` 78、`bps-parallel-sync-integration` 79 の needs-work になった。次の major を、今の runner の動き（exec の運用ガイド・設定ガイドとコード）に照らして直す。
  - `bps-parallel-required`: 枠が足りず着手を繰り延べた対象の予約を、誰がいつ外すかを書く。古い予約を回収できる状態（項目の状態・worktree・予約の lock）を、exec の運用ガイドに合わせて限定する。名前で指名した実行主体に同時実行の上限を当てるかを、exec の設定ガイドに合わせて 1 つに定める。
  - `bps-parallel-isolation-work`: E-02 で、重複が無いのに記録の確定（hook など）が失敗した場合の再開の条件を足す。E-01 の受入の条件を、新しい実行（予約を外す）と再実行（前回の未統合の予約を残す）に分ける。
  - `bps-parallel-main-promotion`: S-06 の完了条件を、確かめるだけの要求と削除する要求で分ける。S-02 で記録を確定できないとき（必須の記録の不足・commit の失敗）の扱いを、schedule の運用ガイドの実行記録の記帳の決まりに合わせて書く。T-01〜T-03 ごとの終了の条件をそろえる。
  - `bps-parallel-sync-integration`: 状態を追跡しない実行で、実行中の状態と着手の主体の確認を省くことを、入力の表と S-03・E-02 でそろえる。統合先の変更を取り込んで再開するときは成果検証へ戻ることを書く。E-04 の再開を、到達した点（転送・公開・成果の統合・取り込み）ごとに分ける。
  - 直すのは grade の major と明らかな誤りだけとする。minor・info は直さなくてよい。直さなかった指摘と理由を個票の対応結果に書く。
  - CDFD のプロセス ID（`P-07-01` などの枝番）の `_ASSUMPTION_` は、詳細の CDFD が無いことによる未決のため解かずに残す（人が決める）。
  - grade の指摘を確かめるときは、grade の結果の YAML（文書の id と同じ名前）を読む。結果の YAML は変えない。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。

## 4. 作業内容

| No  | 作業                                                                                                                                                      | 担当               | 状態 | メモ                                                                                                                                  |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 既存の P-07 の BPS 4 件、cdfd-overview、bes-index、sf-index、exec・worktree・schedule・register・ブランチの各ガイドを読み、並行実行に固有の動きを洗い出す | BA                 | done | 1 件ずつの流れは既存の `bps-task-*` を正本とし、並行に固有の判断（枠・変更範囲の予約・順番・同期・後片付け）だけを新しい 4 件に置いた |
| 2   | `bps-parallel-required`・`bps-parallel-isolation-work`・`bps-parallel-sync-integration`・`bps-parallel-main-promotion` を bps-rulebook に従って作る       | BA                 | done | 置き場は `docs/ja/product/010-business-specs/030-business-model/`。`status: draft`                                                    |
| 3   | 既存の BPS・sf-index・bes-index との食い違いを洗い出す                                                                                                    | BA                 | done | 「食い違い（PJR-AK5V の照合の材料）」に記載。カタログ・sf-index・bes-index は変えていない                                             |
| 4   | `npm run validate:history-links` と、親の検証（`lint:md`・`lint:mermaid` など）を通す                                                                     | BA                 | done | executor は対象ファイルの prettier・markdownlint と `validate:history-links` を流した。`lint:md`・`lint:mermaid` は親 runner が流す   |
| 5   | 型の grade を流す                                                                                                                                         | オーケストレーター | open | agent を起動するため executor では流さない。統合の後にオーケストレーターが流す                                                        |

## 5. 対応結果

### 5.1. 実施内容と成果物

業務プロセス領域 `P-07` のうち、複数のタスクを同時に進めるときの流れを、今の SpecDojo の動きから 4 件の BPS に復元した。

| 成果物                                                    | CDFD プロセス        | 扱う流れ                                                                                                         |
| --------------------------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [[bps-parallel-required\|並行実行受入]]                   | `P-07-01`            | 実行の枠・合流の可否、1 件ずつの照合、変更範囲の推定・予約・順番待ち、実行主体の同時実行の上限                   |
| [[bps-parallel-isolation-work\|分離と作業]]               | `P-07-02`            | タスクごとの作業場所と作業用の枝の用意、実行の記録の確定、作業場所の中だけでの作業、1 件の失敗の閉じ込め         |
| [[bps-parallel-sync-integration\|並行成果の検証・統合]]   | `P-07-03`・`P-07-04` | 検査の枠、終わった順の 1 件ずつの統合、登録簿の同期先への転送と取り込み、予約の解放                              |
| [[bps-parallel-main-promotion\|並行成果の記録・後片付け]] | `P-07-05`            | タスクごとの状態の記録、実行全体の記録のまとまり、作業場所と枝の片付け・保持、枠の解放、作業場所のない枝の確かめ |

成果物カタログ、sf-index、bes-index、既存の BPS、`CHANGELOG.md`、保護された設定は変えていない。

### 5.2. executor の判断

- 個別プロセス ID（`P-07-01`〜`P-07-05`）は現行の cdfd-overview に定義がないため、成果物カタログの `overview` に従った。既存の `bps-task-*` と同じ扱いで、各文書の未決事項に `_ASSUMPTION_` として残した。
- 1 件ずつの照合・遂行・検証・統合・記録の規則は既存の `bps-task-*` を正本として参照し、新しい 4 件には並行に固有の判断だけを置いた（規則の重複を避けるため）。
- `bps-parallel-required` は、カタログの `overview` の「worktree隔離の要否を確定する」ではなく、隔離を前提条件とした。現行の並行（`--parallel`・`--join`）は worktree 実行だけで許され、in-place では使えないため。
- 作業場所の用意（worktree・枝・依存・生成物・checkpoint）は 1 件の隔離実行でも同じ処理だが、既存の 1 件ずつの BPS に詳細がないため `bps-parallel-isolation-work` を用意の正本とした（同書の未決事項）。
- 文書 ID の「sync」は、登録簿の専用ブランチへの転送・取り込みと、再開時の統合先の取り込みと読んだ（`bps-parallel-sync-integration` の未決事項）。
- `bps-parallel-main-promotion` はカタログの名称・`overview`（記録・後片付け）に従い、develop から main への昇格は扱わなかった（同書の未決事項）。
- `based_on` はカタログの `depends_on` の推移閉包のうち直接の根拠にした `bes-index` と前段の `bps-parallel-*` に限った。`bps-task-*` は閉包の外のため、本文の wikilink でだけ参照した。

### 5.3. 食い違い（PJR-AK5V の照合の材料）

作る文書の側で合わせられないため直していない。

- 成果物カタログ: `bps-parallel-main-promotion` の ID は main への昇格を示すが、名称と `overview` は記録・後片付けを挙げる。develop から main への昇格（`branch-workflow-guide` の「project developをmainへ統合する」）はどの BPS にも置かれていない。
- 成果物カタログ: `bps-parallel-required` の `overview`「worktree隔離の要否を確定する」は、隔離を前提とする現行の並行と合わない。隔離の要否の判断は `bps-task-selection-preparation` の `S-05` にある。
- 成果物カタログ: `bps-parallel-sync-integration` の `overview` は登録簿の専用ブランチへの同期に触れていない。
- sf-index: `SF-EXEC-01` の業務プロセス仕様列と照合表の代表の BPS は `bps-parallel-required` だけを挙げる。worktree の隔離・統合・後片付けは `bps-parallel-isolation-work`・`bps-parallel-sync-integration`・`bps-parallel-main-promotion` が扱う。照合表の「BPS 本文との照合」も `未（Q-01）` のまま。
- sf-index: 照合表で `SF-EXEC-02`（成果物評価）の代表の BPS が `bps-task-selection-preparation` になっている。本文の機能一覧は `bps-deliverable-evaluation` を挙げており、照合表と一致しない。
- sf-task-execution: 関連 BPS の表が `bps-task-*` と `bps-parallel-*` を「未作成」としているが、いずれも作成済みになった。
- 既存の BPS: `bps-task-selection-preparation`・`bps-task-edit`・`bps-task-judgment-integration` と `bes-task-ready-selected` は `bps-parallel-*` をバッククォートで仮置きしている。作成済みになったので wikilink へ置き換えられる。範囲の境界（予約・順番待ち・統合の順番・後片付けを `bps-parallel-*` に置く）は新しい 4 件と一致する。
- bes-index: P-07 の起点イベント `bes-task-execution-requested` と、並列の詳細化 `bes-task-ready-selected` をそのまま使った。ID・発生元に食い違いはない。

### 5.4. CHANGELOG に書く事項

- なし（製品の業務仕様の文書を追加しただけで、CLI・設定・挙動は変えていない）。

### 5.5. 残課題

- 型の grade（作業内容の No 5）は、統合の後にオーケストレーターが流す。
- 各文書の `_ASSUMPTION_`・`_UNDECIDED_`、および「食い違い」の各項目は PJR-AK5V の照合で扱う。

## 6. 関連ドキュメント

- 成果物: [[bps-parallel-required]]、[[bps-parallel-isolation-work]]、[[bps-parallel-sync-integration]]、[[bps-parallel-main-promotion]]
- 境界を合わせた既存の BPS: [[bps-task-selection-preparation]]、[[bps-task-edit]]、[[bps-task-verification]]、[[bps-task-judgment-integration]]
- 照合先: [[cdfd-overview]]、[[bes-index]]、[[bes-task-ready-selected]]、[[sf-index]]、[[sf-task-execution]]
- 根拠: [[specdojo:exec-operation-guide]]、[[specdojo:exec-worktree-guide]]、[[specdojo:schedule-operation-guide]]、[[specdojo:register-operation-guide]]、[[specdojo:branch-workflow-guide]]、[[specdojo:exec-config-guide]]
- 追跡先: [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps]]
