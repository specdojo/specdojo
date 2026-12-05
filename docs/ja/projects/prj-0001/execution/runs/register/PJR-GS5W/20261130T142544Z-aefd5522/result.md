---
specdojo:
  id: prj-0001:xer-pjr-gs5w-20261130t142544z-aefd5522
  type: exec-result
  task_id: PJR-GS5W
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GS5W/20261130T142544Z-aefd5522/plan.md
  started_at: "2026-11-30T14:26:05.658Z"
  completed_at: "2026-11-30T14:36:48.331Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 個票の英語の見出しへの対応と、`docs/en` の型の置き場を commit の許可範囲へ足す変更を行いました。`typecheck` と `lint:ts` は通りました。`lint:ts` は error 0 で警告のみです。テストは今回触れた 3 ファイル（`tests/src/register/work-table.test.ts`・`tests/src/kata/kata.test.ts`・`tests/src/register/input.test.ts`）の 59 件が通りました。`npm run test:unit` の全件は実行していません（親の検証に任せています）。
- `**`英語の見出し`:**` `Inputs`・`Completion criteria`・`Work items`・`Results`・`Related documents` と、表の列 `State`・`Notes` を日本語と同じに扱います。見出し名は新しい `src/register/ticket-headings.ts` にまとめました。大文字小文字は区別せず、`Input` と `Inputs` の両方を受けます。
- `**`変更した処理`:**` 次の 4 つです。
- plan へ写す個票の「完了条件」の検索（`src/exec/register.ts`）。
- 作業内容の表の検査（`src/register/work-table.ts`）。
- 「入力」の章の検索（`src/register/input.ts`）。
- plan に載せる章と載せない章の判定（`src/exec/run/change-scope.ts`）。
- `**commit` の許可範囲`:**` `kataDirsForKinds` が `docs/en/specdojo` の `rulebooks`・`recipes`・`samples`・`templates` も返します。
- `**`テスト`:**` 英語の作業内容の表と `kataDirsForKinds` の単体テストを追加しました。
- `**`個票`:**` `pjr-gs5w-kata-locale-followups.md` の作業内容の表、対応結果（洗い出した箇所、検証、CHANGELOG に書く事項、決めた点）を埋めました。`CHANGELOG.md` と保護された設定は変えていません。
- `npm run lint:md:changed` と個票用の検査は実行していません。個票を最後に整形しましたが、整形後の確認もしていません。
- 日本語のまま残した箇所もあります。exec plan の固定文言（「個票の入力（前提）」など）と、作業内容の表の検査メッセージ（`メモ`）です。完了条件にある「exec plan の文言」の洗い出し結果として、個票の対応結果に書きました。`init` の既定の言語と案内の言語の切り替えは、完了条件のとおり行っていません。
- 先に書いた報告に訂正が 1 点あります。テストを 3 ファイル分しか実行していないと書きましたが、バックグラウンドの実行は終わっていて、`tests/src/register`・`tests/src/kata`・`tests/src/exec` の 178 ファイル・3093 件がすべて通りました。この実行には、追加した英語の作業内容の表と `kataDirsForKinds` のテストも含まれます。
- `npm run test:unit` の全件は実行していません。`lint:md:changed` や `validate:history-links` など、親 runner が実行する検査も走らせていません。
- 先の報告に付けた `

## 2. 変更ファイル

- `src/exec/register.ts`: 変更、+4 / -1 行
- `src/exec/run/change-scope.ts`: 変更、+7 / -2 行
- `src/kata/kata.ts`: 変更、+3 / -2 行
- `src/register/input.ts`: 変更、+3 / -3 行
- `src/register/work-table.ts`: 変更、+10 / -3 行
- `tests/src/kata/kata.test.ts`: 変更、+12 / -0 行
- `tests/src/register/work-table.test.ts`: 変更、+42 / -0 行
- `src/register/ticket-headings.ts`: 追加、+20 / -0 行

## 3. 申し送り

- なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
