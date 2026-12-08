---
specdojo:
  id: prj-0001:xep-job-nightly-integration-tests-20261206t190000z-ceb533bc3035
  type: exec-plan
  rulebook: none
  task_id: job-nightly-integration-tests-20261206T190000Z-ceb533bc3035
  name: "統合テストの全件実行"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: job
  job_id: job-nightly-integration-tests
  run_id: job-nightly-integration-tests-20261206T190000Z-ceb533bc3035
  owner: DEV
---

# Job Plan: 統合テストの全件実行

## 1. このRunで行うこと

コマンドの終了結果を evidence として記録する。agent による判断は行わない。

## 2. job run

- `job_id`: job-nightly-integration-tests
- `run_id`: job-nightly-integration-tests-20261206T190000Z-ceb533bc3035
- `scheduled_at`: 2026-12-06T19:00:00.000Z
- `result`: `docs/ja/projects/prj-0001/execution/runs/job/job-nightly-integration-tests/20261206T190000Z-ceb533bc3035/result.md`

入力:

```json
{}
```

## 3. 対象成果物

- -

対象パス:

- -

### 3.1. 決定論的コマンド

runner が次の解決済みコマンドを agent の sandbox 外で直接実行する。

```sh
# integration-tests
'/usr/local/bin/node' '/workspaces/specdojo-workspace/specdojo/dist/specdojo.js' orchestrator integration-tests --project "prj-0001" --scheduled-at "2026-12-06T19:00:00.000Z"
```

コマンドの終了コードから Run の成否を直接決定する。

## 4. 完了手順

1. 指示と入力に従って対象成果物を更新する。
2. 必要な整形・静的検査を実行する。
3. resultの必須セクションを記入し、`_TODO_`を残したまま終了しない。

## 5. 異常終了の条件

- 入力不足、対象不明、検査未解消の場合は異常終了する。
- agent自身はjob runの状態やcheckpointを変更しない。runnerが終了結果を反映する。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
