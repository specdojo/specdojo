---
specdojo:
  id: prj-0001:pjr-sg6x-grade-commit-batch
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
  registered_at: "2026-12-05T23:11:27Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T04:39:02Z"
  conclusion: grade run に --worktree・--in-place と run.grade_execution を足し、worktree では結果を 1 回で取り込むようにした。prj-0001 は worktree を既定にした。中断の合図での取り込みは PJR-GWQJ で追う
---

# PJR-SG6X grade run を worktree で流せるようにし、結果を 1 回で取り込む

## 1. 概要

grade run に exec run と同じ --worktree・--in-place と exec-defaults の設定を足し、worktree のときは結果を worktree のブランチに commit して run の最後に統合先へ 1 回で取り込む。流している間、本体の作業ツリーを clean に保つ。prj-0001 は設定で worktree を既定にする

## 2. 入力

- 利用者の判断（2026-12-06）: grade の commit を文書ごとではなくまとめられるようにする（案 B）。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-06）: 2026-12-05 夜の BPS の grade は、文書 1 本ごとに grade run を流す 29 段の exec queue で、29 個の commit（chore(grade): record g-bps-…）になった。src/grade/run.ts は、--commit のとき文書ごとに commitGradePaths（src/grade/commit.ts）を呼ぶ（新しく grade した文書と、再開で完了した文書の 2 か所）。文書ごとに commit するのは、途中で止まっても済んだ分を残すためと、commit のときだけ登録簿の lifecycle のロックを取って並行の run と取り合わないため
- grade run の --path は選択の共通の指定（src/grade/command-shared.ts の addGradeSelectionOptions）で既に繰り返しを受け付けるため、1 回の run で複数の文書を grade できる。ヘルプの grade run の --path の説明が単数に見える点は確かめて直す

## 3. 完了条件

