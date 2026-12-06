---
specdojo:
  id: prj-0001:xer-pjr-3eyp-20261206t141257z-f5f2d21c
  type: exec-result
  task_id: PJR-3EYP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3EYP/20261206T141257Z-f5f2d21c/plan.md
  started_at: "2026-12-06T14:13:05.140Z"
  completed_at: "2026-12-06T14:17:32.523Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 拡張の tsconfig と .vscodeignore でテストを compile と vsix から除外し、README に schema と CLI の版を追記し、構成ガイドを別リポジトリ前提に直した。個票の対応結果に、テストの分け方と理由、保護設定の変更案、specdojo-vscode の README・LICENSE・CI の案、CHANGELOG の事項を書いた。npm・npx・vsce は実行していない。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+2 / -2 行
- `packages/vscode-specdojo/.vscodeignore`: 変更、+1 / -0 行
- `packages/vscode-specdojo/README.md`: 変更、+10 / -2 行
- `packages/vscode-specdojo/tsconfig.json`: 変更、+1 / -1 行

## 3. 申し送り

- 統合の前に、オーケストレーターが packages/vscode-specdojo で npm ci、npm run compile、npx vsce package --no-dependencies を流して確かめる。
- 保護された設定（root の package.json・tsconfig.json・.github/dependabot.yml、拡張の package.json）は書き換えていない。変更案は個票の対応結果にある。
- src に拡張のテストは無く、テストは tests/packages/vscode-specdojo/markdown-table.test.ts のみ。分離後に src/markdown-table.test.ts へ移すときは node:assert/strict を名前空間 import にする。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
