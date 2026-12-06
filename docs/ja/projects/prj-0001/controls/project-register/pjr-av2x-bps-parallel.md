---
specdojo:
  id: prj-0001:pjr-av2x-bps-parallel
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
  registered_at: "2026-11-30T14:33:36Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-06T04:21:51Z"
  conclusion: P-07 の並行の BPS（bps-parallel-required・isolation-work・sync-integration・main-promotion） を作り、型の grade で全本が pass した。残る minor は最後の手直しとした方針に従い個票の対応結果に記録して止める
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
- 3 回目の実行（2026-12-01）: 2 回目の後の grade（run-id `bps-a2-2026-12-01`、sol-review-executor）で `bps-parallel-required` 94・`bps-parallel-main-promotion` 91 になり、`bps-parallel-isolation-work` 84・`bps-parallel-sync-integration` 81 が残った。この 2 件だけを直す。
  - `bps-parallel-isolation-work`: 未決事項の当面の扱い（用意の失敗では予約を外す）を、E-01 の再実行の場合（前回の未統合の予約を残す）と食い違わないように直す。運用・検証の章が本文の 31% あるため、共通の正本の再掲を参照に置き換えて 30% を下回るように縮める。
  - `bps-parallel-sync-integration`: S-02 で統合できないタスクも結果の記述を通し、実施内容と検証の結果を確定してから後片付けへ渡すように、S-02 の出力・完了条件と分岐を直す（後に続く `bps-parallel-main-promotion` の S-02 は残したタスクの計画と結果を記録へまとめる）。
  - 直すのは major だけとし、2 回目までに直した点を崩さない。これを最後の手直しとし、残った指摘は個票の対応結果に書いて止める。
  - CDFD のプロセス ID の `_ASSUMPTION_` は解かずに残す。grade の結果の YAML（文書の id と同じ名前）を読んで指摘を確かめ、結果の YAML は変えない。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 2 回目の実行（2026-12-06、型の grade の指摘への対応。利用者の判断）:
  - 型の grade（2026-12-05 夜、opus-review-executor）が needs-work とした `bps-parallel-required`（85 点、`docs/ja/projects/prj-0001/execution/grade/results/bps-parallel-required.yaml`）・`bps-parallel-isolation-work`（85 点、`docs/ja/projects/prj-0001/execution/grade/results/bps-parallel-isolation-work.yaml`）・`bps-parallel-sync-integration`（89 点、`docs/ja/projects/prj-0001/execution/grade/results/bps-parallel-sync-integration.yaml`）・`bps-parallel-main-promotion`（88 点、`docs/ja/projects/prj-0001/execution/grade/results/bps-parallel-main-promotion.yaml`） の指摘を 1 件ずつ確かめ、直すか、直さない理由を個票の対応結果に表（指摘・判断・直した箇所）で書く。grade の結果のファイルは変えない。
  - 指摘のうち `bps-task-selection-preparation`（PJR-XXHP で同時に手直しする）との段の対応に関わるものは、XXHP の手直しの後の内容と食い違わないようにする。XXHP の文書は変えない。
  - pass した BPS の文書と、成果物カタログ・sf-index・bes-index は変えない。frontmatter の `status` は `draft` のままにする。
  - 直した文書の型の grade は、統合の後にオーケストレーターが流す。

## 4. 作業内容