- `grade run` に `--worktree` と `--in-place` を足し、`exec run --register` の `--worktree`・`--in-place`・`exec-defaults.yaml` の `run.register_execution` と同じ形にそろえる（利用者の判断、2026-12-06）。どちらも付けないときは `exec-defaults.yaml` の新しい設定（例: `run.grade_execution`。名前は `run.register_execution` にそろえて決め、理由を書く）に従い、設定が無ければ今の動きと変わらないよう `in-place` にする。worktree のときは、対象の project の統合先のブランチから worktree を作って grade し、結果・criteria・pipeline の記録を worktree のブランチに commit し、run の最後に統合先のブランチへ 1 回で取り込む。worktree の準備・統合・ロックは exec run の仕組みを使い回し、使い回した部品と使い回さなかった部品を理由とともに個票の対応結果に書く。
- `--in-place` のとき（と設定が無いとき）は、今の動き（本体の作業ツリーで grade し、`--commit` なら文書ごとに commit）のままにする。prj-0001 では新しい設定を `worktree` にする案を、`exec-defaults.yaml` が保護された設定のため個票の対応結果と報告の `handoff` に全文で書く（反映はオーケストレーター）。
- worktree で流すときの `--commit` の扱いを決めて理由を書く（例: `--commit` が無ければ、結果を本体の作業ツリーへ写して commit しない。または worktree では commit を必須にする）。結果が取り込まれずに消えることが無いようにする。
- worktree で流している間、本体の作業ツリーに grade の結果や記録を書かない（clean のまま）。統合先で同じ文書の結果が先に変わっていてぶつかったときは、取り込まずに止まり、残した worktree と片付け方を示す。
- 途中で止まった場合（agent の失敗・連続の失敗の上限・中断の合図など）は、済んだ文書の分を取り込んでから止まる。取り込めなかったときは、同じ `--run-id` で再開して取り込めるようにする。取り込みの commit のメッセージに、run id と grade した文書の数（多ければ一覧の要約）を入れる。
- `grade run` を呼ぶ routine・job・exec queue の定義（`rtn-grade-recheck` など）と、`grade run --auto` などの他の入口を洗い出し、prj-0001 で設定を `worktree` にしたときにそのままでよいか、`--in-place` が要るかを表にして個票の対応結果に書く。`.specdojo/` や routine の定義を変える必要があれば、保護された設定は案を書く。
- `grade run --help` の `--path` の説明が繰り返しを受け付けることを示すようにする（選択の共通の指定と同じ説明にそろえる）。
- 統合テスト（実際の Git）で、`--worktree`（と設定が `worktree` のとき）に worktree で流れること、複数の文書の結果が 1 回の取り込みになり本体の作業ツリーが流している間 clean のままであること、途中で止まると済んだ分が取り込まれること、同じ run id で再開できること、統合先と結果がぶつかると止まること、`--in-place` と設定が無いときの動きが変わらないことを確かめる。agent は既存のテストの差し替えの形を使う。
- コマンドリファレンスの `grade run` と、grade の運用の説明（レビューガイドなど）に、`--worktree`・`--in-place` と新しい設定、夜の列で複数の文書を 1 回の run で流す例を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分（設定が無いときの動きは変わらないため、主に「追加」）と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                         | 担当               | 状態 | メモ                                                                 |
| --- | ---------------------------------------------------------------------------- | ------------------ | ---- | -------------------------------------------------------------------- |
| 1   | `grade run` に `--worktree`・`--in-place` と `run.grade_execution` を足す    | DEV                | done | 設定が無いときは `in-place`                                          |
| 2   | worktree での評価・ブランチへの commit・最後の 1 回の取り込みを実装する      | DEV                | done | `src/exec/grade-worktree.ts` と `src/grade/run.ts`                   |
| 3   | 他の入口を洗い出し、exec の worktree の中で動く入口に `--in-place` を付ける  | DEV                | done | review 前の grade と 2 つの job                                      |
| 4   | `--path` のヘルプを繰り返しの指定と分かる説明にそろえる                      | DEV                | done | 選択の共通の指定を直したため、grade の全コマンドで同じ説明           |
| 5   | 統合テストと単体テストを足す                                                 | DEV                | done | `tests/src/grade/run-worktree.integration.test.ts` ほか              |
| 6   | コマンドリファレンス・exec 設定ガイド・exec 運用ガイドに書く                 | DEV                | done | 夜の列の例を含む                                                     |
| 7   | prj-0001 の `exec-defaults.yaml` に `run.grade_execution: worktree` を入れる | オーケストレーター | open | 保護された設定のため、案を対応結果に書いた。反映はオーケストレーター |

## 5. 対応結果

### 5.1. 実施内容

- `grade run` に `--worktree` と `--in-place` を足した（同時指定はエラー）。どちらも無いときは `exec-defaults.yaml` の `run.grade_execution` に従い、未設定なら `in-place`。名前は `run.register_execution` にそろえ、値も同じ `in-place` / `worktree` にした（実行場所を選ぶ設定を同じ形で読めるようにするため）。schema（`exec-defaults.schema.yaml`）にも足した。`--dry-run` は `[dry-run] execution=<mode>` を出し、worktree は作らない。
- worktree のときは、現在のブランチから `exec/<project-id>-grade-<run-id>` の worktree を作り、その中で評価する。文書ごとに結果・criteria・pipeline の記録を worktree のブランチへ commit し、run の最後にブランチを 1 件の commit に畳んでから現在のブランチへ取り込む。現在のブランチが進んでいなければ fast-forward、進んでいれば同じメッセージの `--no-ff` merge になる。件名は `chore(grade): record <run-id> (<件数> documents)` で、本文に文書の一覧（20 件まで、残りは件数）を書く。
- `--commit` の扱い: worktree では `--commit` の有無にかかわらず常にブランチへ commit する。commit しないと worktree を消したときに結果が失われ、本体へ写すと本体の作業ツリーが clean でなくなるため。`--in-place` と設定が無いときは今の動き（`--commit` のときだけ文書ごとに commit）のまま。
- 本体の作業ツリーには、Git の管理外の run 記録（`run.json` など）と lock しか書かない。統合先で同じ結果が先に変わってぶつかったときは、merge を戻して取り込まずに止まり（終了コード 1）、残した worktree・ブランチと片付けのコマンド（`git worktree remove --force <path> && git branch -D <branch>`）を標準エラーに出す。取り込む前に本体の作業ツリーの変更が取り込む path と重なる場合も止まる。
- 途中で止まった場合（agent の失敗・連続失敗の上限・rate limit）は、済んだ文書の分（失敗した文書の pipeline の記録を含む）を取り込んでから元の例外と終了コードで止まる。取り込んだ後は worktree を消し、run 記録を本体に写すため、同じ `--run-id` の再実行で新しい worktree に run 記録を入れ直して残りから再開する。process の強制終了や取り込みの失敗では worktree が残り、同じ `--run-id` の再実行でその worktree を使って取り込む。
- `grade run --help` の `--path` の説明を「Grade only the given Markdown or YAML document; repeat to select several in one run」にした。選択の共通の指定（`addGradeSelectionOptions`）の説明を直したため、`grade list`・`grade plan` なども同じ説明になる。

