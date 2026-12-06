---
specdojo:
  id: prj-0001:xer-pjr-ayqn-20261206t095358z-edb46aa2
  type: exec-result
  task_id: PJR-AYQN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AYQN/20261206T095358Z-edb46aa2/plan.md
  started_at: "2026-12-06T09:54:11.819Z"
  completed_at: "2026-12-06T09:57:09.622Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- schema 版管理標準 specdojo:schema-versioning-standard を新設し、個票の作業内容・対応結果(検査の版選択の確認、todo 案、CHANGELOG 事項)を記入した。

## 2. 変更ファイル

- `docs/ja/specdojo/standards/schema-versioning-standard.md`: 追加、+91 / -0 行

## 3. 申し送り

- 検査の版選択: YAML は modeline のパスをそのまま使う。Markdown frontmatter は .remarkrc.yaml の schemaRules の固定対応で選ぶ。v2 を足すときは、版の置き場の一元化・frontmatter の版宣言と選択処理・doctor による v1 参照の残りの検出が必要(todo 案は個票の対応結果に記載)。
- CHANGELOG の追加候補: schema の版を上げる条件と移行の規則を定める標準 specdojo:schema-versioning-standard を追加した(PJR-AYQN)。CHANGELOG 本体は編集していない。
- 個票の作業内容の行 4(test-unit・test-integration・typecheck)は親の検証で確かめるため open のまま残した。
- 標準は draft のまま。ready への昇格は人間が行う。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
