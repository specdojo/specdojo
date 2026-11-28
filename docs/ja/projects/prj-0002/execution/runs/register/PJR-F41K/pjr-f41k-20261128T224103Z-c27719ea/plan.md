---
specdojo:
  id: prj-0002:xep-pjr-f41k-20261128t224103z-c27719ea
  type: exec-plan
  rulebook: none
  task_id: PJR-F41K
  name: "prj-0002 のプロジェクトスコープを下書きする"
  mode: edit
  status: ready
  project_id: prj-0002
  origin: register
  owner: PM
  approach: draft
  targets:
    - prj-0002:prj-scope
---

# Edit Plan: PJR-F41K

## 1. このフェーズで行うこと

prj-0002 が specdojo-lp だけを扱い、specdojo 本体の修正は prj-0001、specdojo-assets は別の project が扱うことを、prj-scope の型に沿ってプロジェクトスコープに下書きする

## 2. 対象成果物

- `name`: prj-0002:prj-scope
- `depends_on`:  -
- `based_on`（対象成果物の frontmatter）: [[prj-0002:prj-overview]]
- 個票の `入力`: 下記「個票の入力（前提）」を参照。
- `overview`: 個票の概要・完了条件を参照する。
- `path`: `docs/ja/projects/prj-0002/020-project-definition/prj-scope.md`
- `result`: `docs/ja/projects/prj-0002/execution/runs/register/PJR-F41K/pjr-f41k-20261128T224103Z-c27719ea/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0002:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **PM**
- 責務: _MISSING_

このロールが重視するレビュー観点:

- 計画化可能性: 成果物の内容がタスク化、順序付け、所要時間見積もり、進捗確認に使える粒度になっているか。
- 依存関係・リスク・課題化: 後続成果物、Schedule、PJR に影響する依存、リスク、課題、変更要求が識別されているか。
- 管理・報告への接続: 進捗、課題、リスク、変更要求、決定記録へ転記すべき事項が分離されているか。

## 4. 進め方

draft は、文脈で任された範囲を調べて成果物を下書きする進め方である。雛形に人が記入した文脈を読み、調査・選定を任された範囲と、既に決まっている前提を区別する。未作成なら template を骨組みにし、既存の下書きがあればそれを尊重して加筆する。必要な型の新規整備は本タスクの範囲に含めず、申し送る。

人による文脈の記入が無い場合も、未作成なら template から下書きする。rulebook / recipe / sample と宣言された先行成果物・前提で根拠を確認できる内容を埋め、文脈が無いことを調査・選定の委任とは解釈しない。根拠のない値や未委任の判断は _TODO_ / _ASSUMPTION_ と次のアクションを残す。

### 4.1. 参照範囲

参照してよい文書・情報は次のとおり。存在する資料を実際に読み込む。宣言の無い項目は推測で補わない。

- rulebook（構造・必須要素・禁止事項）: `docs/ja/specdojo/rulebooks/prj-scope-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe（問い・組み立て方）: `docs/ja/specdojo/recipes/prj-scope-recipe.md`
- sample（完成例の粒度・文体・表現）: `docs/ja/specdojo/samples/prj-scope-sample.md`
- template（開始時の雛形）: `docs/ja/specdojo/templates/prj-scope-template.md`
- 対象成果物の `depends_on` 成果物と frontmatter の `based_on`（「対象成果物」に表示）。
- 「実装エビデンスと未作成の依存」に列挙した実装の根拠（読み取り専用）。
- プロジェクトコンテキスト（`project_context`）。
- 個票の `入力` とカタログの `brief`（「対象成果物」に表示。値が無いときは載せない）。
- 対象成果物内の文脈（`_CONTEXT_:` など、人が記入した指示）。
- 文脈で任された調査・選定に必要な外部の情報（出典つき）。

rulebook を構造の基準とし、書き方が文書間で矛盾する場合は rulebook を正とする。sample は形式の参考とし、その業務内容・固有名詞・値を対象成果物の事実として転記しない。`_MISSING_` は未宣言・未整備または非適用を示す。必要な型の欠落や内容の薄さは result に記録し、存在する型・対象成果物・上記の文脈を用いて進める。

### 4.2. 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

なし（`evidence_refs` 未指定またはカタログなし）。

実装エビデンスは現在動作の事実、rulebook は書き方、`depends_on` と個票の `入力` は意図された仕様の根拠として使い分ける。食い違いは実装へ無条件に合わせず、承認根拠のある現在動作だけを反映し、未承認の乖離は意図された仕様を保持して result に記録する。実装から目的・業務判断・将来方針を推測しない。

`depends_on` の「未作成」は参照できる本文がまだないことを示す。未作成の依存だけを理由に異常終了せず、存在する資料で進める。内容を推測で埋めず、必要な箇所は _TODO_ / _ASSUMPTION_ として、不足する根拠と次のアクションを残す。

### 4.3. 調査・下書きと具体化の許可

