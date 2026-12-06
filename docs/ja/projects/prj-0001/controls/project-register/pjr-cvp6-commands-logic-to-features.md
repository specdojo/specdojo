---
specdojo:
  id: prj-0001:pjr-cvp6-commands-logic-to-features
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T12:20:24Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T13:29:48Z"
  conclusion: src/commands の中身の処理を init・build・watch・orchestrator・git・doctor などの機能のディレクトリへ移し、src/commands を CLI の組み立てだけにした（5,164 行から 509 行）。テストも置き場を合わせて移した
  derived_from:
    - PJR-S3PZ
---

# PJR-CVP6 src/commands の中身の処理を機能ごとのディレクトリへ移し、テストの置き場をそろえる

## 1. 概要

src/commands を CLI の組み立てだけにし、init・build・watch・guarded-push・night-orchestrator・orchestrator-handoff などの処理を機能ごとのディレクトリへ移し、vscode のテストを tests/packages へ移す

## 2. 入力

- 2026-12-06 のコードの置き場の確認で、src/commands が TypeScript の実装ルール（CLI の組み立てに専念）と違い、中身の処理を抱えていると分かった
- specdojo-cli も履歴なしで始めるため、移す前に置き場をそろえる（2026-12-06、利用者）

## 3. 完了条件

- `src/commands/` に置かれた中身の処理（`init.ts`・`build.ts`・`build-freshness.ts`・`watch.ts`・`guarded-push.ts`・`night-orchestrator.ts`・`orchestrator-handoff.ts` など）を、機能ごとのディレクトリ（例: `src/init/`・`src/build/`・`src/watch/`・`src/orchestrator/`・`src/git/`）へ移す。`src/commands/` にはコマンドの登録（オプションの定義と、機能の関数の呼び出し）だけを残す。動きは変えない。移した先の案と理由を個票の対応結果に書く。
- 移したコードの依存の向きが TypeScript の実装ルール（`src/shared/` は依存の根、ほかの機能から `src/commands/` を import しない、機能どうしの循環を増やさない）を守ることを、`npm run lint:ts` と `npm run typecheck` で確かめる。`src/commands/` が CLI の組み立てだけであることを ESLint の規則で検査できるか確かめ、できるなら足す。
- テストを、移したコードの置き場に合わせて移す。`tests/vscode-markdown-table.test.ts` を `tests/packages/vscode-specdojo/` へ移す。
- CLI の `--help` の出力とコマンドの動きが変わらないことを、既存のテストで確かめる。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項（利用者に見える変更が無ければ「無し」）を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                                  | 担当 | 状態 | メモ                                                                     |
| --- | ------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------ |
| 1   | `src/commands/` の処理を機能ごとのディレクトリへ移し、commands を登録だけにする       | DEV  | done | 移した先は対応結果の表                                                   |
| 2   | `src/commands/` から `node:` の import を禁じる ESLint の規則を足し、新しい機能を登録 | DEV  | done | `eslint.config.js`。実装ルールにも 1 行足した                            |
| 3   | テストを移した先に合わせて移し、vscode のテストを `tests/packages/` へ移す            | DEV  | done | `tests/packages/vscode-specdojo/markdown-table.test.ts`                  |
| 4   | `--help` とコマンドの動きが変わらないことを確かめる                                   | DEV  | done | 19 コマンドの `--help` が移す前と一致。関係する単体テスト 425 件が通った |
| 5   | `npm test` 相当（test-unit・test-integration・typecheck）と `lint:ts`                 | DEV  | open | executor の sandbox では流さず、親の runner の検証で確かめる             |

## 5. 対応結果

### 5.1. 移した先と理由

`src/commands/` には、オプションの定義と機能の関数の呼び出しだけを残した。action の本体（オプションの検査、ファイルの読み書き、子プロセスの起動）は、次の機能ディレクトリの `run*` 関数へ移した。動きは変えていない。

