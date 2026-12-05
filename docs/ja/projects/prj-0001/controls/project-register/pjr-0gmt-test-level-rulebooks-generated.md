---
specdojo:
  id: prj-0001:pjr-0gmt-test-level-rulebooks-generated
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T22:58:53Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-30T01:38:24Z"
  conclusion: テストの段（utc・itc・etc・stc・atc）の rulebook と sample と tsp-index を、対象別の文書をテストコードとレポートから生成する方針に改め、生成の手順を specdojo test-docs generate の手順にした
  derived_from:
    - PJR-N8ZH
---

# PJR-0GMT テストの段の rulebook と sample を、対象別の文書を生成する方針に改める

## 1. 概要

utc・itc・etc・stc・atc と tsp-index の rulebook と sample を、対象別の文書はテストコードとレポートから生成し、手で書くのは自動化しないテストだけにする方針に改める。単体テストに画面の部品のテストを含める

## 2. 入力

- PJR-N8ZH の決定（案 B、indie の承認 2026-11-30）から分けた後続の作業
- 担当 ARC・期限 2026-12-31 はオーケストレーターの推奨で、indie が承認した

## 3. 完了条件

- PJR-N8ZH の決定内容に従い、テストの段（utc・itc・etc・stc・atc）の概要（`<level>c-index`）と対象別（`<level>c-<term>`）の rulebook と sample、tsp-index の rulebook と sample を改訂する。
- 対象別の文書は、テストコードとテストのレポートから生成するビューとし、手で書くのは自動化しないテストのケースだけにする。生成の手順は、PJR-N8ZH の生成のコマンドの todo の実装に合わせて書く。実装の前に書く部分は `_UNDECIDED_` で残し、理由を書く。
- 単体テストの rulebook と sample に、画面の部品のテスト（1 つの部品を描画し、依存を差し替える）を含め、除外の表を直す。テストの単位を部品ごとに切らない決まりは残す。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが opus の評価者で流し、pass でなければ同じ項目の次の回として直す。
- 作業を終える前に `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-11-30）: 型の grade（opus）で改訂した 22 件はすべて pass だった。PJR-32BZ で `specdojo test-docs generate` を作ったため、各段の対象別の rulebook（utc・itc・etc・stc・atc）に残る「生成の手順」の手作業の手順と、生成のコマンドが未実装という `_UNDECIDED_` を、コマンドを使う手順（設定の YAML、レポートの形式、出力先、`--check` などはコマンドリファレンスの記述に合わせる）に置き換える。ほかの記述は変えない。直した後に、型の grade はオーケストレーターが opus の評価者で流す。

## 4. 作業内容

| No  | 作業                                                                      | 担当 | 状態 | メモ                                                                                 |
| --- | ------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------ |
| 1   | 対象別（`<level>c-<term>`）の rulebook 5 本を生成のビューに改める         | ARC  | done | utc・itc・etc・stc・atc の rulebook を全面改訂                                       |
| 2   | 概要（`<level>c-index`）の rulebook 5 本と tsp-index の rulebook を改める | ARC  | done | 対象の表とテストコードの共通規則を加え、「ケース表の共通カラム」を置き換えた         |
| 3   | 単体テストに画面の部品のテストを含め、除外の表を直す                      | ARC  | done | `utc-index-rulebook`・`utc-index-sample`・`tsp-index` の rulebook と sample に反映   |
| 4   | 対象別と概要の sample 10 本と tsp-index の sample を改める                | ARC  | done | 対象別は生成したビューの例、概要は対象の表とテストコードの書き方の例にした           |
| 5   | 型の grade                                                                | ARC  | done | 1 回目の統合後にオーケストレーターが opus で流し、22 件すべて pass                   |
| 6   | 対象別の rulebook 5 本の「生成の手順」をコマンドの手順に置き換える        | ARC  | done | 2 回目。`specdojo test-docs generate` の手順に改め、`_UNDECIDED_` を除いた           |
| 7   | 2 回目の型の grade                                                        | ARC  | open | agent を起動するため executor では流さない。統合後にオーケストレーターが opus で流す |

## 5. 対応結果

### 5.1. 実施内容

- 対象別の rulebook（`utc-rulebook`・`itc-rulebook`・`etc-rulebook`・`stc-rulebook`・`atc-rulebook`）を、概要の対象の表・テストコード・テストのレポートから生成するビューの形式に改めた。章は「概要」「生成の前提」「テストの一覧」「実行結果のサマリ」「自動化しないテストのケース」（etc は任意の「実行運用メモ」を加える）とし、手で書くのは自動化しないテストのケース（と etc の実行運用メモ）だけにした。「トレース」の表・`trace_key`・自動化したテストの `case_id`・`perspective_key` をやめた。
- 概要の rulebook（`utc-index-rulebook`・`itc-index-rulebook`・`etc-index-rulebook`・`stc-index-rulebook`・`atc-index-rulebook`）は、「ケース表の共通カラム」を「テストコードの共通規則」（観点＝最上位の `describe`、テスト名＝条件と期待値、状態の指定、レポートの形式、自動化しない理由、どの term にも属さないテストの検査）に置き換え、分割基準の章に対象の表（根拠仕様またはテストで確かめる要求項目、テストコードの場所）を加えた。stc・atc は対象の表の「確かめる要求項目」を段の割り当てとし、`@req:` tag と優先度の tag（`@p0`〜`@p2`）を規則にした。
- 単体テスト: `utc-index-rulebook` に、1 つの画面の部品を描画し API・状態管理・ルーターを差し替えるテストを含めた。term を部品ごとに切らない決まり（悪い例の `utc-checkout-button`）は残した。除外の表の「UI操作・画面遷移・DOM操作」を「ページをまたぐ遷移・見た目の回帰」に直し、依存の扱いに部品の API・状態管理・ルーターを加えた。
- `tsp-index-rulebook`: SSOT の分担、位置づけの図、単体テストの範囲、自動化・回帰方針の要件（道具・レポートの形式・手動に残す範囲）を改めた。
- sample 11 本を上の形式に合わせて改めた。対象別の sample は生成したビューの例とし、検査の例（`todo`・`fixme`・存在しない ID・`未実施`）を含めた。
- 生成の手順は PJR-32BZ のコマンドが未実装のため、各対象別の rulebook に手作業の手順を書き、コマンドの名前・入力の指定・出力先が決まっていないことを理由に `_UNDECIDED_` で残した。
- 2 回目（2026-11-30）: 対象別の rulebook 5 本の「生成の手順」を、`specdojo test-docs generate` を使う手順（レポートの出力、設定の YAML の `catalogs`・`requirements`・`context`、生成の実行、サマリの確認、CI の `--check`）に置き換え、生成のコマンドが未実装という `_UNDECIDED_` を除いた。設定の項目と検査の種別はコマンドリファレンスの `test-docs` を正本として参照し、再掲しない。ほかの記述は変えていない。

### 5.2. 決めた内容と理由

- 対象別の文書の手で書く範囲は「自動化しないテストのケース」だけにした（etc は実行運用メモも残す）。PJR-N8ZH の決定どおりで、責務・対象外・境界は概要の対象の表と分配表、テストコードに移した。
- 根拠仕様（単体・内部結合・外部結合）と確かめる要求項目（総合・受入）は概要の対象の表に書き、対象別の文書へ写す形にした。「人が決めるのはどの要求をどの段で確かめるかだけで、カタログ概要に書く」という PJR-N8ZH の案に合わせた。
- 観点は最上位の `describe`、条件と期待値はテスト名で表すことにした。生成元のレポート（JUnit XML・Playwright JSON）にどちらも含まれ、プロダクトの言語に依存しないため。
- 自動化しないテストのケースだけ `case_id`（`<level>-<term>-manual-<nnn>`）を残した。実施記録・受入確認記録から参照するため。自動化したテストはパスとテスト名で識別する。
- 総合・受入の優先度は tag（`@p0`〜`@p2`）で持つことにした。`stc-index`・`atc-index` の合格基準が優先度で集計するため。単体・内部結合・外部結合は品質ゲートが失敗 0 件のため、優先度を持たない。
- 総合・受入の自動化しないケースは「要求」列に tag と同じ書式で要求の ID を書くことにした。手動のケースにはテストコードがなく、要求との対応を他に置く場所がないため。
- `stc-index-sample` の確かめる要求項目は、TSP の総合テストの出口条件（BAC-01〜BAC-03 と AC-05・AC-02）と改訂前の根拠の列に合わせた。
- 2 回目: `specdojo test-docs generate` は etc の「テストの一覧」の「外部 ID」列を出さず、「実行運用メモ」の章を引き継がない（`src/test-docs/render.ts` が引き継ぐのは「自動化しないテストのケース」だけ）。`etc-rulebook` の列と章は「ほかの記述は変えない」に従って残し、生成の後に手で補う手順と、その間は etc の段を CI の `--check` から外すことを `_UNDECIDED_` で書いた。
- 2 回目: 「生成の前提」の「生成の手段（手作業かコマンドか）」は、trc の rulebook が手作業の生成を認めているため変えていない。

### 5.3. CHANGELOG に書く事項

- 区分: Changed
- 文案: テストの段（utc・itc・etc・stc・atc）の対象別カタログを、テストコードとテストのレポート（JUnit XML・Playwright JSON）から生成するビューに改めた。手で書くのは自動化しないテストのケースだけとし、「トレース」の表・`trace_key`・ケース表の共通カラムをやめ、カタログ概要に対象の表とテストコードの共通規則を加えた。単体テストに画面の部品のテストを含めた。

### 5.4. 残課題

- 2 回目の型の grade（opus）をオーケストレーターが統合後に流す。
- `specdojo test-docs generate` で etc の「外部 ID」列（annotation）と「実行運用メモ」の章の引き継ぎに対応するか、`etc-rulebook` の列と章を見直すかを決める項目を起こすことを提案する。
- `test-document-scope-standard` は対象別カタログを「ケースの SSOT」「`trace_key` の一次情報」とし、`*c-index` に「ケース表の共通カラム」を置く記述が残る。本項目の対象外のため変えていない。改訂を別の項目に分けることを提案する。
- `trc-requirements-to-tests-sample` の「確かめる段の割り当て」（BAC-01 と AC-01 だけ受入・総合、ほかは受入だけ）が、`stc-index-sample` の対象の表（BAC-02・BAC-03・AC-02・AC-05 も総合）と食い違う。改訂前の `stc-index-sample` の根拠の列とも食い違っていた。また SC-01・AC-03 を自動化した受入テストで確かめる例になっており、本項目で自動化しないケースとした `atc-sample` と食い違う。trc の sample の見直しで揃えることを提案する。
- `trc-requirements-to-tests-rulebook` の生成の手順はテストコードの `@req:` tag だけを集める。総合・受入の自動化しないケースの「要求」列も生成元に含めるよう、trc の rulebook と PJR-32BZ の生成のコマンドに加えることを提案する。
- `dct-test-specs.yaml` の目録の記述（対象別カタログの説明）は本項目で変えていない。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-n8zh-test-docs-generated-from-code]]
- 影響先: [[specdojo:utc-rulebook]]、[[specdojo:utc-index-rulebook]]、[[specdojo:itc-rulebook]]、[[specdojo:itc-index-rulebook]]、[[specdojo:etc-rulebook]]、[[specdojo:etc-index-rulebook]]、[[specdojo:stc-rulebook]]、[[specdojo:stc-index-rulebook]]、[[specdojo:atc-rulebook]]、[[specdojo:atc-index-rulebook]]、[[specdojo:tsp-index-rulebook]]
- 追跡先: [[prj-0001:pjr-32bz-test-docs-generator]]、[[prj-0001:pjr-je7c-trc-tests-from-tags]]、[[specdojo:test-document-scope-standard]]、[[specdojo:trc-requirements-to-tests-sample]]
