---
specdojo:
  id: prj-0001:pjr-mr0n-split-pipeline-e2e-register-resume
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T22:57:47Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T23:15:59Z"
  conclusion: pipeline-e2e と register-resume を共通の fixture と 8 つのファイルに分けた。テストの名前と件数は前後で同じ
  derived_from:
    - PJR-N4R1
  commit_type: test
  commit_scope: exec
---

# PJR-MR0N 遅い統合テストの pipeline-e2e と register-resume を分ける

## 1. 概要

PJR-N4R1 の後に test-integration の律速になった pipeline-e2e（約 78 秒）と register-resume（約 58 秒）を、共通の fixture と複数のファイルに分ける

## 2. 入力

- PJR-N4R1 で register-pipeline-e2e を 4 つに分け、親の検証の test-integration は約 140 秒から約 80 秒になった。残る律速は pipeline-e2e と register-resume（N4R1 の対応結果の残課題）
- 2026-12-02 に利用者が、しばらく指示できない間に実行できる todo を続けて流すことを求めた。オーケストレーターが N4R1 の残課題から起票した

## 3. 完了条件

- `pipeline-e2e` と `register-resume` の統合テストのファイルを、N4R1 の分け方（`tests/src/exec/` に共通の fixture を置き、`describe` の名前とテストの名前は変えない）にならって、それぞれ複数のファイルに分ける。resume の `describe` 固有の準備（`startReporterBlock` と `afterEach` など）は、分けた先でも同じに働くようにする。
- テストの本文と件数を変えない。分ける前後で、テストの名前の一覧が同じであることを確かめて個票の対応結果に書く。
- 分けた後に、分けたファイルを vitest で流した秒数と、代表の変更（runner の 1 ファイル）での test-integration の秒数を、個票の対応結果に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml`・vitest の設定など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                         | 担当 | 状態 | メモ                                                                                                             |
| --- | ---------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------- |
| 1   | 分ける前の 2 ファイルを流し、テストの名前とテストごとの秒数を集める          | DEV  | done | 48 件（32 件と 16 件）。分け目はテストごとの秒数から選んだ                                                       |
| 2   | `pipeline-e2e` を共通の fixture と 5 つのテストファイルに分ける              | DEV  | done | resume の `describe` を 4 ファイルに分けた                                                                       |
| 3   | `register-resume` を共通の fixture と 3 つのテストファイルに分ける           | DEV  | done | `describe` 固有の準備はない                                                                                      |
| 4   | 分ける前後でテストの名前の一覧と件数を突き合わせる                           | DEV  | done | 48 件で一致                                                                                                      |
| 5   | 分けたファイルと、代表の変更で選ばれるファイルの秒数を測る                   | DEV  | done | 対応結果の「秒数」                                                                                               |
| 6   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証を通す | DEV  | done | 親 runner が実行する。executor では分けたファイルを `eslint`・`prettier`・`tsc -p tsconfig.test.json` で直接確認 |

## 5. 対応結果

### 5.1. 分けたファイル

N4R1 にならい、共通の fixture を `tests/src/exec/` に置いた。`describe` の名前・テストの名前・テストの本文は変えていない。cwd・argv・環境変数・mock の復元は、各ファイルの先頭で fixture の hook（`usePipelineE2eHooks()`・`useRegisterResumeHooks()`）を呼んで登録する。

| 元のファイル                          | fixture                      | テストファイル                                                                   | 件数 |
| ------------------------------------- | ---------------------------- | -------------------------------------------------------------------------------- | ---- |
| `pipeline-e2e.integration.test.ts`    | `pipeline-e2e-fixture.ts`    | `pipeline-e2e`（`describe` の pipeline E2E と sync worktree）                    | 12   |
| 同上                                  | 同上                         | `pipeline-e2e-resume-restart`（executor からのやり直しと executor の交代）       | 5    |
| 同上                                  | 同上                         | `pipeline-e2e-resume-reject`（`--resume-from executor` を拒む条件と rate limit） | 7    |
| 同上                                  | 同上                         | `pipeline-e2e-resume-integrate`（reporter と統合の段からの再開）                 | 4    |
| 同上                                  | 同上                         | `pipeline-e2e-resume-merged`（merge の途中・統合済み・親の検証の失敗）           | 4    |
| `register-resume.integration.test.ts` | `register-resume-fixture.ts` | `register-resume`（準備の再開と reporter の段の再開）                            | 5    |
| 同上                                  | 同上                         | `register-resume-sync`（job の worktree と統合先の直しの取り込み）               | 4    |
| 同上                                  | 同上                         | `register-resume-guard`（保護された設定の block と再開を拒む条件）               | 7    |

resume の `describe` 固有の準備は次のようにした。

- `startReporterBlock` の本体は fixture の `prepareReporterBlock`（fixture と worktree の基準の作成・mock・振る舞いの設定）と `runReporterBlock`（run と exitCode の確認）に移した。テストの本文が `fixture`・`worktreeBase` を直接読み書きするため、4 ファイルの `describe` にはそれぞれ同じ変数と、それへ代入する 4 行の `startReporterBlock` と `afterEach` を置いた。
- 3 つの `describe` で同じだった `afterEach` の片付け（起動済みの run を待ち、cwd を戻して一時ディレクトリを消す）は `removePipelineFixture` に、`selfRunArgs` の mock は `mockSelfRunArgs` にまとめた。`describe` の準備の書き方は変えたが、テストの本文は変えていない。

### 5.2. テストの名前の一覧

分ける前の 2 ファイルと、分けた後の 8 ファイルを vitest の JSON の reporter で流し、`fullName`（`describe` の名前とテストの名前）を並べ替えて突き合わせた。前後とも 48 件で、一覧は一致した。分けた後も 48 件が通った。

### 5.3. 秒数

executor で vitest を直接流した値。同じ機械の負荷でぶれるため、親 runner の結果を正とする。

| 流したもの                                                                            | 前                              | 後                                        |
| ------------------------------------------------------------------------------------- | ------------------------------- | ----------------------------------------- |
| `pipeline-e2e`（単独、分けた後は 5 ファイル）                                         | 78.1 秒                         | 最も遅いファイル 21.2 秒（12.3〜21.2 秒） |
| `register-resume`（単独、分けた後は 3 ファイル）                                      | 56.0 秒                         | 最も遅いファイル 24.3 秒（15.2〜24.3 秒） |
| 分けた 8 ファイルをまとめて                                                           | 78.1 秒（2 ファイル）           | 25.7 秒                                   |
| 代表の変更（runner の 1 ファイル `src/exec/run/agent-pipeline.ts`）で選ばれるファイル | 26 / 65、78.7 秒（N4R1 の記録） | 32 / 71、59.6 秒と 81.5 秒（2 回）        |

- 代表の変更の 2 回は、測り始めの負荷（load average 19）の違いでぶれた。負荷の低い 2 回目（59.6 秒）では、律速は `register-pipeline-e2e` の 4 ファイル（41.7〜57.8 秒）に移った。負荷の高い 1 回目は 32 ファイルのすべてが遅くなり、`register-pipeline-e2e-recovery`（70.4 秒）が律速だった。
- 分ける前の組み合わせを同じ条件で測り直すことはしていない（原本の写しを `tests/` に置く必要があり、作業の範囲外のため）。前の値は N4R1 の記録である。

### 5.4. 迷った点と決めたこと

- 分け目は、テストごとの秒数から 1 ファイル約 20 秒になるように選んだ。16 コアの機械で worker を並べて流せるため、N4R1 の分け目（35〜48 秒）より細かくした。`describe` の中の並びは元の順のまま、続いた範囲で切った。
- `pipeline-e2e` の 2 つの小さい `describe`（pipeline E2E の 10 件と sync worktree の 2 件、合わせて約 10 秒）は 1 つのファイルに残した。元のファイル名を残し、過去の記録や運用メモの参照（`pm-orchestrator-playbook` の時間切れの注意）と突き合わせられるようにした。
- resume の `describe` の変数（`fixture`・`worktreeBase`）は fixture へ移さず、各ファイルの `describe` に置いた。移すとテストの本文の書き換えが要るため。
- 保護された設定（`.specdojo/`・`package.json`・`lefthook.yml`・vitest の設定など）は変えていない。変更の提案もない。

### 5.5. CHANGELOG に書く事項

- 区分: 性能
- 文案: 統合テストの `pipeline-e2e` と `register-resume` を共通の fixture と複数のファイルに分け、並べて流せるようにしました。1 ファイルの最も長い秒数が約 78 秒から約 25 秒になります（PJR-MR0N）。

### 5.6. 残課題

- 代表の変更での `test-integration` の律速は `register-pipeline-e2e` の 4 ファイル（負荷の低い状態で約 42〜58 秒）に移った。さらに縮めるには、これらを細かく分けるか、並べて流すときの CPU の競合を減らす必要がある。起票するかはオーケストレーターが判断する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-n4r1-parent-validation-integration-speed]]（分け方の前例と、分ける前の秒数の記録）
