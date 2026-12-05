---
specdojo:
  id: prj-0001:pjr-6zxw-multi-developer-integration-test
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
  registered_at: "2026-12-05T02:40:57Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T05:02:03Z"
  conclusion: bare の remote と 2 つの clone で、並行の起票と状態遷移の rebase、拒まれた push の branch-push での回復、claim の取り合い、1 つの役割の member の claim と自動選択、develop への push の競合の 5 つの場面を確かめる統合テスト（tests/src/register/multi-developer.integration.test.ts）を足した。不具合は見つからなかった。実際の Windows の端末で確かめる 6 項目の手順の表と、作業ツリーの並び（オーケストレーターが追記）を個票に書いた
---

# PJR-6ZXW 複数人での開発を、2 つの clone を使う統合テストで自動で確かめる

## 1. 概要

2 人の開発者が別の clone から同じ project を並行して扱う場面（並行の記帳、claim の取り合い、develop への push の競合、1 つの役割の member の claim）を、bare の remote と 2 つの clone で再現する統合テストにする。実際の Windows の端末での試しは、手順の表にして別に行う

## 2. 入力

- 利用者の判断（2026-12-05）: 別の Windows の端末で specdojo を clone し、同じ GitHub のアカウントのまま、名簿に足した協力者 collab-a（prj-0001 は BA、prj-0002 は BA・DEV・UX）で複数人での開発を試す。試験の todo は担当 DEV、期限 12/17。試験は vitest などで自動化できないかを検討する
- オーケストレーターの調べ（2026-12-05）: 端末の中のロック（登録簿の lifecycle、統合の待ち合わせ）は別の端末には効かず、端末をまたぐ記帳は専用ブランチへの push と rebase で整合させる。member の roles は権限ではなく、schedule の claim と自動選択の振り分け（src/exec/core.ts の resolveClaimOwner、src/exec/commands.ts の ownerCandidates）に使われ、1 つの役割の member と複数の役割の member で処理が分かれる。登録簿の記帳（--by）は役割を確かめない。routine の状態は端末ごとに持つため、2 台で cron を動かすと二重に流れる
- 既存の統合テスト: `tests/src/register/register-branch*.integration.test.ts`・sync-branches.integration.test.ts は bare の remote を使い、別の clone が push した後の rebase（register-branch.integration.test.ts の「rebases a runner response after another clone pushes between its pull and push」）などを確かめている。guarded-push.integration.test.ts もある。2 人の開発者の一連の流れを通すテストはない
- GitHub の権限・branch protection・PR の承認は、同じアカウントでは試せない（PJR-CJQM の範囲）。この項目では扱わない

## 3. 完了条件

- bare の remote と 2 つの clone（開発者 A・B）を一時ディレクトリに作り、それぞれから specdojo の CLI を起動する統合テスト（`*.integration.test.ts`）を作る。登録簿の専用ブランチ（`sync`）を有効にした設定で、次の場面を確かめる。
  - A と B が同時に起票・状態遷移をしても、専用ブランチへの push と rebase で両方の記帳が残り、ID が重ならない。後から push した側が止まった場合は、案内どおりの操作で直る。
  - A と B が同じ schedule のタスクを claim したとき、後の側が正しく止まる（実行イベントの専用ブランチを通した取り合い）。
  - A と B が develop に並行して push したとき、後の側の `guarded-push` が fast-forward でないとして止まり、取り込んでから送り直せる。
  - 1 つの役割（BA）だけを持つ member の claim と自動選択が、BA のタスクだけを選び、claim の記録の担当が BA になる。複数の役割の member（今の indie）の振る舞いは変わらない。
- 見つかった不具合は、この項目で直せる小さなものは直し、大きなものは個票の対応結果に書いて別の項目にする案を書く。
- 実際の Windows の端末で確かめる項目（導入、Git Bash での記帳と `exec run`、Windows 側で routine を起動しないこと、agent のサインイン）を、自動のテストで確かめた範囲と分けて、手順の表として個票の対応結果に書く。手順は利用者が別の端末で行う。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証（統合テストを含む）を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（テストだけなら「なし」）。

