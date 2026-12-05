---
specdojo:
  id: prj-0001:xer-pjr-1sn2-20261205t005823z-f958344e
  type: exec-result
  task_id: PJR-1SN2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1SN2/20261205T005823Z-f958344e/plan.md
  started_at: "2026-12-05T00:58:30.952Z"
  completed_at: "2026-12-05T01:08:27.741Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- docs/ja/specdojo（45 ファイル）・用語集・src の書き出しの文言の「実践の型」「遂行の技」「実践の進め方」を「型」「技」「流（進め方）」に置き換え、exec-templates 11 ファイルの見出しを「進め方と型の適用」に変えた。results.ts と change-scope.ts は新旧の見出しを読み、古い見出しは非推奨として残した（外す版は `_UNDECIDED_`）。単体テストを追加・更新し、個票の作業内容・対応結果を記入した。配布用の orchestrator の雛形の「実践の型（kata）」は、保護された wrapper との同期が要るため変えずに申し送った。

## 2. 変更ファイル

- `docs/ja/`: 1 件（変更 1 件、+1 / -1 行）
- `docs/ja/product/010-business-specs/060-glossary/`: 5 件（変更 5 件、+18 / -18 行）
- `docs/ja/specdojo/defaults/`: 1 件（変更 1 件、+3 / -3 行）
- `docs/ja/specdojo/exec-templates/`: 19 件（変更 19 件、+89 / -89 行）
- `docs/ja/specdojo/guides/`: 10 件（変更 10 件、+59 / -59 行）
- `docs/ja/specdojo/philosophy/`: 1 件（変更 1 件、+2 / -2 行）
- `docs/ja/specdojo/recipes/`: 1 件（変更 1 件、+6 / -6 行）
- `docs/ja/specdojo/rulebooks/`: 7 件（変更 7 件、+10 / -10 行）
- `docs/ja/specdojo/samples/`: 1 件（変更 1 件、+2 / -2 行）
- `docs/ja/specdojo/standards/`: 5 件（変更 5 件、+9 / -9 行）
- `packages/docs-site/.vitepress/`: 1 件（変更 1 件、+3 / -3 行）
- `src/catalog/`: 1 件（変更 1 件、+1 / -1 行）
- `src/exec/`: 4 件（変更 4 件、+51 / -21 行）
- `src/exec/run/`: 1 件（変更 1 件、+2 / -1 行）
- `src/kata/`: 1 件（変更 1 件、+5 / -5 行）
- `src/schedule/`: 2 件（変更 2 件、+8 / -8 行）
- `tests/src/catalog/`: 1 件（変更 1 件、+1 / -1 行）
- `tests/src/exec/`: 6 件（変更 6 件、+120 / -22 行）
- `tests/src/exec/run/`: 1 件（変更 1 件、+19 / -0 行）
- `tests/src/kata/`: 1 件（変更 1 件、+1 / -1 行）

## 3. 申し送り

- `.agents/specdojo-orchestrator.agent.md` の「実践の型（kata）」2 か所（コマンドの表の行と見出し「実践の型（kata）の扱い」）を「型（kata）」に直し、`npm run orchestrator:sync` で wrapper と `templates/*` の雛形 5 ファイルを作り直す。同期先に保護された設定（`.github/agents/`・`.claude/`・`.codex/`・`.opencode/`）を含むため、オーケストレーターが行う。個票の作業内容の 5 行目はこのため `open` のまま。
- 古い見出しの読み取り（`src/exec/results.ts` の `LEGACY_APPROACH_SECTION_HEADING`、`src/exec/run/change-scope.ts` の「新しく作る実践の型」）を外す版は `_UNDECIDED_`。PJR-T2X5 により少なくとも 1 つの minor の版のあいだ残す。
- CHANGELOG に書く事項（区分と行の文案）は個票の対応結果の「CHANGELOG に書く事項」に書いた。
- 置き換えの件数: 前は docs/ja/specdojo・templates・src・tests で 264 か所。後は docs/ja/specdojo 0 か所、src 3 か所（互換の読み取りと非推奨の説明）、templates 10 か所（上記の orchestrator の雛形）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
