---
specdojo:
  id: prj-0001:pjr-n4r1-parent-validation-integration-speed
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T21:37:31Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T22:41:43Z"
  conclusion: 関係するテストの選び方で型だけの import を数えないようにし、最も遅い統合テストのファイルを 4 つに分けた。代表の変更で test-integration は約 140 秒から約 80 秒になった
  commit_type: perf
  commit_scope: exec
---

# PJR-N4R1 親の検証の test-integration を短くする（関係するテストの選び方と遅いテストの調査）

## 1. 概要

related で 62 ファイル中 37 ファイルが選ばれ 140 秒かかる test-integration について、選ばれる理由と遅いテストを調べ、危険の小さい直しを入れる

## 2. 入力

- 2026-12-02 の実測で、コードを変えた run の test-integration は約 140 秒。related の選び方で 62 ファイル中 37 ファイル（3Z3D の run）が選ばれていた
- 共通のモジュールを多くのテストが import しているため、選び方が広くなっているとみられる（確かめていない）
- 2026-12-02 に利用者が推奨の案（B を調査の todo として流す）で進めることを決めた

## 3. 完了条件

- 統合テストのファイルごとの所要時間を測り、遅い順の上位を個票の対応結果に表で書く（ファイル・秒・遅い理由の見立て）。
- 関係するテストの選び方（`src/exec/related-tests.ts`）で、変えたファイルからどの経路で多くのテストが選ばれるかを、代表の変更（runner の 1 ファイル、`src/shared` の 1 ファイル）で調べて書く。
- 調べた結果から、危険の小さい直しを入れる。例: 型だけの import を依存として数えない、遅いテストの準備（git のリポジトリの作成など）を共有する。テストを消したり、確かめる範囲を狭めたりはしない。どれを入れたか、入れなかった案とその理由を個票の対応結果に書く。
- 直しの前後で、代表の変更での選ばれるファイルの数と、test-integration の秒数を個票の対応結果に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                 | 担当 | 状態 | メモ                                                            |
| --- | ------------------------------------------------------------------------------------ | ---- | ---- | --------------------------------------------------------------- |
| 1   | 統合テストのファイルごとの所要時間を集め、遅い順に並べる                             | DEV  | done | 3Z3D の run の記録と、executor での再計測                       |
| 2   | 代表の変更（runner の 1 ファイル、`src/shared` の 1 ファイル）で選ばれる経路を調べる | DEV  | done | 対応結果の「選ばれる経路」                                      |
| 3   | `register-pipeline-e2e` を共通の fixture と 4 つのテストファイルに分ける             | DEV  | done | 57 件のテストはそのまま。並べて流せるようにした                 |
| 4   | 関係するテストの選び方で、`import type` / `export type` の文を依存として数えない     | DEV  | done | `src/exec/related-tests.ts`、単体テストと設定の手引きを更新した |
| 5   | 直しの前後で、選ばれるファイルの数と秒数を測る                                       | DEV  | done | 対応結果の「直しの前後」                                        |
| 6   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証を通す         | DEV  | done | 親 runner が実行する。executor では同じ範囲を直接の起動で確認   |

## 5. 対応結果

### 5.1. 遅い統合テスト

3Z3D の run（related、62 ファイル中 37 ファイル、全体 139.7 秒）の記録（`parent-validation-metrics.jsonl`）から、遅い順の上位を挙げる。vitest は 1 ファイルの中のテストを順に流し、ファイルどうしを並べて流すため、全体の秒数は最も遅いファイルでほぼ決まっていた。