## 4. 作業内容

| No  | 作業                                                                      | 担当 | 状態 | メモ                                                       |
| --- | ------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------- |
| 1   | bare の remote と 2 つの clone で 4 つの場面を通す統合テストを作る        | DEV  | done | `tests/src/register/multi-developer.integration.test.ts`   |
| 2   | テストで見つかった不具合を直す、または別の項目にする案を書く              | DEV  | done | 不具合は見つからなかった                                   |
| 3   | Windows の端末で確かめる手順の表を、自動のテストの範囲と分けて書く        | DEV  | done | 対応結果の「Windows の端末で確かめる手順」                 |
| 4   | typecheck・lint・単体テスト・lint:md と親の検証（統合テストを含む）を通す | DEV  | done | 親の runner が実行する検証は runner の evidence を正とする |
| 5   | CHANGELOG に書く事項の文案を書く                                          | DEV  | done | テストだけのため「なし」                                   |

## 5. 対応結果

### 5.1. 実施内容

`tests/src/register/multi-developer.integration.test.ts` を足した。一時ディレクトリに bare の remote と開発者 A・B の clone を作り、`sync: { enabled: true }` の設定で、各操作を clone ごとに新しい specdojo の CLI のプロセスとして起動する。名簿は 1 つの役割の `collab-a`（BA）と複数の役割の `indie`（BA・DEV・UX）、schedule は DEV・BA・UX のタスクを 1 つずつ持つ。並行の場面は、両方の clone の `post-commit` hook で待ち合わせ、A の push の後に B が push するよう順序を固定している（毎回同じ競合を再現するため）。

| 場面                     | テスト                                                                                          | 確かめること                                                                                                                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 並行の起票と状態遷移     | `retains both auto-numbered tickets and concurrent lifecycle events after rebasing`             | A・B の `register add --commit` と `register start --commit` が同時でも、B は rebase して push し、専用ブランチに個票 2 件・ID の重なりなし・両方の `add`/`start` の記帳と `--by` が残る。`branch-merge` で両方の clone に反映される |
| 後から push した側の停止 | `recovers a rejected register publication with the suggested branch-push without repeating add` | remote が push を拒むと、記帳は手元に残り、`register branch-push --project <id> --sync register` を案内し `add` を繰り返さないよう告げる。案内どおりに送り直すと、間に A が起票していても 2 件が残る                                 |
| claim の取り合い         | `refuses the later concurrent claim through exec-events and keeps the winner remotely`          | 同じ BA のタスクを A・B が同時に claim すると、B は exec-events の専用ブランチで状態が `doing` と分かって止まり、remote には A の claim だけが残る                                                                                   |
| 1 つの役割の member      | `filters single-role claim/scheduler and preserves multi-role owner matching`                   | `collab-a` は DEV のタスクを claim できず、自動選択は BA のタスクだけを選び、claim の記録は `claim_owner`・`planned_owner` とも BA。BA のタスクがなくなると選ばない。`indie` は DEV・UX のタスクを従来どおり claim できる            |
| develop への push の競合 | `stops the later develop push as non-fast-forward and succeeds after rebase`                    | A が `guarded-push` した後、B の `guarded-push` は non-fast-forward で止まり remote は変わらない。`git pull --rebase` の後に送り直せ、両方の commit が develop に残る                                                                |

### 5.2. 見つかった不具合

- なし。4 つの場面とも今の実装のまま期待どおりに動いた。

### 5.3. Windows の端末で確かめる手順

自動のテストは Linux の上で、同じ端末の 2 つの clone と bare の remote で確かめている。端末をまたぐこと、Windows、GitHub、agent に固有の点は自動のテストの範囲外であり、利用者が別の端末で次の手順を行う。