| No  | 作業                                                                                                                                                      | 担当               | 状態 | メモ                                                                                                                                       |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 既存の P-07 の BPS 4 件、cdfd-overview、bes-index、sf-index、exec・worktree・schedule・register・ブランチの各ガイドを読み、並行実行に固有の動きを洗い出す | BA                 | done | 1 件ずつの流れは既存の `bps-task-*` を正本とし、並行に固有の判断（枠・変更範囲の予約・順番・同期・後片付け）だけを新しい 4 件に置いた      |
| 2   | `bps-parallel-required`・`bps-parallel-isolation-work`・`bps-parallel-sync-integration`・`bps-parallel-main-promotion` を bps-rulebook に従って作る       | BA                 | done | 置き場は `docs/ja/product/010-business-specs/030-business-model/`。`status: draft`                                                         |
| 3   | 既存の BPS・sf-index・bes-index との食い違いを洗い出す                                                                                                    | BA                 | done | 「食い違い（PJR-AK5V の照合の材料）」に記載。カタログ・sf-index・bes-index は変えていない                                                  |
| 4   | `npm run validate:history-links` と、親の検証（`lint:md`・`lint:mermaid` など）を通す                                                                     | BA                 | done | executor は対象ファイルの prettier・markdownlint と `validate:history-links` を流した。`lint:md`・`lint:mermaid` は親 runner が流す        |
| 5   | 型の grade を流す                                                                                                                                         | オーケストレーター | done | 1 回目の統合の後に run-id `bps-a-2026-12-01` で流され、4 件とも needs-work（74・79・78・79）になった                                       |
| 6   | 2 回目の実行: grade の major を、exec・worktree・schedule・register の各ガイドとコードに照らして直す                                                      | BA                 | done | 「2 回目の実行（grade の major の修正）」に記載。minor・info は直していない                                                                |
| 7   | 2 回目の修正後の型の grade を流す                                                                                                                         | オーケストレーター | done | run-id `bps-a2-2026-12-01` で実施済み。required 94・main-promotion 91、isolation-work 84・sync-integration 81                              |
| 8   | 3 回目の実行: isolation-work と sync-integration の指定された major を直す                                                                                | BA                 | done | 「3 回目の実行（最後の手直し）」に修正・判断・残す指摘を記載                                                                               |
| 9   | 最後の手直しの統合後に型の grade を流す                                                                                                                   | オーケストレーター | done | 2026-12-05 夜に opus-review-executor で実施。4 件とも needs-work（required 85・isolation-work 85・sync-integration 89・main-promotion 88） |
| 10  | 2 回目の実行（2026-12-06）: 型の grade の指摘を 1 件ずつ確かめ、直すか直さない理由を記録する                                                              | BA                 | done | 「型の grade の指摘への対応（2026-12-06）」に表で記載                                                                                      |
| 11  | 2026-12-06 の手直しの統合後に型の grade を流す                                                                                                            | オーケストレーター | open | agent を起動するため executor では実行できない。統合の後にオーケストレーターが流す                                                         |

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

### 5.5. 2 回目の実行（grade の major の修正）

grade（run-id `bps-a-2026-12-01`）の major を次のように直した。根拠は各ガイドのほか、runner のコード（`src/exec/run/schedule-mode.ts`・`src/exec/run/schedule-prepare.ts`・`src/exec/run/register-mode.ts`・`src/exec/run/register-worktree.ts`）である。

