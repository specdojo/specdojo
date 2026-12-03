---
specdojo:
  id: prj-0001:xer-pjr-mgcb-20261202t210636z-af808980
  type: exec-result
  task_id: PJR-MGCB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MGCB/20261202T210636Z-af808980/plan.md
  started_at: "2026-12-02T21:06:41.746Z"
  completed_at: "2026-12-02T21:15:50.227Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 共通規約と関連規範の ID 記法を統一し、YAML の誤参照4件と IFX 生成処理を修正しました。回帰テストを追加し、個票に対応結果を記録しました。実行した検査はすべて成功。単体テスト等の親検証は runner に委ねます。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/020-data-model/bdd-register-entry.yaml`: 変更、+1 / -1 行
- `docs/ja/product/020-external-interface-specs/ifx-index.yaml`: 変更、+3 / -3 行
- `docs/ja/specdojo/exec-templates/xp-common-conventions-template.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/rulebooks/br-rulebook.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/rulebooks/ccd-mermaid-rulebook.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/rulebooks/pm-issue-log-rulebook.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/rulebooks/pr-rulebook.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/standards/document-metadata-standard.md`: 変更、+1 / -0 行
- `docs/ja/specdojo/standards/template-authoring-standard.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/templates/cdfd-uc-template.md`: 変更、+1 / -1 行
- `src/docs/yaml-pages.ts`: 変更、+5 / -6 行
- `tests/src/docs/yaml-pages.test.ts`: 変更、+21 / -1 行

## 3. 申し送り

- 登録簿の記帳: PJR-ETZ7 の概要の `[[prj-0001:cdfd-overview]]` を `[[cdfd-overview]]` へ変更する。PJR-05GC の概要で過去の誤出力を示す同じ wikilink は、インラインコードの `prj-0001:cdfd-overview` へ変更する。他項目の個票は編集していないため、オーケストレーターが専用ブランチで記帳し、登録簿を再生成する。
- 保護設定の追記案: `.github/instructions/markdown.instructions.md` の「履歴蓄積ファイルのリンク記法」に、参照先の `specdojo.id` をそのまま使い、project は `prj-0001:prj-overview`、product は `cdfd-overview`、型は `specdojo:cdfd-overview-rulebook` とする例を加える。直接編集せず、個票に案を記録した。
- 統合と登録簿の記帳後、オーケストレーターが `docs:dev` で未解決件数と対象5 ID の解決を確認する。
- CHANGELOG 文案（Fixed）: plan の共通規約で project・product・型の文書 ID を区別し、IFX 一覧の生成時に参照先へ誤った namespace を補わないよう修正。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
