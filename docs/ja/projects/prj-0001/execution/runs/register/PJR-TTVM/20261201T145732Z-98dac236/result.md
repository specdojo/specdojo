---
specdojo:
  id: prj-0001:xer-pjr-ttvm-20261201t145732z-98dac236
  type: exec-result
  task_id: PJR-TTVM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TTVM/20261201T145732Z-98dac236/plan.md
  started_at: "2026-12-01T14:57:45.230Z"
  completed_at: "2026-12-01T15:07:44.771Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- register add/update に --batch &lt;file&gt; (YAML, ajv schema) を実装。1回の記帳・1 commit、検査失敗で無書き込み、sync 有効 project でも 1 commit。統合テスト9件と register 単体テスト547件が通過。docs と個票を更新。skill/orchestrator 本文は保護設定のため案のみ記載。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+33 / -0 行
- `src/register/create-commands.ts`: 変更、+238 / -29 行
- `src/register/section.ts`: 変更、+7 / -3 行
- `src/register/batch.ts`: 追加、+152 / -0 行
- `tests/src/register/batch.integration.test.ts`: 追加、+327 / -0 行

## 3. 申し送り

- 保護設定の変更案（未適用）: .agents/skills/specdojo-onboarding/SKILL.md、.agents/skills/prj-0001-release/SKILL.md、orchestrator 本文（.agents/specdojo-orchestrator.agent.md と4環境ラッパー）の起票手順に『複数項目の起票・更新は --batch &lt;file&gt;（YAML items、sections で章指定）で1回の記帳・1 commit にまとめる』を追記する。個票の作業内容 No4 は open のまま。
- 決定: 書式は YAML・`snake_case` キー・schema は TS 内定義（docs/specdojo/schemas へは置かない）。同じ batch 内の別項目への `depends_on/from` は拒否（dry-run と実書き込みで結果が割れるため）。--batch と単体項目オプションの併用は拒否。外部 project への --batch は未対応。
- CHANGELOG に書く事項: 区分 Added。『register add と register update に --batch &lt;file&gt; を追加した。複数の項目を 1 回の記帳と 1 件の commit で起票・更新でき、1 件でも検査に落ちた場合は何も書かない。』
- 単体指定の --type/--title (add) と --id (update) を commander の必須指定から手動検査に変更（エラー文言が変わる）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