| 成果物                                                    | 直した点                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [[bps-parallel-required\|並行実行受入]]                   | `S-06` の繰り延べでは runner がその時点で予約を取り消し、次の機会に `S-03` から取り直すとした（コードは provider の枠が足りないと準備の予約を取り消す）。`S-04` の古い予約の回収を、終端の項目と、作業場所も lock もない未着手（register の open・schedule の todo）の項目に限り、待機・実行中・停止中・lock の残る・確かめられない予約を外さないとした。上限は register の隔離した実行では指名の有無にかかわらず段ごとに当て、それ以外の指名と schedule の再開には当てないとした。予約が外れる例外を補足に挙げ、受入観点に「回収しない予約」を足した |
| [[bps-parallel-isolation-work\|分離と作業]]               | `E-02` の再開を、重なり（利用者が確定・解除）と、重なりのない確定の失敗（原因を直して再実行し、`S-01` で作業場所を使い直して `S-03` をやり直す）に分けた。`E-01` の受入観点を新しい実行（予約を外す）と再実行（前回の未統合の予約を残す）に分け、確定の失敗の受入観点を足した                                                                                                                                                                                                                                                                         |
| [[bps-parallel-sync-integration\|並行成果の検証・統合]]   | 前提条件・`S-03`・`E-02` を、状態を追跡する実行だけに当て、追跡しない実行では確認を省くとそろえた。統合先の変更を取り込んで再開するときは `S-01` の成果検証からやり直すとした（トリガーの補足と `E-03`）。`E-04` の後に到達点（転送・公開・成果の統合・取り込み）ごとの確認先・残す成果・復旧の完了条件・再開の表を置き、終了点に成果の統合の後に止まった場合を足した。統合の後に失敗した場合に予約を外し再開で統合を繰り返さないことはコードに従った                                                                                                 |
| [[bps-parallel-main-promotion\|並行成果の記録・後片付け]] | 終了点を `T-01`〜`T-03` ごとに分けた。`S-06` の完了条件を、確かめるだけの要求（一覧を示し消さない）と削除の要求に分けた。`S-02` の完了条件を、確定できなかった記録を作業ツリーに残して次の操作を示す場合を含めて書き直し、`E-04`（必須の記録の不足・確定の失敗）と受入観点を足した（Schedule実行運用ガイドの「実行記録の記帳」に従う）                                                                                                                                                                                                                |

決めた点と理由:

- 名前で指名した実行主体への上限は、exec設定ガイドの「auto 選択以外では register の worktree の executor/reporter pipeline に適用し、その他の明示指定には適用しない」と、register の実行が指名の有無によらず provider の枠を取るコードから、register の隔離した実行では指名しても当てると読んだ。
- 重なりのない記録の確定の失敗の再開は、ガイドに専用の手順がない。作業場所の再利用（起点が一致すれば使い直す）から、同じ指示の再実行で `S-03` をやり直すと書いた。
- grade の `vp-qe-config-validity`（未解決の `_ASSUMPTION_` が残る）は、CDFD のプロセス ID の未決を人が決めるため直していない。
- 直さなかった minor・info: 冗長さ（`vp-arc-conciseness`、sample との大きさの比と運用・検証の章の割合を含む）、required の F009（統合の後の再判定の検証）、isolation-work の F011（1 件の隔離実行のトリガー）、sync-integration の F008（`E-01` の受入行）。main-promotion の F007（記録の不足の検証）は `E-04` の受入観点を足したことで併せて扱った。直さない理由は、ticket の指示で major と明らかな誤りだけを直すためである。

### 5.6. 3 回目の実行（最後の手直し）

grade の結果の YAML（run-id `bps-a2-2026-12-01`）を読み、個票で指定された 2 件の major だけを直した。required と main-promotion、および grade の結果の YAML は変えていない。

| 成果物                                                  | 修正と根拠                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [[bps-parallel-isolation-work\|分離と作業]]             | 未決事項の当面の扱いを、新しい実行では予約を解放し、再実行では前回の未統合の予約を保持する、と `E-01` と受入観点にそろえた（F001・F005・F006・F007・F009）。根拠は [[specdojo:exec-operation-guide\|exec運用ガイド]] の「変更範囲が重なる項目の順番待ち」。用意の担当と単独実行への適用、準備失敗の扱いの説明を正本への参照にまとめた（F004）。受入条件は削っていない                                                                              |
| [[bps-parallel-sync-integration\|並行成果の検証・統合]] | `S-02` で統合可否によらず結果を記述して runner が確認し、その後に統合可と不可を分岐させた。統合不可でも実施内容・検証結果・停止理由を持つ結果と証跡を、未統合の変更・保持した作業場所とともに記録・後片付けへ渡す。入力に実行計画を加え、処理・出力・`E-01`・受入観点を対応付けた（F001・F002・F006・F009・F010）。正本は [[bps-task-verification\|成果検証]] の処理と [[bps-task-judgment-integration\|成果統合・実行結果記録]] の `S-01`〜`S-03` |

