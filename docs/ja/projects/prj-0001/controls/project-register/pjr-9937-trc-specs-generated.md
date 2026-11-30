---
specdojo:
  id: prj-0001:pjr-9937-trc-specs-generated
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-30T12:40:49Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-30T15:57:20Z"
  conclusion: "仕様の文書の relations.satisfies と本文の @req: tag から、要求→仕様のトレースを生成し、存在しない要求を指す仕様と仕様の無い要求を検出するコマンドを足した"
  derived_from:
    - PJR-RJV2
---

# PJR-9937 要求→仕様のトレースを、仕様の文書の relations.satisfies から生成できるようにする

## 1. 概要

要求→テストに続き、要求→仕様のトレース（trc-requirements-to-specs）も手で書く文書から生成のビューに変える

## 2. 入力

- indie の判断（2026-11-30、RJV2）: 案 A（relations.satisfies から生成する）。担当 DEV・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 要求→仕様のトレース（`trc-requirements-to-specs`）を、仕様の文書の frontmatter の `relations.satisfies` と要求の文書から生成できるようにする。生成のコマンドは、PJR-32BZ の `specdojo test-docs generate` に足すか、別のコマンドにするかを executor が決め、理由を書く。
- 要求項目の単位の対応の書き方（仕様の文書のどこに要求の項目 ID を書くか）を決め、`trc-requirements-to-specs` の rulebook と sample を生成のビューの形に改める。仕様の無い要求と、存在しない要求を指す仕様を検出する。
- 単体テストまたは統合テストで、生成と検出を確かめる。型の grade は統合の後にオーケストレーターが opus の評価者で流す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                                        | 担当               | 状態 | メモ                                                                                                                                                                                       |
| --- | ----------------------------------------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | コマンドの置き場・設定の形と、項目の単位の対応の書き方・検査の種別を決める                                  | DEV                | done | 決めた内容と理由は「対応結果」の「決めたこと」                                                                                                                                             |
| 2   | `src/trace/` に、仕様の文書の読み込み・対応づけ・検査・文書の生成と CLI（`specdojo trace specs`）を実装する | DEV                | done | 要求文書の読み込みと表の解析は `src/test-docs/` のものを使う（`readRequirementSource` を export した）                                                                                     |
| 3   | 単体テストで、生成・検出・手で書く章の引き継ぎ・`--check` を確かめる                                        | DEV                | done | `tests/src/trace/specs-generate.test.ts`（9 件）                                                                                                                                           |
| 4   | `trc-requirements-to-specs` の rulebook と sample を生成のビューの形に改める                                | DEV                | done | rulebook に「対応の書き方」「生成の手段」と検査の種別の表を足し、sample を生成した形に書き直した                                                                                           |
| 5   | コマンドリファレンスに `trace` の節を足す                                                                   | DEV                | done | [[specdojo:command-reference\|CLIコマンドリファレンス]] の trace                                                                                                                           |
| 6   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証を通す                                | DEV                | open | 親の runner が実行する。executor は `npx tsc -b`・変更したファイルへの `npx eslint`・`npx vitest run tests/src/trace tests/src/test-docs` で確かめた。結果は result の検証の記録で確かめる |
| 7   | 型の grade を opus の評価者で流す                                                                           | オーケストレーター | open | 完了条件により、統合の後にオーケストレーターが流す。executor は実行しない                                                                                                                  |

## 5. 対応結果

仕様の文書の `relations.satisfies` と本文の `@req:<要求文書ID>:<項目ID>` から、要求→仕様のトレース（`trc-requirements-to-specs`）を生成するコマンド `specdojo trace specs --config <path>` を実装した。

- 入力: 設定の YAML に、要求文書（`test-docs generate` と同じ `path`・`item_pattern`・`items`・`population`・`id`）、仕様の抽出範囲（ファイルまたはディレクトリと `id_pattern`）、出力先、`id`・`title`・`based_on`・`context` を書く。
- 出力: rulebook の章（目的と適用範囲・トレース対象の前提・トレースマトリクスと対応しない仕様の表・充足状況サマリ・ギャップと対応方針・変更履歴と更新ルール）を書く。「目的と適用範囲」「ギャップと対応方針」「変更履歴と更新ルール」と frontmatter の `status` は前の版から引き継ぐ。初回は `_TODO_` の仮置きとギャップの雛形を出す。
- 判定: 対応仕様が無ければ `未着手`、すべて `ready` で本文に `_UNDECIDED_`・`_TODO_` が無ければ `充足`、それ以外は `一部充足`。
- 検査: 存在しない要求を指す仕様（`unknown-id`）と仕様の無い要求（`unsatisfied`）を既定で終了コード 1 にする。母集団外の参照（`out-of-population`）、`relations.satisfies` に無い要求文書を本文で指す（`undeclared-relation`）、要求文書を宣言したが項目 ID を書いていない（`document-only`）、どの要求項目にも対応しない仕様（`unmapped-spec`）は警告とし、`--fail-on` で止める種別を変えられる。`--check` は書き込まず、差があれば終了コード 1 にする。

