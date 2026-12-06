---
specdojo:
  id: prj-0001:xer-pjr-xday-20261206t044358z-6cccf2bd
  type: exec-result
  task_id: PJR-XDAY
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XDAY/20261206T044358Z-6cccf2bd/plan.md
  started_at: "2026-12-06T04:44:04.372Z"
  completed_at: "2026-12-06T04:58:30.123Z"
  agent: opus-executor
  block_reason: "parent validation failed: test-unit"
---

# Edit Result

## 1. 実施内容

- 移行のお知らせの仕組みを実装しました。`notice.schema.yaml`、最初のお知らせ `templates/notices/run-records-relocation.yaml`、`specdojo notice list` と `notice apply` を追加しました。`notice apply` は `register add --batch` で todo を 1 回だけ起票し、`--dry-run` に対応します。起票した個票に残す `notice:&lt;id&gt;` の印で、同じお知らせを 2 回は起票しません。
- `doctor` は当てはまるお知らせを警告として示し、`update` は実行後に同じ内容を表示します。単体テストと統合テストを追加し、コマンドリファレンスと quick-start ガイドも更新しました。
- 検証では、executor の個別検査と runner の `lint:ts`、`lint:md:changed`、`lint:fm:changed`、`test:docs`、`test:integration`、`validate:schema`、`typecheck` が成功しました。
- runner の `npm run test:unit` は失敗しました。`tests/src/shared/git-environment-isolation.test.ts` が、`src/notice/notice.ts` の 266 行目と 267 行目の git 起動に `gitEnvironment()` が使われていないことを検出しています。このため、完了とはできません。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/quick-start-guide.md`: update の後と doctor に出る移行のお知らせと、`notice apply` の使い方を追記しました。
- `docs/ja/specdojo/references/command-reference.md`: `notice list` と `notice apply` のコマンド仕様（`--project`、`--dry-run`、`--commit` など）を追記しました。
- `src/commands/doctor.ts`: 当てはまる移行のお知らせを `[!!] notice &lt;project-id&gt;` の警告として示すようにしました。
- `src/commands/update.ts`: update の実行後にお知らせを示す処理を呼び出すようにしました。
- `src/specdojo.ts`: `notice` コマンド群を CLI に登録しました。
- `src/update/run.ts`: update の後に当てはまるお知らせを示すフックを追加しました。
- `tests/src/update/run.test.ts`: update の後のお知らせ表示について、テストを追加・更新しました。
- `docs/specdojo/schemas/v1/notice.schema.yaml`: お知らせの定義（ID、対象の版、当てはまるかの判定、すること、完了の確かめ方）の schema を新規作成しました。
- `src/notice/command.ts`: `notice list` と `notice apply` の CLI コマンドを新規実装しました。
- `src/notice/notice.ts`: お知らせの読み込み、宣言的な条件による判定、起票済みの検出、todo の起票を新規実装しました。
- `templates/notices/run-records-relocation.yaml`: 最初のお知らせとして、古い置き場の実行記録を `dist/migrations/migrate-run-records.js` で移す手順を定義しました。
- `tests/src/notice/notice.integration.test.ts`: 表示、dry-run、1 回だけの起票、2 回目は起票しないこと、当てはまらない project、同期ブランチの印を検証する統合テストを追加しました。
- `tests/src/notice/notice.test.ts`: お知らせの判定と読み込みを検証する単体テストを追加しました。

## 3. 申し送り

- 差し戻し: runner の `npm run test:unit` が失敗しています。原因は `src/notice/notice.ts:266` と `:267` の git 起動に `env: gitEnvironment()` が渡されていないことです。修正してから再実行してください。executor 自身の部分実行では検出されていませんでした。
- オーケストレーターの定義と skill `specdojo-onboarding` の変更は保護された設定のため反映していません。変更案は executor の `handoff` と個票の対応結果にあります。
- 保護された設定の変更案（承認の後に反映）: `.agents/specdojo-orchestrator.agent.md` の「セッションの始めと終わり」に、次の箇条を「始めるとき」の後へ足す（本文をバイト一致で保つ薄いラッパーと配る原本にも同じ変更が要る）。 - 始めるとき（移行のお知らせ）: `npx specdojo doctor` を流す。担当する project の `[!!] notice &lt;project-id&gt;` の行があれば、`npx specdojo notice apply --project &lt;project-id&gt; --dry-run` で起票する todo の題・完了条件・作業内容を確かめ、「承認の聞き方」の順で起票を提案する。承認を得たら `--dry-run` を外し、`--by specdojo-orchestrator --commit` で起票する。起票済みのお知らせは `doctor` に出ないため、同じ提案を繰り返さない。ほかの project のお知らせは起票せず、出ていることだけを伝える。 節全体の全文案は個票の対応結果「オーケストレーターの定義の変更案」にある。
- 保護された設定の変更案（承認の後に反映）: skill `specdojo-onboarding`（配る原本 `templates/agent-skills/specdojo-onboarding/SKILL.md` と `.agents/skills/specdojo-onboarding/SKILL.md`）の「1. 状況を読む（聞かない）」の箇条の最後に次を足す。 - `npx specdojo doctor` の出力。`[!!] notice &lt;project-id&gt;` の行（版を上げた後の移行のお知らせ）があれば、手順 2 の前に、`npx specdojo notice apply --project &lt;project-id&gt; --dry-run` で示す起票の中身を添えて、todo として起票するかを聞く。承認を得てから `--dry-run` を外して `--commit` で起票する。 節の全文案は個票の対応結果「skill `specdojo-onboarding` の変更案」にある。
- CHANGELOG に書く事項（`CHANGELOG.md` は未変更）。区分: 追加。文案: `specdojo notice list` / `notice apply` を追加しました。版に付けて配る移行のお知らせ（`templates/notices/&lt;id&gt;.yaml`、形は `notice.schema.yaml`）のうち、設定の各 project に当てはまるものを、`specdojo update` の後と `specdojo doctor` が示します。`notice apply --project &lt;id&gt; --dry-run` で起票の中身を確かめ、自分の登録簿へ todo として起票できます。起票した個票に残す `notice:&lt;id&gt;` の印で、同じお知らせは 2 回は起票しません。判定はファイルやディレクトリの有無、設定のキーの有無といった宣言的な条件だけで、お知らせからコマンドを流すことはありません。最初のお知らせは、古い置き場（`execution/exec/plans`・`results`・`evidence`）の実行記録を `dist/migrations/migrate-run-records.js` で移す手順です（PJR-XDAY）。
- 決めたこと: コマンド名は `notice list` / `notice apply`（既存の単数名詞＋動詞の群に合わせた）。起票済みは個票の `notice:&lt;id&gt;` の印（作業ツリーの登録簿、同期を使う project ではローカルの同期ブランチと追跡ブランチも `git grep`）で、完了は判定に当てはまらなくなることで見分ける。`package.json` の `files` は既に `templates` と `docs/specdojo` を含むため変更不要。
- 既知の制約: 同期を使う project で、ほかの clone が起票した個票をまだ `git fetch` していないと、起票済みのお知らせがもう一度示されることがある（`git fetch` してから `notice apply` する）。登録簿の template は日本語固定のため、起票する個票の章名（完了条件・作業内容）も日本語で書いている。

## 4. 進め方

お知らせの定義を `templates/notices/` に置き、schema で形を検証します。判定はファイルやディレクトリの有無、設定のキーの有無といった宣言的な条件に限り、お知らせからコマンドを流しません。`notice list` と `notice apply` を既存の単数名詞と動詞の命名に合わせて追加しました。起票済みかどうかは個票の `notice:&lt;id&gt;` の印で見分けます。`doctor` と update の後で当てはまるお知らせを示します。
