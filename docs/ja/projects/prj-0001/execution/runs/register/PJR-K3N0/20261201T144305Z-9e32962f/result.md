---
specdojo:
  id: prj-0001:xer-pjr-k3n0-20261201t144305z-9e32962f
  type: exec-result
  task_id: PJR-K3N0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-K3N0/20261201T144305Z-9e32962f/plan.md
  started_at: "2026-12-01T14:43:10.820Z"
  completed_at: "2026-12-01T15:37:34.107Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 鮮度判定、スキーマ、文書と単体テストを更新した。親検証は runner が実行する。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+2 / -3 行
- `docs/ja/specdojo/standards/document-metadata-standard.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 変更、+1 / -1 行
- `docs/specdojo/schemas/v1/common-frontmatter.schema.yaml`: 変更、+17 / -2 行
- `src/docs/index-command.ts`: 変更、+1 / -1 行
- `src/docs/translation-staleness.ts`: 変更、+31 / -46 行
- `tests/src/docs/translation-staleness.integration.test.ts`: 削除、+0 / -113 行
- `tests/src/docs/translation-staleness.test.ts`: 追加、+54 / -0 行

## 3. 申し送り

- grade の `content_hash` と範囲を揃え、正本ファイル全体を SHA-256 で比較する。frontmatter の変更も翻訳に影響し得るため。
- 旧 commit のみの翻訳は鮮度不明とし、自動移行は設けず、既存の翻訳 67 件は翻訳内容の確認・更新時にハッシュを記録する。未反映の変更を見逃さないため。
- 旧 integration test は Git 履歴による判定が不要になったため削除し、鮮度、旧形式、正本欠落、ロケール選択、案内の検証を tests/src/docs/translation-staleness.test.ts に移した。
- 他の commit 記録は日付と項目 ID から追跡できる一方、履歴消失後の内容復元には限界がある。改善案を個票に記録した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
