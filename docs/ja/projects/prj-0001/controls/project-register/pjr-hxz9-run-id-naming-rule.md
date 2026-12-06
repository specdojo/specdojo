---
specdojo:
  id: prj-0001:pjr-hxz9-run-id-naming-rule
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
  registered_at: "2026-12-06T08:50:05Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T10:05:14Z"
  conclusion: run ID を `<項目の ID>-<UTC>-<識別子>` にそろえた（register は PJR-XXXX-、job は `<Job の定義の ID>-<予定の時刻>-<ハッシュ 12 桁>`）。Job の記録は runs/job/`<job-id>`/`<UTC>-<ハッシュ>`/ に置き、昔の小文字の pjr- と JBR- の記録は記録の run_id のまま読める。schema は新旧の ID を受け付け、ガイドに名前の規則を書いた。prj-0001 の Job の記録 124 件と 12/5 の夜の記録は統合後に元の作業ツリーで移した（1e1e649078）。移行のお知らせは、条件で移す前後を見分けられないため足さない
  derived_from:
    - PJR-ZXC8
---

# PJR-HXZ9 実行記録の run ID の規則を register・schedule・job でそろえる

## 1. 概要

run ID を `<項目の ID>-<UTC>-<識別子>` にそろえ（register は PJR-XXXX-、job は `<Job の定義の ID>-<予定の時刻>-<ハッシュ>`）、Job の記録を runs/job/`<job-id>`/`<UTC>-<ハッシュ>`/ に移してパスの長さの上限に収め、名前の規則をガイドに書く

## 2. 入力

- 2026-12-06 の push で、夜の Job の run（runs/job/JBR-…/JBR-…/）の step のログのパスが 174〜177 文字になり、160 文字の上限で止まった。記録は commit から外して作業ツリーに残した（cb2b589ca5）
- 利用者と決めたこと（2026-12-06）: run ID は項目の ID を書いたとおりの表記で頭に付ける。Job は JBR- ではなく定義の ID（job-…）にする。予定の時刻と冪等キーのハッシュ 12 桁を使い、新しい乱数は足さない。register も PJR-XXXX- の大文字にそろえる
- 利用者と決めたこと（2026-12-06）: 文書の id とファイル名は小文字の kebab-case のまま。実行記録の名前は識別子の表記に合わせ、小文字へは変えない（大文字と小文字だけの改名は macOS・Windows で壊れやすく、約 22,000 ファイルに及ぶため）

## 3. 完了条件

- run ID の規則を register・schedule・job で `<項目の ID（書いたとおりの表記）>-<UTC>-<識別子>` にそろえる。
  - register の新しい run ID を `PJR-XXXX-<UTC>-<rand>` にする（これまでは小文字の `pjr-xxxx-`）。
  - job の新しい run ID を `<Job の定義の ID>-<予定の時刻 UTC>-<冪等キーのハッシュ 12 桁>`（例: `job-nightly-integration-tests-20261205T190000Z-21cc17f82b57`）にする。予定の時刻を持たない Job は、初めて始めた時刻を状態の JSON に残して使い、同じ冪等キーで続きを流すと同じ run ID に戻る。
- 実行記録を `runs/<出どころ>/<項目の ID>/<UTC>-<識別子>/` に置き、job も `runs/job/<Job の定義の ID>/<UTC>-<ハッシュ>/` に置く。ディレクトリ名は今の `runDirectoryName` の規則（run ID から項目の ID を除く）で導き、出どころごとの例外を作らない。
- 同じ冪等キーで Job の続きを流すと同じディレクトリに戻ること、step のログを含む Job の記録のパスがリポジトリの根から 160 文字以内に収まることをテストで確かめる。
- 状態の JSON（`jobs/runs/`）・evidence・dashboard・watch・routine の記録・register の再開が新しい run ID と配置を引け、schema（`job-run`・`routine-run`・exec の plan と result の frontmatter）が新旧どちらの ID も受け付けることをテストで確かめる。
- これまでの記録（小文字の `pjr-xxxx-` の `run_id`、`JBR-` の Job の run）は、昔の記録として再開・watch・dashboard・`exec validate --records-only` で読めることをテストで確かめる。register の既存の記録は移さない。
- 既存の Job の run（`runs/job/JBR-…/JBR-…/`）を新しい配置へ移す道具（`exec shorten-run-dirs` の拡張または移行のスクリプト）を用意し、参照を書き換えて stage する。prj-0001 の記録を実際に移し、2026-12-06 に commit から外した `JBR-nightly-integration-tests-21cc17f82b57` の記録も新しい配置で commit し直す。
- ほかの project 向けに Job の記録の移行のお知らせ（`templates/notices/`）を足すかどうかと、その理由を個票の対応結果に書く。
- [[specdojo:plan-result-lifecycle-guide]] の「配置」と「run ID」の章に、次の規則を書き、register の小文字の例外の記述を消す。
  - 文書のファイル名は文書の id（小文字の kebab-case）に合わせる。
  - 実行記録のディレクトリ名・ファイル名は、それが表す識別子の表記（項目の ID は書いたとおり、時刻は ISO 8601 の基本形式 `20261206T064502Z`）に合わせる。
  - run ID は `<項目の ID>-<UTC>-<識別子>`、plan と result の文書 ID は `xep-<run ID を小文字にしたもの>`。