| 移す前（`src/commands/`）        | 移した先                                        | 理由                                                                        |
| -------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------- |
| `init.ts`                        | `src/init/init.ts`                              | 既存の `src/init/environment.ts` と同じ init の機能にまとめる               |
| `build.ts`・`build-freshness.ts` | `src/build/build.ts`・`src/build/freshness.ts`  | 段の解決と `--skip-fresh` の判定は build だけが使う                         |
| `watch.ts`                       | `src/watch/watch.ts`                            | ファイル監視は build と別の常駐処理のため分ける                             |
| `git.ts`・`guarded-push.ts`      | `src/git/git.ts`・`src/git/guarded-push.ts`     | guarded-push は git の lifecycle lock の実行を使う。Git の操作で 1 つにする |
| `orchestrator.ts`                | `src/orchestrator/launch.ts`                    | orchestrator のサブコマンドの処理を 1 つの機能にまとめる                    |
| `night-orchestrator.ts`          | `src/orchestrator/night.ts`                     | 同上                                                                        |
| `orchestrator-handoff.ts`        | `src/orchestrator/handoff.ts`                   | 同上                                                                        |
| `nightly-integration-tests.ts`   | `src/orchestrator/nightly-integration-tests.ts` | 同上                                                                        |
| `watch-scan.ts`                  | `src/orchestrator/watch-scan.ts`                | 同上。見張りの判定の本体は従来どおり `src/exec/` にある                     |
| `doctor.ts`                      | `src/doctor/doctor.ts`                          | 前提の検査は init と別のコマンドのため分ける                                |
| `agent.ts` の action             | `src/agent/agent.ts`                            | `src/orchestrator/` を使うため `src/exec/` へ置くと循環するので分ける       |
| `update.ts` の action            | `src/update/command.ts`                         | 既存の update の機能に寄せる                                                |

- `where.ts` と `cli-program.ts` はもともと登録だけのため残した。`agent.ts` が持っていた `src/exec/agent-plan.ts` の再 export は消し、テストは `src/exec/agent-plan.ts` から import する。
- 新しい機能どうしの import は `src/agent/` → `src/orchestrator/`、`src/doctor/` → `src/init/` だけで、循環は増えていない。

### 5.2. ESLint の規則

- `src/commands/**` から `node:` のモジュールを import すると `no-restricted-imports` の error にする規則を足した。ファイル・プロセスの入出力は機能ディレクトリへ置く、という形で「登録だけ」を検査する。`src/commands/` に `node:fs` を import するファイルを一時的に置き、error になることを確かめた。
- `src/shared/` が import してはならない機能の一覧に `agent`・`build`・`doctor`・`git`・`init`・`orchestrator`・`update`・`watch` を足した。
- `.github/instructions/typescript.instructions.md` の「モジュールと import」に、この規則を 1 行で足した。
- `.prettierignore` の `build` が `src/build/` と `tests/src/build/` も外していたため、ルートだけを指す `/build` にした。

### 5.3. テストの置き場

- 機能の関数を確かめるテストは、移した先に合わせて `tests/src/build/`・`tests/src/git/`・`tests/src/init/`・`tests/src/orchestrator/`・`tests/src/doctor/` へ移した（名前は移した先のファイル名に合わせた）。
- コマンドの登録を CLI として確かめるテスト（`agent.test.ts`・`build.test.ts`（旧 `build-command.test.ts`）・`deprecated-options.test.ts`・`where.integration.test.ts`）は `tests/src/commands/` に残した。
- `tests/vscode-markdown-table.test.ts` を `tests/packages/vscode-specdojo/markdown-table.test.ts` へ移した。
- `tests/src/init/init-isolation.test.ts` の静的検査が見るテストのパスを、移した先に合わせた。

### 5.4. 確かめたこと

- 移す前（HEAD）と移した後で、`init`・`build`・`watch`・`git`・`guarded-push`・`doctor`・`update`・`where`・`orchestrator` とその 8 つのサブコマンド・`agent run`・`agent launch` の `--help` の出力が一致した。
- 関係する単体テスト 26 ファイル 425 件が通った。`npm run lint:ts`・`npm run typecheck`・`npm run test:unit`・`npm run test:integration` は親の runner の検証で確かめる。

### 5.5. CHANGELOG

無し（利用者に見えるコマンド・オプション・出力は変えていない）。

### 5.6. 残課題

- 成果物カタログの `evidence_refs`（`dct-data-flow.yaml` の 5 か所、`dct-test-specs.yaml` の 3 か所）と、product の文書（`bps-init-required`・`bps-init-optional`・`bps-derived-standalone`・`bps-derived-project-scoped`・`bdd-worktree-branch.yaml`）が旧パス（`src/commands/init.ts` など）を指している。旧パスのファイルは登録として残るため `catalog validate` は通るが、処理の本体は移した先にある。本タスクの範囲外として変更せず、付け替えるかを判断する。

## 6. 関連ドキュメント

- `.github/instructions/typescript.instructions.md`（モジュールと import の規則）
- [[sysd-cross-cutting-policy]]（V5 の検証対象 `tests/src/commands/`）
