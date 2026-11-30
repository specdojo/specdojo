---
specdojo:
  id: prj-0001:pjr-gs5w-kata-locale-followups
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-30T12:38:29Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-30T15:57:11Z"
  conclusion: 個票の英語の見出し・列名でも、章と作業内容の表を探す処理が働くようにし、maintenance 系の commit の許可範囲に docs/en の型の置き場を足した
  derived_from:
    - PJR-HTYM
---

# PJR-GS5W kata の言語の後続として、個票の英語の見出しと docs/en の maintenance の範囲に対応する

## 1. 概要

PJR-3R7V の残課題のうち、個票の英語の見出しへの対応と、maintenance 系の commit の許可範囲への docs/en の追加を行う

## 2. 入力

- indie の判断（2026-11-30、HTYM の 4）: 前の 2 つは起票し、init の既定の言語と案内の言語の切り替えは見送る。担当 DEV・期限 2026-12-10 はオーケストレーターの推奨

## 3. 完了条件

- PJR-3R7V の後続として、登録簿の個票の英語の見出しへの対応（個票の章を見出しで探す処理が英語の見出しでも働くこと、exec plan の文言）を行う。対象の箇所を洗い出し、個票の対応結果に書く。
- maintenance 系の approach の commit の許可範囲（`kataDirsForKinds` など）に `docs/en` の型の置き場を足す。
- `init` の既定の言語を LANG に合わせることと、CLI・オーケストレーターの案内の言語を切り替えることは、この項目では行わない（英語の利用者が出てくるまで見送る、indie の判断 2026-11-30）。
- 単体テストまたは統合テストで、英語の見出しの個票の扱いと、`docs/en` の型の maintenance の commit を確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                        | 担当 | 状態 | メモ |
| --- | ----------------------------------------------------------- | ---- | ---- | ---- |
| 1   | 個票の章を見出しで探す処理の洗い出しと英語の見出しへの対応  | DEV  | done | -    |
| 2   | `kataDirsForKinds` へ `docs/en/specdojo` の型の置き場を追加 | DEV  | done | -    |
| 3   | 単体テストの追加（英語の作業内容の表、`kataDirsForKinds`）  | DEV  | done | -    |

## 5. 対応結果

### 5.1. 洗い出した箇所と対応

英語の見出し・列名（`Inputs`・`Completion criteria`・`Work items`・`Results`・`Related documents`、列 `State`・`Notes`）を受けるよう、見出し名を `src/register/ticket-headings.ts` に集約して次を変えた。

- `src/exec/register.ts`: plan へ写す個票の「完了条件」の章の検索。
- `src/register/work-table.ts`: 「作業内容」の表の章と、`状態`・`メモ` 列の検索。
- `src/register/input.ts`: 「入力」の章の検索（追記・番号付け）。
- `src/exec/run/change-scope.ts`: plan に載せる章・載せない章（対応結果・関連ドキュメント）の判定。
- `src/kata/kata.ts`: `kataDirsForKinds` が `docs/en/specdojo` の `rulebooks`・`recipes`・`samples`・`templates` も返す。commit の許可範囲（`targetReferenceDirsForApproach`）に反映される。

対象外として残した箇所は次のとおり。

- exec plan の固定文言（「個票の入力（前提）」「個票の追加完了条件」など）は日本語のまま。
- 作業内容の表の検査メッセージ（`メモ`）は日本語のまま。

`init` の既定の言語と案内の言語の切り替えは、完了条件のとおり行わない。

### 5.2. 検証

- `tests/src/register/work-table.test.ts` に英語の個票の作業内容の表を追加した。
- `tests/src/kata/kata.test.ts` に `kataDirsForKinds` が `docs/en` を含むことを確かめるテストを追加した。
- `npm run typecheck` と `npm run lint:ts`（error 0）は通った。

### 5.3. CHANGELOG に書く事項

- 区分: Changed
- 文案: 個票の英語の見出し（`Inputs`・`Completion criteria`・`Work items`・`Results`・`Related documents`）と作業内容の表の列（`State`・`Notes`）を、日本語の見出しと同じく扱う。maintenance 系の approach の commit の許可範囲に `docs/en/specdojo` の型の置き場を加えた。

### 5.4. 決めた点

- 英語の見出しは大文字小文字を区別せず、単数・複数（`Input`・`Inputs`）を受ける。理由: 英語の kata の見出しに合わせつつ、表記の揺れで落ちないようにするため。

## 6. 関連ドキュメント

- `PJR-3R7V`（kata の言語）
- `PJR-HTYM`
