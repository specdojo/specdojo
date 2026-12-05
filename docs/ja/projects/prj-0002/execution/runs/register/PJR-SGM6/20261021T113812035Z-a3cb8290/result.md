---
specdojo:
  id: prj-0002:xer-pjr-sgm6-20261021t113812z-2c28
  type: exec-result
  task_id: PJR-SGM6
  mode: edit
  status: complete
  project_id: prj-0002
  origin: register
  plan_ref: runs/register/PJR-SGM6/20261021T113812035Z-a3cb8290/plan.md
  started_at: "2026-10-21T11:38:34.059Z"
  completed_at: "2026-10-21T11:45:25.772Z"
  agent: codex-expert-executor
---

# Edit Result

## 1. 実施内容

- LP (Landing Page) の provider ごとの script 名を、新しい名称（`orch:sol`, `orch:terra`, `orch:flash`）に合わせて更新しました。
- `specdojo-lp:src/components/sections/GetStarted.astro` 内の `orch:codex` および `orch:agy` を新しい名称に書き換えました。
- 個票 `docs/ja/projects/prj-0002/controls/project-register/pjr-sgm6-lp-orch-script-names.md` を更新しました。
- 各種 静的検査（`eslint`, `npm run build`, `npm run lint:ts`, `npm run lint:fm`, `npm run lint:md`, `npm run validate:schema`, `npm run typecheck`）および `specdojo register build` が成功することを確認しました。

## 2. 変更ファイル

- `specdojo-lp:src/components/sections/GetStarted.astro`: LP の「導入する」セクションにおける provider ごとの script 名を、新しい体系（`orch:sol`, `orch:terra`, `orch:flash`）に合わせて更新しました。

## 3. 申し送り

- タスクは完了しました。成果物は `draft` 状態のまま据え置いています。

## 4. 進め方

1. `specdojo-lp:src/components/sections/GetStarted.astro` を確認し、既存の `orch:codex` および `orch:agy` を新しい script 名へ置換しました。 2. `rg` コマンド等を用いて、旧名称が残っていないことを確認しました。 3. 個票 `docs/ja/projects/prj-0002/controls/project-register/pjr-sgm6-lp-orch-script-names.md` を更新しました。 4. `npm run build` および各種 lint/typecheck コマンドを実行し、変更による破壊がないことを確認しました。 5. `specdojo register build` を実行し、登録簿の整合性を確認しました。

## 5. トレーサビリティ

runner がプロダクトリポジトリを統合した後に記録した、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0002:PJR-SGM6` を付けます。
PR が `not applicable` の行は、runner がローカルで統合し PR を経由していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository        | integration branch | PR             | commit snapshot                            | recorded at              |
| ------------------- | ----------------- | ------------------ | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0002:PJR-SGM6` | `specdojo-lp`     | `develop`          | not applicable | `adb093909f30b7a099fae7abac758b75f5f87e6e` | 2026-10-21T11:45:42.212Z |
| `prj-0002:PJR-SGM6` | `specdojo-assets` | `develop`          | not applicable | not applicable (no changes)                | 2026-10-21T11:45:42.212Z |

<!-- markdownlint-enable MD013 -->