| No  | 確かめること             | 手順                                                                                                                                             | 期待する結果                                                                              | 自動のテストとの関係                                           |
| --- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | 導入                     | Windows で specdojo を clone し、`npm ci` と `npm link` を行い、Git Bash で `specdojo --help` を実行する                                         | 依存の導入と hook の導入が失敗せず、コマンドが起動する                                    | 範囲外                                                         |
| 2   | Git Bash での記帳        | Git Bash で `specdojo register add --project prj-0001 ... --by collab-a --commit` を行い、もう一方の端末でも別の項目を起票する                   | 両方の個票が GitHub の専用ブランチに残り、ID が重ならない。改行や path の区切りが崩れない | 記帳の整合は自動で確認済み、Windows は範囲外                   |
| 3   | Git Bash での `exec run` | `collab-a` で BA のタスクを 1 つ `exec run` する                                                                                                 | claim の担当が BA になり、worktree の作成・統合・削除が Windows の path で失敗しない      | 役割の振り分けは自動で確認済み、`exec run` と Windows は範囲外 |
| 4   | routine を起動しない     | Windows 側で cron・タスク スケジューラに routine を登録しないことを確かめ、試験の期間に開発用の端末だけで routine が流れることを記録から確かめる | routine が二重に流れない（routine の状態は端末ごとに持つため）                            | 範囲外                                                         |
| 5   | agent のサインイン       | Windows で使う agent の CLI にサインインし、`exec run` の executor として起動できるかを確かめる                                                  | サインインの状態で agent が起動し、認証の失敗で止まらない                                 | 範囲外                                                         |
| 6   | GitHub への push の競合  | 両方の端末から develop に `guarded-push` を並行して行う                                                                                          | 後の側が non-fast-forward で止まり、取り込んでから送り直せる                              | bare の remote で自動で確認済み、GitHub は範囲外               |

GitHub の権限・branch protection・PR の承認は、同じアカウントでは試せないため [[prj-0001:pjr-cjqm-branch-protection-setup|PJR-CJQM]] で扱う。

### 5.4. CHANGELOG に書く事項

- なし（テストを足しただけで、利用者から見える振る舞いは変えていない）。

### 5.5. Windows の端末の作業ツリーの並び（オーケストレーターの追記、2026-12-05）

5.3 の手順は、利用者と決めた次の並びで行う。

- 本体の作業ツリー（`specdojo`）で `project/prj-0002/develop` を checkout し、prj-0002（specdojo-lp）の作業を主に行う。`git switch project/prj-0002/develop`・`git pull`・`npm ci`・`npm run build` を流す。前提は prj-0002:PJR-7QR8（prj-0002 の設定で `current_project` を prj-0002 にし、prj-0001 を外部の project とする）。
- prj-0001 は、要るときに worktree（`git worktree add ../specdojo-prj-0001 project/prj-0001/develop`）で置く。その worktree の `.specdojo/specdojo.local.config.json` に `{"version":1,"external_projects":{"prj-0002":{"path":"../specdojo"}}}` を置き、prj-0002 の置き場を差し替える。前提は PJR-QX7H（手元の設定を worktree ごとに持つ）と v0.13.0（PJR-79FE）。
- `specdojo-lp`・`specdojo-assets` の clone は、本体と同じ深さに並べる。
- `git config user.name` を `collab-a` と分かる名前にし、記帳は `--by collab-a` で行う。

## 6. 関連ドキュメント

- [[prj-0001:pm-members|メンバー名簿]]: 試験に使う協力者 `collab-a` の役割の根拠。
- [[prj-0001:pm-orchestrator-playbook|オーケストレーターの運用メモ]]: routine と push の運用の前提。
- [[prj-0001:pjr-cjqm-branch-protection-setup|PJR-CJQM]]: この項目で扱わない GitHub の権限と branch protection。
