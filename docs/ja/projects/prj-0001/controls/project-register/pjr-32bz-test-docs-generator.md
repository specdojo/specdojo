---
specdojo:
  id: prj-0001:pjr-32bz-test-docs-generator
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
  registered_at: "2026-11-29T22:56:59Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-30T01:16:14Z"
  conclusion: specdojo test-docs generate で、JUnit XML・Playwright の JSON とテストコードの tag から、テストの対象別の文書とトレースの表を生成できるようにした
  derived_from:
    - PJR-N8ZH
---

# PJR-32BZ テストのレポートとテストコードの tag から、テストの対象別の文書とトレースの表を生成するコマンドを作る

## 1. 概要

JUnit XML や Playwright の JSON レポーターとテストコードの tag から、テストの対象別の文書とトレースの表を生成し、テストの無い要求と存在しない ID を検出するコマンドを作る

## 2. 入力

- PJR-N8ZH の決定（案 B、indie の承認 2026-11-30）から分けた後続の作業
- 担当 ARC・期限 2026-12-31 はオーケストレーターの推奨で、indie が承認した

## 3. 完了条件

- PJR-N8ZH の決定内容に従い、テストのレポート（JUnit XML、Playwright の JSON レポーター）とテストコードの tag・annotation から、テストの対象別の文書とトレースの表を生成するコマンドを実装する。コマンドの名前と置き場（`index` や `catalog` の下、新しいサブコマンドなど）は executor が決め、理由を書く。
- 要求の ID の書き方の決まり（tag の形）を決め、テストの無い要求と存在しない ID を指すテストを検出して、終了コードで知らせられるようにする。
- 自動化しないテストのケース（手で書く表）を生成の結果に取り込めるようにする。
- 単体テストまたは統合テストで、2 つの形式のレポートからの生成、ID の検出、手で書くケースの取り込みを確かめる。
- コマンドリファレンスに記述を足す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                           | 担当 | 状態 | メモ                                                                 |
| --- | ---------------------------------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | コマンドの名前・置き場・設定の形と、tag の書式・検査の種別を決める                             | ARC  | done | 決めた内容と理由は「対応結果」の「決めたこと」                       |
| 2   | `src/test-docs/` に、レポートの読み込み・要求文書の読み込み・検査・文書の生成と CLI を実装する | ARC  | done | `specdojo test-docs generate`                                        |
| 3   | 単体テストで、2 つの形式からの生成・ID の検出・手で書くケースの取り込みを確かめる              | ARC  | done | `tests/src/test-docs/`（15 件）                                      |
| 4   | コマンドリファレンスに `test-docs` の節を足す                                                  | ARC  | done | [[specdojo:command-reference\|CLIコマンドリファレンス]] の test-docs |
| 5   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証を通す                   | ARC  | open | 親の runner が実行する。結果は result の検証の記録で確かめる         |

## 5. 対応結果

テストのレポートと tag から、テストの対象別の文書とトレースの表を生成するコマンド `specdojo test-docs generate` を実装した。

- 入力: 設定の YAML（`--config`）に、要求文書、段ごとのカタログ概要（`<level>-index`）・レポート・出力先、トレースの表の出力先を書く。対象の term・概要・確かめる要求項目・テストコードの場所・根拠仕様は、カタログ概要の対象の表から読む。
- レポート: Playwright の JSON レポーター（tag・annotation・`skip`・`fixme`・プロジェクトをまたぐ結果のまとめ）と JUnit XML（Vitest・Playwright のテスト名の区切り、テスト名に埋め込んだ tag、`<property>`、`failure`・`skipped`）を読む。複数のレポートを合わせ、結果のないテストは `未実行` にする。
- 出力: `<level>-<term>.md`（概要・生成の前提・テストの一覧・実行結果のサマリ・自動化しないテストのケース）と `trc-requirements-to-tests.md`（前提・トレースマトリクス・参照の表・充足状況サマリ・ギャップと対応方針）を、各 rulebook の章と列で書く。`atc`・`stc` は要求・優先度の列と優先度別のサマリ、ほかの段は区分別のサマリにする。
- 検査: 存在しない ID（`unknown-id`）とテストの無い要求（`untested`）を既定で終了コード 1 にする。母集団外の参照、term に割り当てていない要求の tag、term に割り当てたのにテストのない要求、どの対象にも入らないテストは警告として出し、`--fail-on` で止める種別を変えられる。`--check` は書き込まず、生成した結果が既存の文書と違えば終了コード 1 にする。
- 手で書くケース: 前の版の文書の「自動化しないテストのケース」の章を残し、その表の `case_id`・要求・優先度・結果をサマリの件数・`relations.verifies`・トレースの表に数える。トレースの表は「目的と適用範囲」「ギャップと対応方針」「変更履歴と更新ルール」の章を残す。

