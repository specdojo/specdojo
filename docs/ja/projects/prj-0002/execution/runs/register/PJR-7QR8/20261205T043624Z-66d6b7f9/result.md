---
specdojo:
  id: prj-0002:xer-pjr-7qr8-20261205t043624z-66d6b7f9
  type: exec-result
  task_id: PJR-7QR8
  mode: edit
  status: blocked
  project_id: prj-0002
  origin: register
  plan_ref: runs/register/PJR-7QR8/20261205T043624Z-66d6b7f9/plan.md
  started_at: "2026-12-05T04:36:25.444Z"
  completed_at: "2026-12-05T04:39:34.861Z"
  agent: sonnet-executor
  block_reason: "executor validation failed or not run: npx specdojo config show"
---

# Edit Result

## 1. 実施内容

- 個票に、prj-0001 に依存する箇所の洗い出しと、`.specdojo/specdojo.config.json` の変更案を記載した。保護対象の設定本体は変更しておらず、反映後の確認も未実施。

## 2. 変更ファイル

- なし

## 3. 申し送り

- `.specdojo/specdojo.config.json` の変更案（全文は個票の対応結果 5.2）: `current_project` を `prj-0002` にし、`projects.prj-0001` を外し、`external_projects.prj-0001` を `{ "path": "../specdojo-prj-0001", "project_id": "prj-0001" }` で宣言する。`projects.prj-0002` は現状のまま。反映は利用者の承認のもとオーケストレーターが feature ブランチで行う。
- prj-0001 を外すと困る箇所: `lefthook.yml` の `--project prj-0001` 固定、`.github/workflows/onboarding.yml`、`.devcontainer/specdojo-routine.cron`、`.specdojo/index-config.yaml` の prj-0001 の viewpoints、`tools/grade/run-per-document.sh` の既定。反映と同じ feature ブランチで直す必要がある。
- 反映後に、prj-0002 の作業ツリーで `config show`、`register build --project prj-0002`、`register add --dry-run`（prj-0002）を実行し、`--project` を省略したときに prj-0002 が対象になることを確かめる。
- 洗い出しは文字列検索によるもの。`src/` が `current_project` の既定を暗黙に使う箇所までは追っていない（`_ASSUMPTION_`）。

## 4. 進め方

個票の目的と完了条件に沿って依存箇所を洗い出し、設定変更案と反映後の確認手順を記録した。設定本体が保護対象であるため、executor は変更を行わず、変更・確認を後続作業として残した。