executor の判断と検証:

- 結果の記述に失敗した場合は `E-05` として、[[bps-task-judgment-integration|成果統合・実行結果記録]] の `E-01` に対応付けた。成果・証跡・作業場所・予約を保持して記述の失敗として中断し、結果を確認するまで後続へ渡さない。記述だけをやり直してから統合可否で分岐する。後続の main-promotion の `S-02` は記録をまとめる処理であり、結果の記述の代わりにはならないためである。
- isolation-work の運用・検証の章の割合は、grade の文字数計測関数と共通観点の見出し設定で 28%（1,832 / 6,431 字）になり、30% を下回る。型の grade は起動していない。
- 新しい実行と再実行の予約の区別、重なりのない確定失敗からの再開、状態追跡の有無、変更取り込み後の成果検証への戻り、同期の到達点別の復旧は維持した。
- 対象 3 ファイルの Prettier・markdownlint、`npm run validate:history-links`、hook の `node --import tsx tools/catalog-validate-if-configured.mjs` は成功した。カタログは対象外の未作成文書・再エクスポートなどの警告を出すが終了コードは 0。`lint:md`・`lint:mermaid` などの親検証は runner が実行する。

残す指摘（この実行で手直しを終える）:

- isolation-work: F002（単件 BPS と重なる担当境界）、F003（sample との比）、F008（単独実行の入口）は minor のため対象外。F010（未解決の仮定）は、CDFD のプロセス ID を含む人の判断待ちであり、個票の指示に従って残した。
- sync-integration: F003・F004・F005（冗長さ・大きさの指標）は minor のため対象外。F007（主要例外の受入）は `E-01` の結果引き渡しを確認する行だけを今回の major の修正に合わせて追加し、`E-04` の公開失敗・取り込み失敗からの復旧の受入行は追加していない。F008（完了条件の充足）のうち今回指定された結果の経路以外の追加対応は対象外とし、2 回目までの条件を維持した。F011（CDFD などの未解決の仮定）は人の判断待ちとして残した。
- 残った指摘はこの対応結果と報告の申し送りに記録し、追加の手直しはしない。未決の判断は PJR-AK5V の照合へ渡す。

### 5.7. 型の grade の指摘への対応（2026-12-06）

grade の結果の YAML（2026-12-05 夜、opus-review-executor）の指摘を 1 件ずつ確かめた。grade の結果のファイル、成果物カタログ、sf-index、bes-index、XXHP の文書は変えていない。`status` は `draft` のまま。根拠は [[specdojo:exec-operation-guide|exec運用ガイド]] の「実行中の register worktree 実行へ後から合流する」「変更範囲が重なる項目の順番待ち」、[[specdojo:exec-worktree-guide|exec worktree運用ガイド]] の「prepare」「merge」、[[specdojo:branch-workflow-guide|ブランチワークフローガイド]] の「SpecDojo execを実行する」である。

`bps-parallel-required`（85 点）:

| 指摘       | 判断       | 直した箇所                                                                                                                                                                      |
| ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F001・F010 | 直した     | 待ち解除の起点 `T-03`（発生元は並行成果の検証・統合）を足し、開始点・順番待ちの記録の後続を合わせた                                                                             |
| F002       | 直さない   | カタログの `overview` の変更が要る。個票の指示でカタログは変えない。未決事項に残し、PJR-AK5V の照合へ渡す                                                                       |
| F003       | 直した     | 個別受入の結果を実行受入の `S-01`〜`S-05` を通過した着手の記録の前の対象とし、`S-06` で枠のある対象だけ実行受入の `S-06` に従い着手を記録するとした                             |
| F004       | 直した     | トリガーの補足から繰り延べの言い直しを削り `S-06` を正本にした。前提条件の隔離の行を削った（`T-01` と `E-03` で足りる）                                                         |
| F005・F006 | 直さない   | 大きさの指標（minor）。言い直しを削ったが、受入観点を足したため比は大きく下がらない。判断に要る条件を削らないため                                                               |
| F007・F014 | 直した     | `T-02` の不成立を、方式違いは `E-03`、合流できない種類の実行・枠満杯は `E-01` に分け、`E-03` の検出条件から合流先の種類を外した                                                 |
| F008・F009 | 直した     | 受入観点に「待ちが解けた後の着手」を足した                                                                                                                                      |
| F011       | 一部直した | 「候補なし」「範囲の一部不明」の行を足した。名前の指名と schedule 再開に上限を当てない経路の行は足していない（minor。`S-06` の補足で条件を定めている）                          |
| F012       | 直した     | 「回収しない予約」を、応答のある実行中の先行（順番待ち）と、止まった・確かめられない先行（`E-02`）の 2 行に分けた。本文の補足にも実行中の先行は順番待ちと書いた                 |
| F013       | 直した     | 出力に「対象なしの記録」を足し、`S-02` の完了条件に記録を書いた                                                                                                                 |
| F015       | 直した     | `S-06` の枠の扱いを表の後の箇条書きへ分けた                                                                                                                                     |
| F016       | 直した     | 「作業主体」を「実行主体」へそろえた                                                                                                                                            |
| F017・F018 | 直した     | 合流の範囲の `_ASSUMPTION_` は exec運用ガイドに「合流できるのは register の worktree 実行どうしだけ」とあり事実として確かめられたため、トリガーの補足へ移して未決事項から外した |

`bps-parallel-isolation-work`（85 点）:

| 指摘             | 判断     | 直した箇所                                                                                                                                                                                                                                                                      |
| ---------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F001・F002・F007 | 直した   | 待ち解除は並行実行受入の `T-03` で判定し直してから `T-01` で届く経路に一本化し、本書の待ち解除のトリガーを外した                                                                                                                                                                |
| F003             | 直した   | `S-04` の担当の禁止の再掲を削った（タスク遂行が正本）                                                                                                                                                                                                                           |
| F004             | 直した   | `S-05` は判定と `E-03` への分岐だけにした                                                                                                                                                                                                                                       |
| F005・F006       | 直さない | 大きさの指標（minor）。再掲を削り未決事項を減らしたが、受入観点を 2 行足した                                                                                                                                                                                                    |
| F008             | 直した   | 停止の記録の確定条件と `E-01` の処置に、作れなかった場合はその事実を記録するとし、受入観点「作業場所を作れない」を足した                                                                                                                                                        |
| F009・F013       | 直した   | 用意の担当（runner）と `S-02` の失敗の区分の `_ASSUMPTION_` は、exec worktree運用ガイドの「prepare」（runner の処理、install・生成の失敗は準備の失敗）と exec運用ガイド（準備中の失敗の予約の解放、再実行の未統合予約の保持）で確かめられたため、本文に移して未決事項から外した |
| F010             | 直した   | 「統合先の作業の経路」を「統合先の枝の履歴」にした                                                                                                                                                                                                                              |
| F011             | 直した   | 1 件ずつの隔離実行の入口 `T-02`（発生元は実行受入）を足し、受入観点を足した。用意の置き場の決定だけを `_UNDECIDED_` として残した                                                                                                                                                |
| F012             | 直した   | `E-02` の再開を、同じ指示の再実行で `S-01` から用意をやり直し、作成済みの作業場所は使い直す、未作成なら作る、とした                                                                                                                                                             |

`bps-parallel-sync-integration`（89 点）:

| 指摘             | 判断                 | 直した箇所                                                                                                                             |
| ---------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| F001・F003・F007 | 直した               | 前提条件・`S-03`・`E-03` を、統合対象と重なる確定待ち・未確定の変更だけで止めるとし、重ならない確定待ちは退避して戻すと書いた          |
| F002             | 直した               | `S-02` の CDFD プロセスに `P-07-04` を併記した                                                                                         |
| F004             | 直した               | `S-04` の補足から `S-05` と重なる一方向の取り込みの説明を削った                                                                        |
| F005             | 直さない             | 大きさの指標（minor）。受入観点を足したため                                                                                            |
| F006・F008・F009 | 直した               | 受入観点に「同期先の公開の失敗」「統合の後の停止」を足した。取り込みの停止は「統合の後の停止」の行で確かめる                           |
| F010             | 直した               | 「task owner」を「owner ロール」にした（required の `T-02` も同じ）                                                                    |
| F011             | 直した（扱いの変更） | 「sync」の読みは現行の動きで確かめられる事実ではなく、カタログの範囲の決定待ちのため、`_UNDECIDED_` として PJR-AK5V の照合へ渡すとした |

待ち解除の引き渡し先を並行実行受入の `T-03` へ変えたため、`S-06` と出力「解いた予約」の後続も合わせた。

`bps-parallel-main-promotion`（88 点）:

| 指摘                   | 判断     | 直した箇所                                                                                                                                                          |
| ---------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F001・F006・F008・F010 | 直した   | 入力「予約した変更範囲と実行の枠」を `T-01`・`T-02` で必須に限り、前提条件も `T-03` では使わないとした                                                              |
| F002                   | 直さない | カタログの `overview`（`P-07-05`）を現行 CDFD（`P-07-04` まで）へ合わせる変更が要る。カタログは変えない。PJR-AK5V の照合へ渡す                                      |
| F003                   | 直した   | `E-01`・`E-03` と重なる補足 2 行を削った                                                                                                                            |
| F004・F005             | 直さない | 大きさの指標（minor）。補足を削ったが受入観点を 1 行足した                                                                                                          |
| F007・F009             | 直した   | 受入観点に「確定だけの失敗」（復旧後に残した記録がまとまりに入る）を足した                                                                                          |
| F011                   | 直した   | 出力「解放した枠」の確定条件に検査の枠を足した                                                                                                                      |
| F012                   | 直した   | `E-01` を作業場所の削除の失敗にも広げ、統合と完了を取り消さず、`S-05` の枠の解放を続けるとした                                                                      |
| F013                   | 直した   | register 系の記録のまとまりの `_ASSUMPTION_` は、ブランチワークフローガイドの「SpecDojo execを実行する」で確かめられたため、`S-02` の補足へ移して未決事項から外した |

XXHP との対応: [[bps-task-selection-preparation|実行受入]] の手直し後の内容（`S-01`〜`S-05` の照合、`S-05` の隔離方法の決定、`S-06` の着手の記録）に合わせ、並行実行受入の `S-02`・`S-06` と分離と作業の `T-02` を書いた。XXHP の文書は変えていない。

### 5.8. 残課題

- 2026-12-06 の手直しの型の grade（作業内容の No 11）は、統合の後にオーケストレーターが流す。
- 4 件の文書に `_ASSUMPTION_` は残っていない。`_UNDECIDED_` と「食い違い」の各項目は PJR-AK5V の照合で扱う。

## 6. 関連ドキュメント

- 成果物: [[bps-parallel-required]]、[[bps-parallel-isolation-work]]、[[bps-parallel-sync-integration]]、[[bps-parallel-main-promotion]]
- 境界を合わせた既存の BPS: [[bps-task-selection-preparation]]、[[bps-task-edit]]、[[bps-task-verification]]、[[bps-task-judgment-integration]]
- 照合先: [[cdfd-overview]]、[[bes-index]]、[[bes-task-ready-selected]]、[[sf-index]]、[[sf-task-execution]]
- 根拠: [[specdojo:exec-operation-guide]]、[[specdojo:exec-worktree-guide]]、[[specdojo:schedule-operation-guide]]、[[specdojo:register-operation-guide]]、[[specdojo:branch-workflow-guide]]、[[specdojo:exec-config-guide]]
- 追跡先: [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps]]