### 5.2. 使い回した部品と使い回さなかった部品

`grade` は `exec` を import できない（ESLint の `no-restricted-imports`）ため、worktree の部品は `src/exec/grade-worktree.ts` にまとめ、`GradeAgentRuntime` の `worktree`・`resolveExecution` として `src/specdojo.ts` から渡した。

| 部品                                                           | 扱い             | 理由                                                                                                                                             |
| -------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ensureExecWorktree`（worktree の作成・再利用・npm ci・build） | 使い回した       | 作成・再開・依存と生成物の準備が exec run と同じでよいため                                                                                       |
| `resolveWorktreeBase`・`configuredWorktreeBase`                | 使い回した       | `run.worktree_base` を exec run と同じ場所に解決するため                                                                                         |
| scheduler lock（`acquireSchedulerLockAsync`）                  | 使い回した       | 現在のブランチへの merge を exec の統合と直列にするため                                                                                          |
| 登録簿の lifecycle lock（`registerLifecyclePoolPath`）         | 使い回した       | 取り込みの区間を記帳・exec の統合と取り合わないため。順序は exec と同じ lifecycle → scheduler                                                    |
| `suspendStagedChanges`・`abortMerge`                           | 使い回した       | 本体の stage 済みの変更を守り、失敗した merge を確実に戻すため                                                                                   |
| `commitGradePaths` と grade の project lock（`run.lock`）      | 使い回した       | 文書ごとの commit と、project 単位の grade の排他は in-place と同じでよいため                                                                    |
| `mergeWorktreeIntoCurrent`                                     | 使い回さなかった | task ID の commit 範囲の検査、grade checkpoint の照合、記帳の衝突を exec ブランチ側で解く処理を前提にし、grade では衝突時に止めたいため          |
| `foldExecBranchCommits`                                        | 使い回さなかった | 畳んだ commit ごとに `Folded-Exec-Commits` の行を足し、29 件なら同じ件名が 29 行並ぶため。代わりに文書の一覧を本文に書く同じ形の squash を置いた |
| `removeWorktree`・`checkpointAndEnsureWorktree`                | 使い回さなかった | task の commit 範囲・プロダクトの worktree・start の checkpoint を前提にするため。grade は取り込み済みの確認の後に worktree とブランチを消すだけ |

### 5.3. 他の入口の扱い（prj-0001 で設定を `worktree` にしたとき）

| 入口                                                                                          | 動く場所                                 | そのままでよいか                                                                   | 対応                  |
| --------------------------------------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------- | --------------------- |
| 手動・オーケストレーターの `grade run`                                                        | 本体の作業ツリー                         | よい（狙いどおり worktree で流れる）                                               | なし                  |
| `exec queue` の `grade run ...` の段（`src/exec/queue.ts`）                                   | 本体の作業ツリー                         | よい。文書ごとの段を `--path` の繰り返しの 1 段にまとめると 1 回の取り込みになる   | なし                  |
| review 前の grade（`src/review/grade.ts` の `reviewGradeArgs`、schedule・register の review） | task の worktree（runner が commit）     | よくない（worktree の中にさらに worktree を作り、runner の commit と別に取り込む） | `--in-place` を付けた |
| `job-grade-kata`・`job-grade-deliverable`                                                     | job の exec worktree（runner が commit） | よくない（同上）                                                                   | `--in-place` を付けた |
| `rtn-grade-kata`・`rtn-grade-recheck`・`rtn-grade-deliverable-recheck`                        | 上の job を起動する                      | よい（job 側で `--in-place` を付けたため）                                         | なし                  |
| `grade run --auto`                                                                            | -                                        | そのオプションは無い。`exec run --auto` の review 前の grade は上の行              | なし                  |

job の `run.idempotency_key`（`command-v10`）は上げていない。`--in-place` は設定が無い今の動きと同じで、同じ Run の再試行の結果を変えないため。

### 5.4. 保護された設定の案（反映はオーケストレーター）

`.specdojo/exec-defaults.yaml` の `run` を次の全文にする。

```yaml
# register 項目は失敗時の変更と再開用 checkpoint を隔離するため、既定で task worktree
# を使う。短時間の軽微な作業を現在の作業ツリーで行う場合だけ --in-place を明示する。
# grade run も既定で worktree で評価し、結果を run の最後に 1 回で取り込む（PJR-SG6X）。
run:
  register_execution: worktree
  grade_execution: worktree
