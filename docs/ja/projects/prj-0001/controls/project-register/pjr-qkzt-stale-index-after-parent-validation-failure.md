---
specdojo:
  id: prj-0001:pjr-qkzt-stale-index-after-parent-validation-failure
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T13:09:35Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T13:37:19Z"
  conclusion: 止まった run の記帳が pathspec commit の一時 index で整形され、本来の index に整形前の実行記録が残っていた。記帳の後に commit した対象の index を HEAD に戻し、登録簿の取り込みは実行記録だけのずれなら片付けて進み、それ以外は片付け方を示して止まるようにした
  derived_from:
    - PJR-WG00
    - PJR-5KRY
---

# PJR-QKZT 親の検証で止まった run の後、統合先の index に整形する前の実行記録が残り、次の run と登録簿の取り込みが止まる

## 1. 課題内容

親の検証で run が止まった後、統合先（本体の作業ツリー）の index に、commit の hook で整形する前の evidence.json が残り、HEAD と作業ツリー（整形後で同じ中身）と食い違う。残ると次の exec run と register branch-merge が「Register merge requires no staged changes」で始まる前に止まる

## 2. 入力

- 利用者の判断（2026-12-05）: runner が統合先の index に古い実行記録を残す件を issue として起票する。担当は DEV、期限は 12/17
- オーケストレーターの観測（2026-12-05）: PJR-WG00（2 回目）と PJR-5KRY（1 回目）が親の検証で止まった後、本体の作業ツリーの git status が MM（index と作業ツリーの両方が HEAD と違う）になった。5KRY では、HEAD と作業ツリーの execution/runs/register/PJR-5KRY/20261205T125522Z-2d168906/evidence.json は整形後の同じ中身（`selected_tests` の配列が 1 行）で、index だけが整形前の中身（配列が複数行）だった
- 影響: 残っている間、次の exec run（PJR-NE6A・PJR-5KRY の再開）が「register branch merge failed before resume: Register merge requires no staged changes」で始まる前に止まり、register branch-merge も同じ理由で止まった。オーケストレーターが specdojo git -- restore --staged で index を HEAD に戻して片付けた
- 見立て（確かめていない）: runner が実行記録を commit するとき、pre-commit の整形（lefthook の format・markdown の `stage_fixed`）が commit には反映されるが、その後の何かの処理で index に整形前の中身が戻る。WG00 の件は lefthook.yml の format の起動を hook-tool に替える前（PJR-4J1Y の反映の前）に起きたため、その変更が原因ではない

## 3. 影響範囲

| 観点         | 影響                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------- |
| スコープ     | register の worktree 実行が失敗で止まったときの wait の commit と、登録簿の取り込みの入口 |
| スケジュール | 残るたびに次の run と `register branch-merge` が止まり、オーケストレーターの手当てが要る  |
| コスト       | 手当ての手間だけで、追加の費用はない                                                      |
| 品質         | HEAD と作業ツリーは整形後で一致しており、commit 済みの記録の中身は損なわれていない        |
| 関係者       | オーケストレーター（片付けを担う）と DEV                                                  |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 原因     | 未確定。親の検証で止まった後の実行記録の commit と、commit の hook の整形（`stage_fixed`）の組み合わせで index に整形前の中身が残る見込み                                |
| 対応策   | 統合テストで再現して原因を決め、止まった後に統合先の index が HEAD と食い違わないよう直す。残っていても次の run と登録簿の取り込みが片付けるか、片付け方を案内して止まる |
| 依存事項 | なし                                                                                                                                                                     |
| 完了条件 | 下の一覧                                                                                                                                                                 |

完了条件:

- 実際の Git と lefthook（または同じ働きの pre-commit の整形）を使う統合テストで、親の検証で止まった run の後に統合先の index に整形前の実行記録が残る現象を再現し、原因（どの処理が index に何を書くか）を個票の対応結果に書く。再現できない場合は、試した条件と結果を書いて止まる。
- 親の検証で止まった後も、統合先の index が HEAD（または作業ツリー）と食い違わないよう直す。runner が書いた実行記録だけを対象にし、利用者が index に載せた変更には触れない。
- それでも食い違いが残っている場合、次の `exec run --register` と `register branch-merge` は、runner が書いた実行記録の食い違いだけなら自分で片付けて進み、それ以外の index の変更があれば、対象のファイルと片付け方（`specdojo git -- restore --staged <path>` など）を示して止まる。
- 上の動きを統合テストで確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

