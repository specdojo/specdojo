---
specdojo:
  id: prj-0001:xer-pjr-9937-20261130t144134z-9dc3334f
  type: exec-result
  task_id: PJR-9937
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9937/20261130T144134Z-9dc3334f/plan.md
  started_at: "2026-11-30T14:41:39.523Z"
  completed_at: "2026-11-30T14:53:54.397Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `specdojo trace specs` を実装し、仕様の文書の `relations.satisfies` と本文の `@req:&lt;要求文書ID&gt;:&lt;項目ID&gt;` から `trc-requirements-to-specs` を生成し、存在しない要求を指す仕様（`unknown-id`）と仕様の無い要求（`unsatisfied`）を終了コード 1 で検出できるようにした。rulebook・sample を生成のビューの形に改め、コマンドリファレンスに trace の章を足し、単体テスト 9 件を追加して、個票の作業内容・対応結果を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+54 / -2 行
- `docs/ja/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md`: 変更、+76 / -61 行
- `docs/ja/specdojo/samples/trc-requirements-to-specs-sample.md`: 変更、+47 / -52 行
- `src/specdojo.ts`: 変更、+2 / -0 行
- `src/test-docs/config.ts`: 変更、+1 / -1 行
- `src/trace/command.ts`: 追加、+62 / -0 行
- `src/trace/specs-analyze.ts`: 追加、+253 / -0 行
- `src/trace/specs-config.ts`: 追加、+86 / -0 行
- `src/trace/specs-generate.ts`: 追加、+146 / -0 行
- `src/trace/specs-render.ts`: 追加、+202 / -0 行
- `src/trace/specs-types.ts`: 追加、+73 / -0 行
- `tests/src/trace/specs-generate.test.ts`: 追加、+274 / -0 行

## 3. 申し送り

- コマンドの置き場: `test-docs generate` に足さず、新しいトップレベルの `trace specs` にした。`test-docs` はテストのレポートを入力にする責務で、要求→仕様は仕様の文書だけを読むため。要求文書の読み込みと表の解析は `src/test-docs/` を使い回した（`readRequirementSource` を export）。
- 項目の単位の対応の書き方: `relations.satisfies` には要求文書の ID、項目 ID は仕様の本文にインラインコードで `@req:&lt;要求文書ID&gt;:&lt;項目ID&gt;` と書く。schema の `idRef` が英小文字のみを許し、`BAC-01` のような ID と名前空間の `:` が衝突するため。宣言と本文の項目 ID の両方がある組だけを数え、本文だけの参照は `undeclared-relation` の警告にする。項目 ID が ID 参照の形に合うときは、`relations.satisfies` に直接書いたものも数える。
- 仕様の本文に残る `_UNDECIDED_`・`_TODO_` を未決事項としてギャップに出し、`一部充足` にする。「優先して解消する要求と理由」は作成者が書く「ギャップと対応方針」の章へ移した。sample の要求項目 ID は `req-r1-001` から `REQ-001` に改めた（既定の項目 ID の形で拾うため。旧 ID を参照するのは過去の plan・result だけ）。
- CHANGELOG に書く事項（Added / Changed の文案）は個票の「CHANGELOG に書く事項」に記載した。
- 残作業: 型の grade は、統合の後にオーケストレーターが opus の評価者で流す（個票の作業内容の 7 は `open`）。実際のプロジェクトへの生成の設定の配置と、`--check` を CI に入れるかは、適用のときに決める。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