### 5.1. 決めたこと

- コマンドの置き場: `test-docs generate` に足さず、新しいトップレベルの `trace` の下に `specs` を置いた。`test-docs` はテストのレポートを入力にテストの文書を作る責務で、要求→仕様はテストのレポートを使わず仕様の文書だけを読むため、同居させると設定（`catalogs`・`reports` が要らない）と責務が混ざる。`trace` は型付き参照から作るトレースのビューの置き場とし、要求の項目 ID の読み方と表の解析は `src/test-docs/` のものを使い回した。
- 項目の単位の対応の書き方: frontmatter の `relations.satisfies` には要求文書の ID を書き、項目 ID は本文にインラインコードで `@req:<要求文書ID>:<項目ID>` と書く。schema の `idRef` は英小文字・数字・ハイフン・コロンだけを許し、`BAC-01` のような英大文字の項目 ID と名前空間の `:` が衝突するため、項目 ID を frontmatter に入れられない。書式は要求→テストの tag と同じにして、2 つのトレースで項目 ID の表記を揃えた。置き場は、その項目を充足する記述のある章とし、別の対応表は作らない（二重の正本を避ける）。
- 数える条件: 要求文書を `relations.satisfies` で宣言し、かつ本文に項目 ID を書いた組だけを数える。正本の型付き参照（`relations`）から辿れない対応を数えないためで、本文だけの参照は `undeclared-relation` の警告で知らせる。項目 ID が ID 参照の形に合う要求文書（`req-r1-001` のような英小文字の ID）は、`relations.satisfies` に項目 ID を直接書いた場合も数える（旧 sample の書き方を読めるようにするため）。
- 充足状況のギャップ: 仕様の本文に残る `_UNDECIDED_`・`_TODO_` を未決事項として数え、ギャップに出す。旧 rulebook はギャップに未決事項を書くことを求めており、生成でこれを拾う手段がほかに無いため。
- 優先して解消する要求と理由: 旧 rulebook は充足状況サマリに求めていたが、サマリは生成する章のため、作成者が書く「ギャップと対応方針」の章へ移した（`trc-requirements-to-tests` の PJR-32BZ と同じ扱い）。
- sample の要求項目 ID: 既定の項目 ID の形（英大文字 2 字以上・ハイフン・数字）で拾えるよう、`req-r1-001` から `REQ-001` に改めた。旧 ID を参照するのは過去の plan・result だけで、成果物に影響はない。

### 5.2. 残課題

- 本リポジトリには、生成の設定を置いた実際のプロジェクトの `trc-requirements-to-specs` はまだない。適用するプロジェクトで設定を置き、`--check` を CI に入れるかは、適用のときに決める。
- `trc-requirements-to-tests-rulebook` の「単体・内部結合・外部結合は仕様の文書の単位で結ぶ」は本コマンドとは独立で、変えていない。
- 型の grade は、統合の後にオーケストレーターが opus の評価者で流す（作業内容の 7）。

### 5.3. CHANGELOG に書く事項

- 区分: Added
- 行の文案: `specdojo trace specs` を追加した。仕様の文書の `relations.satisfies` と本文の `@req:<要求文書ID>:<項目ID>` から、要求→仕様のトレース（`trc-requirements-to-specs`）を生成し、存在しない要求を指す仕様と仕様の無い要求を終了コード 1 で知らせる。手で書く章と `status` は前の版から引き継ぎ、`--check` で生成の結果が古い文書を検出する。
- 区分: Changed
- 行の文案: `trc-requirements-to-specs-rulebook` と sample を、`specdojo trace specs` で生成するビューの形に改めた。項目の単位の対応は、仕様の本文に `@req:<要求文書ID>:<項目ID>` で書く。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-32bz-test-docs-generator|PJR-32BZ テストのレポートとテストコードの tag から、テストの対象別の文書とトレースの表を生成するコマンドを作る]]、[[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
- 影響先: [[specdojo:trc-requirements-to-specs-rulebook|トレーサビリティ（要求→仕様）作成ルール]]、[[specdojo:trc-requirements-to-specs-sample|駄菓子屋きぬや 要求と仕様の対応（初期リリース）]]、[[specdojo:command-reference|CLIコマンドリファレンス]]
- 追跡先: PJR-RJV2（方針の判断）
