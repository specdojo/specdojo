---
specdojo:
  id: prj-0001:xer-pjr-c67r-20261203t233324z-2618c089
  type: exec-result
  task_id: PJR-C67R
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C67R/20261203T233324Z-2618c089/plan.md
  started_at: "2026-12-03T23:33:38.396Z"
  completed_at: "2026-12-03T23:41:16.717Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- config scaffold --viewpoints を追加し、exec scaffold を移し先を示す警告付きの非推奨の互換入口にした。観点の雛形の処理は src/shared/viewpoints-scaffold.ts へ移した。利用者向けの文書・回帰テスト・個票を更新した。前回の run の変更は残っていなかったため作り直した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: 変更、+1 / -1 行
- `docs/ja/product/040-system-design/sysd-codex-agent-settings.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/exec-config-guide.md`: 変更、+2 / -2 行
- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/review-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+12 / -12 行
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 変更、+1 / -1 行
- `src/exec/commands.ts`: 変更、+16 / -38 行
- `src/review/plan.ts`: 変更、+9 / -51 行
- `src/shared/specdojo-config.ts`: 変更、+17 / -3 行
- `templates/claude/README.md`: 変更、+1 / -1 行
- `templates/opencode/README.md`: 変更、+0 / -1 行
- `tests/src/exec/scaffold-viewpoints.test.ts`: 変更、+5 / -0 行
- `tests/src/shared/workspace-scaffold.test.ts`: 変更、+1 / -1 行
- `src/shared/viewpoints-scaffold.ts`: 追加、+121 / -0 行
- `tests/src/shared/viewpoints-scaffold.test.ts`: 追加、+170 / -0 行

## 3. 申し送り

- 統合後に orchestrator が本体で `npm run build` を実行し、運用メモ第 6.1 節の PJR-JSEY 動作確認（`npm start -- exec smoke --project prj-0001 --register PJR-JSEY --targets PJR-C67R --executor-by claude-executor --reporter-by gemma26-reporter`）を行ってから close する。個票の作業内容の No 5 は open のまま。
- CHANGELOG.md は変えていない。個票の「CHANGELOG に書く事項」に Added（`config scaffold --viewpoints`）と Deprecated（`exec scaffold`）の文案がある。
- provider を省いた `exec scaffold` は、従来の挙動を保つため `--dry-run` を無視して書き込む。この違いは警告で示し、個票に表で書いた。
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-03T23:34:37.512Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