### 5.1. 原因

- 統合テストで再現した。親の検証で止まった run は `registerWaitSummary` から `commitRegisterWaitState` を経て `commitRegisterState` へ進み、実行記録（evidence.json・pipeline-state.json・result.md など）を追加の対象として `git commit -m <message> -- <paths>`（pathspec commit）で commit する。
- pathspec commit は一時 index で commit する。pre-commit の整形と `git add`（lefthook の `stage_fixed`）は一時 index と作業ツリーにだけ入り、本来の index には整形前の中身が残る。結果は HEAD と作業ツリーが整形後、index だけが整形前の MM になる。
- `commitRegisterState` の収束の段（`stabilizeCommitTargets`）は `remainingPaths`（登録簿の pjr-index・個票・イベント・生成ビュー）だけを見直すため、追加で渡した実行記録の index は直らない。register_sync を有効にした prj-0001 では登録簿の対象が専用ブランチへ移り、wait の commit は実行記録だけになるため、毎回この形で残る。
- PJR-Y3XS は `register --commit`・grade・イベントの commit に `restoreIndexAfterPathspecCommit` を入れたが、この経路は対象外だった。

### 5.2. 修正

- `src/exec/run/register-state.ts`: `commitRegisterState` と `commitRegisterStateAsync` の commit と収束の後に、commit した対象へ `restoreIndexAfterPathspecCommit` をかける。作業ツリーが HEAD と一致する対象だけを index でも HEAD へ戻すため、利用者が index に載せた別の変更には触れない。
- `src/shared/register-merge.ts`: 取り込みの前の staged の検査を `clearRunRecordIndexDrift` に替えた。staged の対象がすべて run の実行記録（`runs/{register,schedule,job}/<item>/<run>/` 配下）で作業ツリーが HEAD と一致するときは、index を HEAD へ戻して警告を出し、取り込みへ進む。それ以外の staged の変更があれば何も触らずに止まり、対象のファイルと `specdojo git -- restore --staged -- <path>` を案内する。`exec run --register`（開始前・再開前の取り込み）と `register branch-merge` はどちらもこの関数を通る。

### 5.3. 確認結果

- `tests/src/exec/register-wait-index.integration.test.ts` を追加した。実 Git と、整形して `git add` する pre-commit hook（lefthook の format と `stage_fixed` と同じ働き）を使い、次を確かめる。
  - pathspec commit の後に、index だけに整形前の evidence.json が残る（MM）こと（再現）。
  - wait の commit（`commitRegisterWaitState`）の後に index が HEAD と一致すること。修正を外すと失敗することも確かめた。
  - wait の commit が利用者の staged の変更を残すこと。
  - `mergeRegisterBranch` が実行記録だけのずれを片付けて進むこと。
  - それ以外の staged の変更があると、ファイルと片付け方を示して止まり、index を変えないこと。
- executor では追加したテストと `tests/src/register/register-branch.integration.test.ts` を個別に流して通した。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` などは親の検証で流す。

### 5.4. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: `exec run --register` が親の検証などで止まった後、統合先の index に整形前の実行記録が残り、次の run と `register branch-merge` が「Register merge requires no staged changes」で止まる不具合を直した。wait の commit の後に index を HEAD へ揃え、取り込みの前には実行記録だけのずれを自分で片付ける。ほかの staged の変更があれば、対象のファイルと `specdojo git -- restore --staged -- <path>` を示して止まる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-y3xs-register-commit-integration-race|PJR-Y3XS]]: pathspec commit の後に index を HEAD へ戻す処理を入れた先行の項目
- [[prj-0001:pjr-wg00-migrate-run-records-script|PJR-WG00]]・[[prj-0001:pjr-5kry-release-publish-script|PJR-5KRY]]: 現象を観測した run