### 5.1. 決めたこと

- コマンドの名前と置き場: 新しいトップレベルの `test-docs` の下に `generate` を置いた。`catalog` は成果物カタログの判定と生成、`index` は doc id の索引を扱い、どちらもテストのレポートを入力にしないため、同居させると責務が混ざる。生成の動詞は、`build` が `build --only` の内部互換の入口に使われているため `generate` にした。
- 入力の指定: 段・レポート・出力先の組み合わせが複数あるため、引数ではなく設定の YAML にした。term と確かめる要求項目はカタログ概要の対象の表を正本として読み、設定で上書き・追加だけできるようにした（対象を設定とカタログ概要の 2 か所に書かせないため）。設定の中のパスは現在のディレクトリからの相対パスにした。
- tag の書式: `trc-requirements-to-tests-rulebook` と各段の rulebook（PJR-0GMT）が決めた `@req:<要求文書ID>:<項目ID>` と `@p0`〜`@p2` に従った。`<項目ID>` の後ろの `:<下位項目>` は上位の項目への対応とする。要求文書 ID は frontmatter の `id` の名前空間を除いた部分を既定にした（tag の区切りの `:` と衝突しないため）。
- テストコードの tag の読み方: テストコードを直接解析せず、レポートに載る tag・annotation を読む。プロダクトの言語や道具に依存しない（PJR-N8ZH の決定）ためで、テストの一覧を実行せずに得るには `playwright test --list --reporter=json` のレポートを並べる。
- 項目 ID の拾い方: 要求文書の見出しの先頭と表の先頭列にある ID を拾い、既定の形を英大文字 2 字以上にした（BAC の下位項目 `C-01` を拾わないため）。初期の受入に含めない項目（例: 運用開始後に判定する SC）があるため、`items` で母集団を絞れるようにし、残りは母集団外の参照として扱う。
- テストの無い要求の判定: どの段にもテストも自動化しないケースもない母集団の項目とした（trc の充足状況の `未着手` に当たる）。term に割り当てたのにその term にない要求は、段の割り当ての問題として警告に分けた。
- 生成の日付は文書に書かない: 同じ入力から同じ文書を生成し `--check` で差を見られるようにするため。生成日・版・実施期間は設定の `context` に書く。

### 5.2. 残課題

- `atc`・`stc`・`etc`・`itc`・`utc` の rulebook と `trc-requirements-to-tests-rulebook` の「生成の手順」と `_UNDECIDED_`（生成のコマンドは PJR-32BZ で実装する）は、手作業の手順のまま残っている。本コマンドを使う手順へ置き換える作業は、型の改訂として別に起票する（rulebook の改訂は本項目の完了条件に含まないため、変えていない）。
- `trc-requirements-to-tests-rulebook` は、充足状況サマリに作成者が書く「優先する要求項目と理由」を求める。本コマンドはサマリの章を生成するため、この記述は「ギャップと対応方針」の章に書く運用とした。rulebook の改訂（PJR-JE7C）で扱いを決める。
- Vitest の JUnit XML は tag を出さないため、単体などの段は tag に頼らない（PJR-N8ZH の決定どおり、項目単位で結ぶのは受入・総合だけ）。

### 5.3. CHANGELOG に書く事項

- 区分: Added
- 行の文案: `specdojo test-docs generate` を追加した。JUnit XML・Playwright の JSON レポーターとテストコードの tag（`@req:<要求文書ID>:<項目ID>`・`@p0`〜`@p2`）から、テストの対象別の文書（`<level>-<term>`）とトレースの表（`trc-requirements-to-tests`）を生成し、存在しない ID とテストの無い要求を終了コード 1 で知らせる。手で書く「自動化しないテストのケース」は前の版から引き継いで数える。`--check` で生成の結果が古い文書を検出する。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-n8zh-test-docs-generated-from-code|PJR-N8ZH テストの対象別の文書を、コードとテストのレポートから生成する方針を決める]]、[[specdojo:trc-requirements-to-tests-rulebook|トレーサビリティ（要求→テスト）作成ルール]]、[[specdojo:atc-rulebook|受入テストカタログ 対象別 作成ルール]]
- 影響先: [[specdojo:command-reference|CLIコマンドリファレンス]]
- 追跡先: PJR-0GMT（テストの段の rulebook と sample）、PJR-JE7C（トレースの型）
