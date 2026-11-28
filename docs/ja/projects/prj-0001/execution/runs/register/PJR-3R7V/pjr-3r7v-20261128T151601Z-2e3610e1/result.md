---
specdojo:
  id: prj-0001:xer-pjr-3r7v-20261128t151601z-2e3610e1
  type: exec-result
  task_id: PJR-3R7V
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3R7V/pjr-3r7v-20261128T151601Z-2e3610e1/plan.md
  started_at: "2026-11-28T15:16:06.041Z"
  completed_at: "2026-11-28T15:29:14.974Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `kata_locale`（`ja` / `en`、既定 `ja`）を実装した。設定の型・検証・schema・リファレンスに足し、kata の解決を「利用リポジトリ（指定言語→`ja`）→ package（指定言語→`ja`）」の順にした。`init` の質問と `--kata-locale`、`kata list` の `LOCALE` 列（`ja (fallback)`）を足した。英語の個票 template は日本語の見出しに頼る登録簿の処理を壊すため、登録簿の template は `ja` に固定した。ja / en / fallback / 不正な値のテストを足し、個票の作業内容・対応結果を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+4 / -1 行
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 変更、+3 / -0 行
- `docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更、+7 / -0 行
- `src/commands/init.ts`: 変更、+19 / -0 行
- `src/kata/command.ts`: 変更、+116 / -36 行
- `src/register/core.ts`: 変更、+6 / -0 行
- `src/register/create-commands.ts`: 変更、+5 / -1 行
- `src/register/views.ts`: 変更、+2 / -1 行
- `src/shared/specdojo-config.ts`: 変更、+16 / -0 行
- `src/shared/template-resolution.ts`: 変更、+65 / -5 行
- `tests/src/commands/init.test.ts`: 変更、+28 / -6 行
- `tests/src/kata/command.test.ts`: 変更、+141 / -0 行
- `src/shared/kata-locale.ts`: 追加、+59 / -0 行
- `tests/src/register/template-locale.test.ts`: 追加、+41 / -0 行

## 3. 申し送り

- 登録簿の個票の英語見出し対応は別の項目で起票する。対象は `src/register/input.ts`（入力の差し込み）、`src/exec/register.ts`（完了条件の抽出）、`src/register/work-table.ts`（作業内容の表の検査）、`src/exec/run/change-scope.ts`（節の分類）、`register update --section` の節名、exec plan の文言。対応後に `src/register/core.ts` の `REGISTER_TEMPLATE_ROOTS`（`ja` 固定）を外す。
- `_ASSUMPTION_:` 解決順は「利用リポジトリの選んだ言語 → 利用リポジトリの `ja` → package の選んだ言語 → package の `ja`」とした。日本語版を eject して手を入れた利用者が `en` に切り替えた場合は手直しした日本語版が残り、`ja (fallback)` と表示される。この読み方でよいか、人の確認が要る。
- `_UNDECIDED_:` `init` の既定を `LANG` に合わせるか、CLI・オーケストレーターの案内の言語も切り替えるかは未決のまま。個票の対応結果「未決事項」に足りない判断を書いた。
- maintenance 系の approach の commit 許可範囲（`src/kata/kata.ts` の `kataDirsForKinds`）は `docs/ja/specdojo/` だけを返す。英語の kata を exec で手入れするには `docs/en/specdojo/` を足す必要がある（別の項目）。
- CHANGELOG の文案（Added: `kata_locale`、`init --kata-locale`、`ja (fallback)` / Changed: `kata list` の `LOCALE` 列）は個票の対応結果「CHANGELOG に書く事項」に書いた。
- 保護された設定は変えていない。このリポジトリの `.specdojo/specdojo.config.json` に `kata_locale` を足す必要はない（既定 `ja`）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