| ファイル                                                   | 秒    | 遅い理由の見立て                                                                                                                             |
| ---------------------------------------------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/src/exec/register-pipeline-e2e.integration.test.ts` | 137.5 | 57 件が順に、偽の agent で `exec run --register` を最後まで流す。1 件 2〜8 秒（register の遷移で CLI を子プロセスで起動、worktree と merge） |
| `tests/src/exec/pipeline-e2e.integration.test.ts`          | 76.9  | resume の `describe` の 22 件がそれぞれ worktree の pipeline を流す（1 件 2〜4 秒）                                                          |
| `tests/src/exec/register-resume.integration.test.ts`       | 55.3  | 17 件がそれぞれ worktree の再開を流す（1 件 1.5〜6 秒）                                                                                      |
| `tests/src/exec/worktree-ops.integration.test.ts`          | 20.7  | 実 Git の worktree の作成・merge と、CLI の子プロセスの起動（内訳は測っていない）                                                            |
| `tests/src/exec/task-repos.integration.test.ts`            | 19.3  | 複数のリポジトリを作って register の再開を流す（内訳は測っていない）                                                                         |
| `tests/src/register/register-branch.integration.test.ts`   | 16.7  | 専用ブランチの worktree の作成と、CLI の子プロセスの起動（内訳は測っていない）                                                               |
| `tests/src/commands/where.integration.test.ts`             | 13.5  | `src/specdojo.ts` を tsx で何度も起動する（内訳は測っていない）                                                                              |
| `tests/src/exec/job-sequence.integration.test.ts`          | 12.6  | job の worktree と CLI の子プロセス（内訳は測っていない）                                                                                    |

`register-pipeline-e2e` の土台のリポジトリは、すでに 1 回だけ作って `cpSync` で複製している。1 件ごとの時間は pipeline そのものの処理で、git のリポジトリの作成を共有しても縮まらない。

### 5.2. 選ばれる経路

依存の数え方は `src/exec/related-tests.ts` の `buildTestDependencyGraph` を tmp のスクリプトから呼んで調べた。

- runner の 1 ファイル（`src/exec/run/agent-pipeline.ts`）は 62 中 23 ファイル。経路は 2 つある。
  - テストが `src/exec/exec.ts`・`src/exec/commands.ts`・`src/exec/run/run.ts` などを import し、主に `run.ts` → `register-core.ts` → `agent-pipeline.ts` と辿る（13 ファイル）。
  - テストが `src/specdojo.ts` を子プロセスで起動し、`specdojo.ts` → `src/commands/where.ts` → `src/exec/commands.ts` → `run.ts` と CLI の全体を辿る（10 ファイル）。
- `src/shared` の 1 ファイル（`src/shared/time.ts`）は 62 中 60 ファイル。ほぼ全テストが `gitEnvironment()` のために `src/shared/git-environment.ts` を import し、それが `cross-process-lock.ts` → `time.ts` を実行時に import している。`src/shared/frontmatter-namespace.ts` は 49、`src/shared/text.ts` は 54。
- どちらの経路も実行時の import で、型だけの import による広がりは小さかった（下の「直しの前後」）。選び方の広さより、最も遅いファイルが全体の秒数を決めていることが主な原因だった。

### 5.3. 入れた直し

- `register-pipeline-e2e.integration.test.ts` を、共通の fixture（`tests/src/exec/register-pipeline-e2e-fixture.ts`）と 4 つのテストファイル（`register-pipeline-e2e`・`-runs`・`-repos`・`-recovery`）に分けた。テストの本文・件数（57 件）・確かめる内容は変えていない。cwd・argv・環境変数・mock の復元と土台の削除は、各ファイルの先頭で `useRegisterPipelineE2eHooks()` を呼んで登録する。分け目は 1 ファイル 35〜48 秒になるように選んだ。
- 関係するテストの選び方で、`import type` / `export type` の文を依存として数えないようにした。実行時に消え、読み込み先を評価しないため。型の変化は親の検証の `typecheck` が全件で確かめる。`import { type A, b }` のように値を含みうる文と、`type` という名前の default import は従来どおり数える。単体テストと設定の手引き（[[specdojo:exec-config-guide]]）を更新した。

### 5.4. 入れなかった案

| 案                                                               | 入れなかった理由                                                                                                                     |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `pipeline-e2e`（77 秒）と `register-resume`（55 秒）も分ける     | 次の律速になる。resume の `describe` 固有の準備（`startReporterBlock` と `afterEach`）を分けた先でも持つ必要があり、別の todo で扱う |
| `describe.concurrent` でファイルの中を並べる                     | テストが `process.chdir`・`process.argv`・環境変数・`vi.spyOn` を書き換えるため、同じ worker の中で並べると干渉する                  |
| CLI を子プロセスで起動するテストを、CLI の全体に依存させない     | CLI の起動は import の全体を評価するため、外すと見逃しが生じる（確かめる範囲を狭める）                                               |
| `git-environment.ts` から `cross-process-lock.ts` への依存を外す | 実行時の依存で、テストの隔離の正本にかかわる。選び方の直しの範囲を超える                                                             |
| git のリポジトリの作成を共有する                                 | `register-pipeline-e2e` はすでに共有済みで、1 件ごとの時間は pipeline の処理そのもの                                                 |

### 5.5. 直しの前後

前の秒数は 3Z3D の run の記録（並べた run の負荷のもと）と、executor での `register-pipeline-e2e` 単独の再計測。後の秒数は executor で選ばれたファイルを vitest で直接流した値（負荷の小さい状態）。親 runner の結果を正とする。

| 代表の変更                                                          | 前: ファイル数 | 前: 秒                         | 後: ファイル数                                 | 後: 秒 |
| ------------------------------------------------------------------- | -------------- | ------------------------------ | ---------------------------------------------- | ------ |
| 3Z3D の変更（`src/exec/events.ts` など 4 ファイルとテスト 1 つ）    | 37 / 62        | 139.7（run の記録）            | 36 / 65（分けた 4 ファイルを 1 つと数えて 33） | 79.4   |
| runner の 1 ファイル（`src/exec/run/agent-pipeline.ts`）            | 23 / 62        | 139.5 以上（最も遅いファイル） | 26 / 65（同じく 23）                           | 78.7   |
| `src/shared` の 1 ファイル（`src/shared/frontmatter-namespace.ts`） | 49 / 62        | 139.5 以上（最も遅いファイル） | 52 / 65（同じく 49）                           | 80.5   |

- 型だけの import を数えないことで、`src/shared/specdojo-config.ts` の変更は 56 から 51 ファイルに減った（65 ファイルでの数）。秒数への効きは小さく、主な効果は分けたことによる。
- 後の秒数は `pipeline-e2e`（約 78 秒）で決まる。次は `pipeline-e2e` と `register-resume` を分けると約 60 秒以下が見込める。

### 5.6. 迷った点と決めたこと

- 分ける対象は `register-pipeline-e2e` だけにした。140 秒の律速を外す効果が最も大きく、次の 2 ファイルは `describe` 固有の準備の扱いを決める必要があるため。残りは別の todo として起票を提案する。
- 分けたファイルの `describe` の名前は元のまま（`exec run --register executor/reporter pipeline (E2E)`）にし、テストの名前で過去の記録と突き合わせられるようにした。
- 共通の fixture は、`tests/helpers/**` に置くと関係するテストの選び方で全件に戻るため、`tests/src/update/update-fixture.ts` の前例にならって `tests/src/exec/` に置いた。
- 保護された設定（`.specdojo/`・`package.json`・`lefthook.yml`・vitest の設定など）は変えていない。変更の提案もない。

### 5.7. CHANGELOG に書く事項

- 区分: 性能
- 文案: 親の検証の `test-integration` で、関係するテストを選ぶとき `import type` / `export type` の文を依存として数えないようにしました。あわせて、最も遅かった統合テストのファイルを 4 つに分け、並べて流せるようにしました。代表の変更で約 140 秒から約 80 秒になります（PJR-N4R1）。

### 5.8. 残課題

- `pipeline-e2e`（約 78 秒）と `register-resume`（約 58 秒）を分ける todo の起票（提案）。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide]]（親の検証の `related` の説明を更新した）