1. 文脈から、対象成果物の責務、固定された前提、調査・選定を任された範囲を特定する。指示が曖昧なら、任されていない範囲まで選定を広げない。
2. 文脈で任された範囲に限り「根拠のない具体化の禁止」を外し、外部の情報を調べて値を決めてよい。技術・設定値などを選ぶ場合は、出典を確認し、対象の前提と選定理由を説明する。
3. 選んだ値は成果物で「提案」と分かる形で示す。既存の決定事項や実装済みの事実として断定しない。出典と選定理由を result の `進め方と実践の型の適用` セクションに残す。
4. 任されていない範囲は従来どおり _TODO_ / _ASSUMPTION_ で残し、不足する根拠と次のアクションを記録する。外部調査で得た情報を理由に、未委任の業務判断や将来方針を決めない。
5. 成果物内の `_CONTEXT_:` は、指示を本文へ反映したら目印と元の指示を消し、元の指示を result に写す。元の指示と反映箇所を対にして記録する。executor / reporter pipeline では、元の指示と反映箇所を報告の `handoff` に書き、reporter と runner が result へ転記する。反映できない指示は削除せず、未反映の理由と次の行動を記録する。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result に記録する。grade result サイドカーは本タスクでは直接編集しない。

### 4.4. 判断根拠の記録

result の `進め方と実践の型の適用` セクションに、任された範囲、参照した型と文脈、選んだ提案値ごとの出典と選定理由、本文へ反映した元の指示、未決事項を記録する。外部の情報には URL・文書名など、後から出典へ到達できる情報を付ける。下書きの後は fully-guided で磨き込み、finalize で人が確定する。

## 5. 完了の狙い

この成果物が満たすべき狙い（成果物カタログの `done_criteria`）を、owner ロールの狙いと下流ロールの入力適合に分けて示す。「進め方」に従って実践の型に沿って記述する中で、owner の狙いを作成目標として満たすことを目指す。下流ロールの項目は、その文書から各ロールが自分の責務の成果物を作成できるよう入力として最低限成立させる範囲にとどめ、各ロールの内容を成果物に作り込まない（一文書一責務）。下流ロールの適合性検証や観点別の自己レビュー・修正ループは行わず、多観点での検証は後続の独立した review task に委ねる。

カタログの `done_criteria` はない。個票の完了条件と rulebook を完了基準とする。

## 6. 完了手順

1. 「このフェーズで行うこと」と「進め方」に従って成果物を更新する。
2. 「完了の狙い」を満たしているかを確認し、不足があれば加筆・補強する（観点別の自己レビューや再確認ループは行わない）。
3. 共通規約に従って、必要な整形・静的検査を実行する。
4. result に実施内容・変更ファイル・進め方と実践の型の適用を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。

## 7. 異常終了の条件

- 実行に必要なツール・パッケージの依存を解決できない、対象ファイルのパスが特定できない、または lint/test 未解消の場合は異常終了する（終了コード 1）。
- 未作成の `depends_on` と `evidence_refs` の欠落だけでは異常終了しない。未作成の依存の内容は推測せず _TODO_ / _ASSUMPTION_ と次のアクションを残す。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は claim / complete / reopen / block を記録せず、終了コードと標準エラー出力で runner に結果を返す。

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- indie の決定（2026-11-29）: prj-0002 は specdojo-lp（../specdojo-lp）を作り、公開し、保つための project である。specdojo 本体の修正は prj-0001 の責務とする。specdojo-assets は別に作る project で扱い、prj-0002 の範囲から外す。
- 目的は、今後 prj-0002 と prj-0001 の範囲で誤解が出ないようにすること（indie の依頼、2026-11-29）。分担の詳細は prj-0002 の運用メモ（pm-orchestrator-playbook）の「prj-0001 との分担」の章にある。
- 2026-11-29 に、本体の修正にあたる prj-0002 の PJR-P8G7（README と package.json の紹介文）と PJR-KGH2（概要ガイド）を reject し、prj-0001 の PJR-3FPD・PJR-N31G へ移した。具体例として使ってよい。
- 雛形は deliverable scaffold で作成済み（commit 15c680fa37）。

## 個票の追加完了条件

個票が定める次の条件と rulebook を満たす。

カタログの `done_criteria` はない。個票の完了条件と rulebook を完了基準とする。

成果物の frontmatter に `specdojo.id: prj-0002:prj-scope` と `specdojo.rulebook: specdojo:prj-scope-rulebook` を維持・記入する。

- prj-scope-rulebook の章構成と必須の表に沿って、プロジェクトスコープの `_TODO_` を埋める。recipe・sample・template を参照する。
- 対象範囲（In）に specdojo-lp の制作・公開・保守が、スコープ外（Out）に specdojo 本体の修正（prj-0001 が扱う）と specdojo-assets の変更（別に作る project が扱う）が、それぞれ理由とともに書かれている。
- 境界の判断の仕方が、運用メモの「prj-0001 との分担」の章と矛盾しない。分担の表を丸ごと再掲せず、運用メモを参照する。
- 書く事実は、本個票の入力と prj-0002 の登録簿の記録で確かめられるものに限る。確かめられない事実（目的の数値、期間、関係者の合意など）は推測で埋めず、`_UNDECIDED_` で残す。
- frontmatter の `based_on` が指すプロジェクト概要（`prj-0002:prj-overview`）は prj-0002 にまだない。参照を残すか外すかを executor が決め、決めた内容と理由を本個票の対応結果と報告の `handoff` に書く。
- 対象の成果物と本個票のほかのファイルは変えない。
- `npm run lint:md:changed` と `npm run lint:fm:changed` が通る。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0002/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
