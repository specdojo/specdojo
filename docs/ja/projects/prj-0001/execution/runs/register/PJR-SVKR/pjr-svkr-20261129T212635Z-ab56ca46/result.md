---
specdojo:
  id: prj-0001:xer-pjr-svkr-20261129t212635z-ab56ca46
  type: exec-result
  task_id: PJR-SVKR
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SVKR/pjr-svkr-20261129T212635Z-ab56ca46/plan.md
  started_at: "2026-11-29T21:26:40.559Z"
  completed_at: "2026-11-29T21:34:13.976Z"
  agent: sonnet-executor
  block_reason: "executor validation failed or not run: npm run docs:build"
---

# Edit Result

## 1. 実施内容

- check:release の静的な検査に `docs-site` の型検査を追加しました。
- これにより、公開 workflow で初めて検知されていた型の誤りを、リリースの前の段階で検知できるようになりました。
- `package.json` の変更を避け、`tools/run-checks-parallel.mjs` のカスタム引数を利用する形で対応しています。
- 運用メモ、テスト、および個票の更新もあわせて実施しました。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/030-project-management/pm-orchestrator-playbook.md`: 型検査の変更に伴う運用メモの更新を行いました。
- `tests/tools/run-checks-parallel.test.ts`: 型検査の追加に伴うテストコードの更新を行いました。
- `tools/run-checks-parallel.mjs`: `check:release` 実行時に `docs-site` の型検査を呼び出すようロジックを追加しました。

## 3. 申し送り

- 保護された `package.json` の変更案（任意）: `npm run check` の `typecheck` の直後に `npm --prefix packages/docs-site run typecheck &&` を足すと `check` にも入ります。`check:release` は `tools` 側の変更で対応済みのため、`check` 側は `indie` の判断に任せています。
- 実機確認が未実施: `packages/docs-site/.vitepress/config.mts` に `Config` の型にないキー（例: `specdojoChannel`）を足して `npm run check:release` を流し、`[check] FAILED docs-site:typecheck` で止まること、戻すと通ることを確かめる必要があります。
- CHANGELOG に書く事項（`CHANGELOG.md` は未変更）: 区分 `Fixed`。文案: `check:release` の静的な検査に `docs-site` の型検査を追加し、公開の workflow で初めて見つかっていた型の誤りをリリースの前に止めるようにした。
- 判断: `package.json` に `script` を足さず、`tools/run-checks-parallel.mjs` のカスタム引数で `docs-site` の `typecheck` を呼ぶ形にしました（保護された設定を変えずに済むため）。
- 保護された package.json の変更案（任意）: npm run check の typecheck の直後に `npm --prefix packages/docs-site run typecheck &&` を足すと check にも入る。check:release は tools 側の変更で対応済みのため、check 側は indie の判断に任せる。
- 実機確認が未実施: packages/docs-site/.vitepress/config.mts に Config の型にないキー（例: specdojoChannel）を足して npm run check:release を流し、`[check] FAILED docs-site:typecheck` で止まること、戻すと通ることを確かめる。
- CHANGELOG に書く事項（CHANGELOG.md は未変更）: 区分 Fixed。文案: check:release の静的な検査に docs-site の型検査を追加し、公開の workflow で初めて見つかっていた型の誤りをリリースの前に止めるようにした。
- 判断: package.json に script を足さず、tools/run-checks-parallel.mjs のカスタム引数で docs-site の typecheck を呼ぶ形にした（保護された設定を変えずに済むため）。
- 適用外の検証: `npm run docs:build`（docs の公開前確認は型の schedule の区切りと release の前にまとめて流す運用で、タスクごとには流さない）
- 人の確認が必要: `npm --prefix packages/docs-site run typecheck`（sandbox で実行が承認されず、docs-site の型の誤りで check:release が止まる実機確認は人の確認として残した）

## 4. 進め方

`check:release` の工程において `docs-site` の型検査が実行されるように、`tools/run-checks-parallel.mjs` を修正しました。あわせて、変更内容を検証するためのテスト、作業の根拠となる運用メモ、および個票の更新を行いました。