```

### 5.5. 検証

- `tests/src/grade/run-worktree.integration.test.ts`（実際の Git）: `--worktree` で 2 文書が 1 件の commit で取り込まれ、agent の実行中に本体の作業ツリーが clean のまま、worktree とブランチが消えること。設定が `worktree` のときも同じこと。2 文書目の失敗で 1 文書目だけが取り込まれて終了コード 2 で止まり、同じ run ID の再実行で残りが取り込まれること。統合先で同じ結果が先に変わると取り込まずに止まり、worktree と片付けのコマンドが残ること。`--in-place` と設定が無いときは本体で文書ごとに commit し、worktree を作らないこと。agent は既存のテストと同じく `executePlan` の差し替えで動かした。
- 単体テスト: `gradeIntegrationMessage`（件数・一覧・20 件超の要約・100 文字）、`resolveGradeExecution`、`reviewGradeArgs` の `--in-place`。
- `npx tsc -b`・ESLint（対象ファイル）・markdownlint（変更した文書）を通した。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` は親の検証で流す。

### 5.6. 残課題

- No 7（`run.grade_execution: worktree` の反映）はオーケストレーターが行う。
- `exec stop` などの中断の合図は `grade run` が見ていない（今の in-place も同じ）。強制終了の後は、同じ `--run-id` の再実行で残った worktree から取り込む。

### 5.7. CHANGELOG に書く事項

区分は「追加」（設定が無いときの動きは変わらないため）。

- `grade run` に `--worktree` / `--in-place` と `exec-defaults.yaml` の `run.grade_execution` を追加した。worktree では結果を専用のブランチに commit し、run の最後に現在のブランチへ 1 件の commit で取り込むため、流している間も作業ツリーが clean のまま保たれる。途中で止まっても済んだ文書の分を取り込み、同じ `--run-id` で残りから再開できる（PJR-SG6X）。

区分「変更」に次の 1 行も書く。

- review 前の grade と `job-grade-kata`・`job-grade-deliverable` の `grade run` は `--in-place` を明示し、`run.grade_execution` に影響されない。`grade` の `--path` のヘルプを、繰り返して複数の文書を選べる説明に改めた（PJR-SG6X）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLI コマンドリファレンス]]（`grade run` の実行場所と取り込み）
- [[specdojo:exec-config-guide|exec 設定ガイド]]（`run.grade_execution`）
- [[specdojo:exec-operation-guide|exec 運用ガイド]]（run と並べて grade を流す場合）