- `npm test` が通る。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                                          | 担当                  | 状態 | メモ                                                                                                                              |
| --- | --------------------------------------------------------------------------------------------- | --------------------- | ---- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | register の run ID を `PJR-XXXX-<UTC>-<rand>` にする                                          | DEV                   | done | `exec plan --register` と `exec run --register` の 4 か所                                                                         |
| 2   | job の run ID を `<Job の定義の ID>-<予定の時刻>-<ハッシュ>` にし、記録を定義の ID の下に置く | DEV                   | done | `src/job/job.ts`・`src/shared/run-records.ts`・`src/job/noop.ts`                                                                  |
| 3   | 昔の記録（小文字の `pjr-xxxx-`、`JBR-`）を読めるようにする                                    | DEV                   | done | `recordStem` は run の `pipeline-state.json` の `run_id` を優先、`JBR-` の参照は読むときに移し先へ読み替え                        |
| 4   | schema が新旧どちらの ID も受け付けるようにする                                               | DEV                   | done | `job-run`・`routine-run`・exec の plan と result の frontmatter                                                                   |
| 5   | `exec shorten-run-dirs` に Job の昔の run の移行を足す                                        | DEV                   | done | 状態の JSON の改名と ID の項目の書き換えを含む                                                                                    |
| 6   | prj-0001 の Job の記録を新しい配置へ移す                                                      | DEV                   | done | 294 件を移し、782 ファイルの参照を書き換えた                                                                                      |
| 7   | commit から外した `JBR-nightly-integration-tests-21cc17f82b57` の記録を移して commit する     | specdojo-orchestrator | open | この worktree に無い。統合後にオーケストレーターが元の作業ツリーで移して commit し、確かめる（対応結果の据え置き・申し送り）      |
| 8   | テストを足す・直す                                                                            | DEV                   | done | unit と integration（`job-worktree`）                                                                                             |
| 9   | ガイドの「配置」と「run ID」に名前の規則を書く                                                | DEV                   | done | register の小文字の例外の記述を消した                                                                                             |
| 10  | `npm test` を通す                                                                             | specdojo-orchestrator | open | 全件の `test:unit`・`test:integration`・`typecheck` は親 runner が流す。result の evidence で通ったことを確かめてから done にする |

## 5. 対応結果

実施内容:

- run ID を `<項目の ID（書いたとおりの表記）>-<UTC>-<識別子>` にそろえた。register は `PJR-XXXX-<UTC>-<rand>`、job は `<Job の定義の ID>-<予定の時刻（秒まで）>-<冪等キーのハッシュ 12 桁>`（例: `job-nightly-integration-tests-20261205T190000Z-21cc17f82b57`）。schedule は変えていない。
- job は、同じ冪等キーのハッシュを持つ状態の JSON（`jobs/runs/`、ローカルの no-op を含む）があればその run ID を使う。予定の時刻を持たない Job は初めて始めた時刻が `scheduled_at` に残り、続きを流すと同じ run ID とディレクトリに戻る。`JBR-` の run を続けるときも昔の run ID のままにする。
- Job の記録は `runs/job/<Job の定義の ID>/<UTC>-<ハッシュ>/`、review は `<UTC>-<ハッシュ>-review/`。ディレクトリ名は今の `runDirectoryName` の規則で導き、出どころごとの例外は作っていない（`-review` の付いた形を短い名前として認めるよう正規表現だけ広げた）。nightly の step のログは 151 文字に収まる。
- Job の定義の ID の下に複数の run が並ぶため、no-op の破棄で消す範囲を run のディレクトリに絞った（`JBR-` の run は従来どおり項目のディレクトリ全体）。
- `exec shorten-run-dirs` が Job の昔の run も移す。`JBR-…/JBR-…`・状態の JSON が指す `attempt-<n>`（または唯一の attempt）は `<UTC>-<ハッシュ>`、`JBR-…-review` は `-review`、ほかの attempt は `<UTC>-<ハッシュ>-attempt-<n>`、自分の run ID を持つ `<UTC>-<rand>` の review の run は名前のまま移す。状態の JSON を新しい run ID の名前へ改名し、記録の `id`・`task_id`・`run_id` などの ID の項目を書き換える。実行したコマンド・ログの本文・Git のブランチ名は変えない。
- prj-0001 で移行を流した（294 件を移す、782 ファイルの参照を書き換え、飛ばしたのは作業中の worktree が残る schedule の項目 1 件だけ）。`runs/job/` 配下の最長のパスは 151 文字、160 文字を超えるファイルは 0 件。`exec validate --project prj-0001 --records-only` のエラーは、実行中の本 run（PJR-HXZ9）の evidence の欠けだけだった。stage は executor では行わず、runner の commit に任せる。
- register の再開は、記録（`pipeline-state.json`）にある `run_id` をそのまま使う。小文字の `pjr-xxxx-` で記録された昔の run は小文字のまま再開し、新しい run だけ `PJR-XXXX-` になる。`tests/src/exec/register-resume.integration.test.ts` は、新しい run（recorded・legacy）が `PJR-CD34-…` を、記録の `run_id` が小文字の run（lowercase）が `pjr-cd34-…` を、再開の出力・状態・evidence で保つことを確かめる。

ほかの project 向けのお知らせ（`templates/notices/`）は足さない。

- お知らせの条件はパスの有無だけで、`runs/job/JBR-*` の有無を見分けられない。`runs/job` を条件にすると、移した後の project にも出続ける。
- 昔の Job の run は移さなくても読め、続きも流せる。160 文字の検査に当たるのは 2026-12-01 以降の長い step のログを持つ run だけで、その場合は `exec validate` の `[path-too-long]` が置き場を示し、ガイドの「既存記録の移行」の手順で直せる。
- 必要になったら、glob の条件を `notice.schema.yaml` に足してからお知らせを作る（下の残課題）。

CHANGELOG に書く事項:

- Changed: register の run ID を `PJR-XXXX-<UTC>-<rand>`（項目の ID を書いたとおりの大文字）にした。plan と result の文書 ID（`xep-<小文字>`）とディレクトリ名は変わらない。
- Changed: Job の run ID を `<Job の定義の ID>-<予定の時刻>-<冪等キーのハッシュ 12 桁>` にし、記録を `runs/job/<Job の定義の ID>/<UTC>-<ハッシュ>/` に置くようにした。Job の worktree とブランチの名前も新しい run ID から付く。
- Added: `exec shorten-run-dirs` が Job の昔の run（`runs/job/JBR-…/`）を新しい配置へ移し、状態の JSON の改名と ID の書き換えを行う。
- Compatibility: 昔の記録（小文字の `pjr-xxxx-` の `run_id`、`JBR-` の Job の run）は移さなくても再開・watch・dashboard・`exec validate --records-only` で読める。schema（`job-run`・`routine-run`・exec の plan と result の frontmatter）は新旧どちらの ID も受け付ける。

据え置き・申し送り:

- 2026-12-06 に commit から外した `JBR-nightly-integration-tests-21cc17f82b57` の記録は元の作業ツリーにだけあり、この task の worktree に無い。この完了条件（作業内容 No.7）は、統合の後にオーケストレーターが次の手順で行い、確かめる。
  1. 本 task を統合した後、元の作業ツリーで `specdojo exec shorten-run-dirs --project prj-0001 --dry-run` を流し、移すのが `runs/job/JBR-nightly-integration-tests-21cc17f82b57/` の 1 件（と対応する状態の JSON）だけであることと移し先（`runs/job/job-nightly-integration-tests/<UTC>-21cc17f82b57/`）を確かめる。
  2. `--dry-run` を外して本番を流し、`runs/job/` 配下に 160 文字を超えるパスが無いことと、`exec validate --project prj-0001 --records-only` でこの記録のエラーが無いことを確かめる。
  3. 移した記録と改名した状態の JSON を stage して commit する。
- 作業内容 No.10（`npm test`）は、親 runner の `test:unit`・`test:integration`・`typecheck` の結果を result の evidence で確かめてから done にする。
- Job の worktree の名前（`prj-0001-<run ID>`）は run ID が 18 文字長くなる（nightly で 68 文字）。160 文字の目安とは別の、clone と worktree の根に残す 99 文字の側に効くため、Windows で worktree を使う場合は配置の浅さを確かめる。
- お知らせを作る場合は、先に glob の条件を足す。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]: 「配置」と「run ID」に名前の規則を書いた。「既存記録の移行」に Job の昔の run の移し方を足した。
