---
specdojo:
  id: prj-0001:pjr-xe6w-guides-audit-exec
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  registered_at: "2026-11-29T03:02:36Z"
  completed_at: "2026-11-29T21:23:39Z"
  conclusion: 実行と計画のガイドの古い記述を洗い出し、直す todo に分けた
---

# PJR-XE6W ガイドの古い記述を洗い出す（実行と計画）

## 1. 概要

実行と計画 のガイドを今の CLI・リファレンス・運用ガイドと照らし、直す点を個票の対応結果に表で書く（調査だけで、ガイドは変えない）

## 2. 入力

- indie の指摘（2026-11-29）: specdojo の各種ガイドの一部の記述が古くなっている。直す点を洗い出して todo にまとめてほしい
- 対象のガイド（docs/ja/specdojo/guides/ の下）: exec-operation-guide・exec-config-guide・exec-worktree-guide・plan-result-lifecycle-guide・schedule-design-guide・schedule-operation-guide・track-design-guide・timeline-design-guide・job-sequence-guide・routine-operation-guide・review-guide
- 「実践の型」の言い方は PJR-SV58 で決めるため、この調査では拾わない。specdojo-overview-guide は PJR-R6XC で見直したため対象外
- 担当・期限は未定

## 3. 完了条件

- 対象のガイド（入力に挙げたもの）を 1 本ずつ読み、今の仕組みと違う記述を洗い出す。今の仕組みは、`npx specdojo <command> --help` の出力、コマンドリファレンス、設定リファレンス、ほかの運用ガイドの今の版で確かめ、必要ならコードを読む。
- 洗い出した点を、個票の対応結果にガイドごとの表で書く。列は、No・章・古い記述の要約・今の仕組み・根拠（確かめたコマンドの出力、または文書の名前と章）・直し方の案・直す量（小・中・大）とする。
- 確かめられなかった点は「未確認」と書き、推測で古いと判定しない。直す点がなかったガイドも、確かめたことを書く。
- ガイドどうしの食い違いと重複、存在しない id を指す wikilink も拾い、同じ表に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は拾わない（用語は別の decision で決める）。
- 直す点を、修正の todo に分ける案（まとまりごとの対象のガイドと、直す量の見込み）として個票の対応結果に書く。
- ガイドとほかの文書は変えない。変えるのはこの個票だけとする。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                 | 担当         | 状態 | メモ                                                                                      |
| --- | ---------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------- |
| 1   | 対象のガイドを今の仕組みと照らし、直す点を表に書く   | BA           | done | 11 本を読み、対応結果にガイドごとの表で書いた                                             |
| 2   | 修正の todo に分ける案を書く                         | BA           | done | 対応結果の「修正の todo に分ける案」に 6 件で書いた                                       |
| 3   | `lint:md`・`validate:history-links` と親の検証を通す | BA           | done | `validate:history-links` は executor が通した。`lint:md` ほかは親 runner の検証で確かめる |
| 4   | 結果から修正の todo を起票し、indie に見せる         | orchestrator | open | 起票と提示は orchestrator の作業のため executor は行わない                                |

## 5. 対応結果

### 5.1. 確かめ方

- 対象の 11 本を 1 本ずつ通読した。ガイドとほかの文書は変えていない。
- CLI は `npx specdojo` が解決する CLI（0.10.0）の `--help` で確かめた。`--help` の一覧に出ない隠しコマンド（`exec trial`・`exec slots`・`exec scheduler`・`schedule build`・`agent`・`register build`・`dashboard build`・`grade apply`・`grade state` など）は、コマンドごとに `--help` を引いて存在を確かめた。
- ガイドのコードブロックとインラインコードにあるコマンド・オプションを、作業用のスクリプト（`tmp/xe6w/` に置き、commit しない）で `--help` と突き合わせた。存在しないオプションは見つからなかった。
- wikilink の id、Markdown リンクの先、リンク直後の「章タイトル」を、作業用のスクリプトで文書索引相当の id と見出しに突き合わせた。存在しない id・リンク先・章は見つからなかった（下表の誤参照は、リンクではない文中の参照）。
- 既定値・許可リスト・配置名などは `src/` のコードと、prj-0001 の `routines/`・`jobs/`・`.devcontainer/` の実物で確かめた。
- ロックの待ち方、計測の項目、統合の競合の解き方など、段落ごとの細かい振る舞いは、表に挙げた点を除いてコードと照らしていない。これらは「未確認」とし、古いとは判定していない。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は拾っていない（`[[specdojo:ryu-guide|実践の進め方ガイド]]` という表示名も対象外とした）。

### 5.2. exec運用ガイド（exec-operation-guide）

| No  | 章                                          | 古い記述の要約                                                                                                                                            | 今の仕組み                                                                                               | 根拠                                                       | 直し方の案                                                                            | 直す量 |
| --- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------ |
| 1   | 文脈を渡して段階的に作成する手順            | 「本ガイドの「2. 実行の列の組み方」と同様に」と書くが、本ガイドにその章はない。章番号での参照でもある                                                     | 実行の列の組み方は prj-0001 の運用メモ（`pm-orchestrator-playbook.md` の「実行の列の組み方」）にだけある | `grep` の結果。本ガイドの 2 章は「中断・訂正・再実行」     | `exec queue` の説明（コマンドリファレンスの「実行の予約（exec queue）」）へ差し替える | 小     |
| 2   | 実行eventの保存粒度                         | 「2026-09-01時点の対象projectでは606ファイル、227,784 byte」の計測値                                                                                      | 計測した時点の値で、今の件数ではない                                                                     | 文中の日付                                                 | 判断の根拠として要るなら「導入時の計測」と明記する。要らなければ削る                  | 小     |
| 3   | register 統合後の review と自動 close、ほか | exec-config-guide と同じ説明（`run.register_execution` の既定、`register_post_review`、review executor の既定）を両方に書く                               | 正本はどちらか一方でよい                                                                                 | exec-config-guide の「exec-defaults」との突き合わせ        | 設定値の意味は exec-config-guide、手順は本ガイドに分け、片方は参照にする              | 中     |
| 4   | executor / reporter pipelineの実行と復旧    | reporter へ渡す内容と検証の判定（`not_run`・`not_applicable` の扱い）を 1 段落で長く書き、exec-config-guide の「evidence とログの引き渡し方針」とほぼ同じ | 判定規則の正本は exec-config-guide（と共通規約の検査表）                                                 | 両ガイドの突き合わせ                                       | 本ガイドは要点と参照だけにする                                                        | 中     |
| 5   | executor / reporter pipelineの実行と復旧    | `related: true` のときの全件テストの時機（夜間・リリース前）                                                                                              | exec-config-guide の `pipeline.parent_validations` の節にも同じ説明がある                                | 両ガイドの突き合わせ                                       | どちらかへ寄せる                                                                      | 小     |
| 6   | 完了済みタスクを todo に戻す・再実行        | reopen → claim → run → complete の手順                                                                                                                    | plan-result-lifecycle-guide の「再実行」に同じ手順がある                                                 | 両ガイドの突き合わせ                                       | どちらかを正本にし、他方は参照にする                                                  | 小     |
| 7   | execの関心事                                | 「plan生成: schedule または catalog から作業指示を作る」                                                                                                  | plan は register の個票と Job からも作る（`exec plan --register`、`exec run --job`）                     | `exec plan --help`・`exec run --help`、本ガイドの 1.2・4.5 | 出どころに register と job を足す                                                     | 小     |

### 5.3. exec設定ガイド（exec-config-guide）

| No  | 章                                                                  | 古い記述の要約                                                                     | 今の仕組み                                                                                                                                       | 根拠                                                                             | 直し方の案                                                                                  | 直す量 |
| --- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------ |
| 1   | exec-defaults                                                       | 親検証の許可 ID は「9 つ」（`validate-schema` ほか）                               | 14 個。`lint-fm-changed`・`lint-md-changed`・`test-docs`・`lint-mermaid`・`lint-d2` が加わっている                                               | `src/exec/parent-validation.ts` の `ParentValidationId`                          | 一覧を 14 個に直す。同じ節の後段の説明とそろえる                                            | 小     |
| 2   | evidence とログの引き渡し方針                                       | 指定できる親検証の列挙が 11 個で、上の「9 つ」とも食い違う                         | 14 個（`lint-fm-changed`・`lint-md-changed`・`test-docs` が抜けている）                                                                          | 同上                                                                             | 一覧を 1 か所にまとめ、もう一方は参照にする                                                 | 小     |
| 3   | phase の実行要件                                                    | `approach` に書ける値の列挙に `draft`・`finalize`・`bootstrap-finalize` などがない | strategy の phase は `draft`・`catalog-planning`・`strategy-planning`・`finalize`・`bootstrap-finalize` も受け付ける（`*-authoring` は使えない） | `src/exec/strategy.ts` の `isApproach`、`src/exec/core.ts` の `KNOWN_APPROACHES` | 列挙を今の値に合わせるか、正本（ryu-guide や schema）への参照に置き換える                   | 小     |
| 4   | 実行フロー                                                          | 図の「pm-members capabilities フィルタ」                                           | agent の定義は `.specdojo/agent-members.yaml`。`pm-members.yaml` は人だけ                                                                        | 本ガイドの「設定ファイルの分担」、`agent-members.yaml`                           | 図の語を `agent-members` に直す                                                             | 小     |
| 5   | exec-defaults（provider ごとの設定）                                | 「`<provider>` は `pm-members[].provider` に対応します」                           | `agent-members.yaml` の member の `provider`                                                                                                     | 同上                                                                             | `agent-members` に直す                                                                      | 小     |
| 6   | 親 runner が実行する設定と Git 状態の変更ガード                     | 保護対象の箇条書きで `.specdojo/**` を 2 回書く。`node_modules/` の保護がない      | 固定定義は `node_modules/` も保護対象に含む（`.specdojo/` は 1 項目）                                                                            | `src/exec/agent-protected-config.ts` の `PROTECTED_DIRECTORY_PREFIXES`           | 重複を 1 つにまとめ、`node_modules/` を足す。正本はコードであると書き、列挙を減らしてもよい | 小     |
| 7   | evidence とログの引き渡し方針（`not_run`・`not_applicable` の判定） | 判定規則を 1 項目に非常に長く書く                                                  | 内容は exec-operation-guide の同じ段落と重なり、共通規約の検査表とも重なる                                                                       | exec-operation-guide 表 No 4                                                     | 規則の正本を 1 か所（共通規約か本ガイド）に決め、他は参照にする                             | 中     |

### 5.4. exec worktree運用ガイド（exec-worktree-guide）

| No  | 章     | 古い記述の要約                                                                  | 今の仕組み                                                                                                           | 根拠                 | 直し方の案                        | 直す量 |
| --- | ------ | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------------------------- | ------ |
| 1   | commit | commit から除くパスの表（`tmp/`・`plan.md`・`exec/events/`・`generated/` など） | exec-config-guide の「共通の構造的対策」の「commit 対象の除外」と同じ内容を別の書き方で持つ（`tmp/` は本ガイドだけ） | 両ガイドの突き合わせ | 除外の一覧の正本を 1 か所に決める | 小     |

- 分割コマンド（`prepare`・`status`・`agent`・`commit`・`merge`・`remove`・`prune`）とオプションは `exec worktree <sub> --help` と一致した。`npm run worktree:sync`・`npm run docs:generate` は `package.json` に存在する。ほかに古い記述は見つからなかった。

### 5.5. plan/resultライフサイクルガイド（plan-result-lifecycle-guide）

| No  | 章                 | 古い記述の要約                                                                   | 今の仕組み                                                                                                                                                                      | 根拠                                                                                             | 直し方の案                                                    | 直す量 |
| --- | ------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- | ------ |
| 1   | 配置               | run ディレクトリの例に `reporter.log` がある                                     | reporter のログは失敗した形式試行ごとの `reporter-attempt-<n>.stdout.log`・`reporter-attempt-<n>.stderr.log`。`reporter.log` は作らない                                         | `src/exec/evidence.ts` の `runLogPath`。exec-config-guide・exec-operation-guide の表とも食い違う | 例を今のファイル名に直す（親検証・統合のログ名も足すとよい）  | 小     |
| 2   | resultテンプレート | result テンプレートの表が edit・review・finalize・bootstrap-finalize の 4 行だけ | `condense`（`xer-condense-template.md`）、`cross-deliverable-dedup`（`xer-cross-deliverable-dedup-template.md`）、human の `draft`（`xer-human-draft-template.md`）もある       | `src/exec/results.ts` の `loadResultTemplate`、`docs/ja/specdojo/exec-templates/`                | 表に 3 行足す                                                 | 小     |
| 3   | planテンプレート   | `### condense の記録` が章番号なしの見出しになっている                           | Markdown 記述ルールでは `##` 以下に連番が要る                                                                                                                                   | `.github/instructions/markdown.instructions.md` の「見出し階層と番号付け」                       | `### 3.3. condense の記録` などに番号を付け、後続の番号を直す | 小     |
| 4   | 既存記録の移行     | `dashboard build`・`register build` と書く                                       | どちらも `--help` が「Internal compatibility entry for build --only dashboard / register」と表示する互換の入口。今の入口は `specdojo build --only dashboard`・`--only register` | `dashboard build --help`・`register build --help`・`build --help`                                | `build --only` の形に直す                                     | 小     |
| 5   | 再実行             | reopen → claim → run → complete の手順                                           | exec-operation-guide の 2.3・2.4 と重複                                                                                                                                         | exec-operation-guide 表 No 6                                                                     | 片方を参照にする                                              | 小     |

### 5.6. Schedule設計ガイド（schedule-design-guide）

| No  | 章                           | 古い記述の要約                                                                     | 今の仕組み                                                                                                                                        | 根拠                                                                                                             | 直し方の案                                                                                       | 直す量 |
| --- | ---------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------ |
| 1   | Scheduleファイル・生成フロー | strategy の生成入力を「DCT・Timeline・`approach_rules`・Kata grade」と書く         | Timeline（`tml-index.yaml`）は非推奨。範囲の解決は既存 strategy の scope、epic の `domains`、旧 timeline の順                                     | `[[specdojo:timeline-design-guide]]` の「互換運用」                                                              | 入力を「epic（旧 Timeline）」と書き直す                                                          | 小     |
| 2   | Scheduleファイル             | 「成果物カタログを定義する track は Timeline の `catalog_status: primary` で示し」 | `catalog_status` は register の epic の状態から導く（epic が `done` なら `primary`）。`tml-index.yaml` の値と食い違えば epic 側を使い、警告を出す | `src/register/catalog-status.ts`                                                                                 | epic の状態から決まることに書き直す                                                              | 小     |
| 3   | Anti-patterns                | 「`sch-strategy` に agent 個体を書く」をアンチパターンとする                       | 同じガイドの 2.2・3.2 と exec-config-guide は、phase の `agent` と `owner_rules[].phase_overrides[].agent` で個体を指名する仕組みを説明している   | 本ガイドの「トラックへ展開する情報」「executor / reporter pipeline」、exec-config-guide の「設定ファイルの分担」 | 「agent の定義（provider・起動コマンド）を strategy に書く」のように、指名と定義を分けて書き直す | 小     |

- 生成フロー・CPM の生成物（`generated/cpm.md`・`critical-path.md`・`ready.json` など）は prj-0001 の `execution/generated/` に実在した。`TaskIntent` の 8 種は `src/schedule/approach.ts` と一致した。`schedule build`・`schedule strategy generate` のオプションは `--help` と一致した。

### 5.7. Schedule実行運用ガイド（schedule-operation-guide）

| No  | 章             | 古い記述の要約                                                  | 今の仕組み                                                                                         | 根拠                                                                                              | 直し方の案                | 直す量 |
| --- | -------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------- | ------ |
| 1   | 実行記録の記帳 | 記帳の commit に入るものとして `plan-conventions/` 配下を挙げる | 共通規約の版の置き場は `<execution_path>/conventions/`（plan-result-lifecycle-guide の説明と同じ） | `src/shared/run-records.ts` の `planConventionsDirectory`（`join(executionPath, "conventions")`） | `conventions/` 配下に直す | 小     |

- 自動実行・手動実行のコマンドとオプション（`--track`・`--loop`・`--strategy`・`exec scheduler --dry-run` など）は `--help` と一致した。ほかに古い記述は見つからなかった。

### 5.8. トラック設計ガイド（track-design-guide）

| No  | 章               | 古い記述の要約                                                                                                   | 今の仕組み                                                 | 根拠                                                    | 直し方の案                  | 直す量 |
| --- | ---------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------- | --------------------------- | ------ |
| 1   | ドメインの切り方 | 「Timeline で当該ドメインを `catalog_status: primary` にしたトラックは、成果物カタログを定義・管理するトラック」 | `catalog_status` は epic の状態から導く。Timeline は非推奨 | `src/register/catalog-status.ts`、timeline-design-guide | epic を軸にした言い方へ直す | 小     |

- 標準トラックの表と実行順序の章は考え方の説明で、CLI や設定との食い違いは見つからなかった。リンク先（成果物リファレンス・Schedule設計ガイド）は存在する。

### 5.9. Timeline から epic への移行ガイド（timeline-design-guide）

| No  | 章             | 古い記述の要約                                         | 今の仕組み                                                                          | 根拠                                              | 直し方の案                | 直す量 |
| --- | -------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------------- | ------ |
| 1   | 冒頭・移行手順 | 手順とコマンド例に `register build`・`dashboard build` | どちらも互換の入口。今の入口は `specdojo build --only register`・`--only dashboard` | `register build --help`・`dashboard build --help` | `build --only` の形に直す | 小     |

- `register add` の `--start-on`・`--due`・`--track`・`--domain` と `where timeline` は存在した。文書の `status` は `deprecated` で、移行ガイドとしての内容に古い点はほかに見つからなかった。

### 5.10. 順次実行 Job の例（job-sequence-guide）

- 古い記述は見つからなかった。`exec run` の `--job`・`--input`・`--scheduled-at`、`job validate`、sample の `lock_wait_seconds: 3600`・grade 段の `timeout_seconds: 7200`・`on_failure: continue` はガイドの説明と一致した。
- ガイドの外の気づき（対象外）: `docs/ja/specdojo/samples/job-sequence.yaml` の register 段の `succeeded: [review, closed]` の `closed` は、登録簿の項目の状態にない値に見える（`src/register/` に `"closed"` の状態はない）。sample を直すかは別の項目で判断する。

### 5.11. routine運用ガイド（routine-operation-guide）

| No  | 章                                | 古い記述の要約                                                                                                       | 今の仕組み                                                                                                                                                                        | 根拠                                                                             | 直し方の案                                                                                       | 直す量 |
| --- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------ |
| 1   | 冒頭                              | 「v0.3.0 の公開物における grade は試験的な機能」「定期実行や通しの pipeline は自分で組み合わせます」                 | 版は 0.10.0。`grade run` が単段の pipeline を通しで流す                                                                                                                           | `npx specdojo --version`、`grade run --help`                                     | 版の記述を外し、今の `grade run` を前提に書き直す                                                | 小     |
| 2   | due判定と実行                     | 「`action.kind`、配列の各要素の `kind` とも `job` だけを受け付けます」                                               | `kind: specdojo` も受け付ける（本ガイドの「exec を経由しない specdojo action」でも説明している）                                                                                  | `src/routine/definition.ts` の `RoutineActionKind`（`"job" \| "specdojo"`）      | `job` と `specdojo` の 2 種と書き直す                                                            | 小     |
| 3   | 見出し                            | `### job run 出力の commit と review`・`#### waiting Run の確認・統合・破棄` に番号がない。`### 1.2.` が 2 つある    | Markdown 記述ルールでは連番が要り、重複も不可                                                                                                                                     | `.github/instructions/markdown.instructions.md` の「見出し階層と番号付け」       | 章番号を振り直す                                                                                 | 小     |
| 4   | grade の単段評価                  | 「Kata 評価は6時」と書き、同じ章の「`rtn-grade-recheck` は毎日5時」と食い違う                                        | `rtn-grade-recheck` の `trigger.cron` は `0 5 * * *`                                                                                                                              | `docs/ja/projects/prj-0001/routines/rtn-grade-recheck.yaml`                      | 5 時にそろえる                                                                                   | 小     |
| 5   | devcontainerでのcron設定          | cron の雛形の例が `0 0,1,5,6,8,16 * * *`                                                                             | 実物は `0 * * * *`（毎時。本文の「毎時0分」と一致）                                                                                                                               | `.devcontainer/specdojo-routine.cron`                                            | 例を実物に合わせる                                                                               | 小     |
| 6   | grade の単段評価                  | 評価者は「各 Job 定義の既定（`codex-expert-executor`）」、表の判定段も `codex-expert-executor` / `machine`           | `job-grade-kata.yaml` の入力 `by` は既定値なしで、未指定なら `grade run` の前に止まる。`fallback_by` で代わりの評価者を指定できる                                                 | `docs/ja/projects/prj-0001/jobs/job-grade-kata.yaml` の `inputs.by` のコメント   | 評価者は routine の入力 `by` で指名すると書き直す                                                | 中     |
| 7   | grade の単段評価                  | 「script の selection-v5」「script の `--run-id`」「`results.tsv` を command evidence へ出力」など script 前提の記述 | Job は `grade list`・`grade state --exhausted` で対象を選び、`grade run` を起動する。終了コード 2（混在）・75（rate limit）は `grade run` の値。`results.tsv` は Job に出てこない | `job-grade-kata.yaml` の `task.command`                                          | `grade run` を前提に書き直す（`tools/grade/run-per-document.sh` の手動実行の説明は残す）         | 中     |
| 8   | grade の単段評価                  | 「全件は成果物 46 件、Kata 262 件」「2026-09-28 の導入時点では Kata 232 件…」「2026-09-27 時点の成果物 46 件」       | 導入時の計測値で、今の件数ではない                                                                                                                                                | 文中の日付                                                                       | 件数の数え方（`grade list ... \| wc -l`）だけを残し、過去の件数は削る                            | 小     |
| 9   | grade の単段評価                  | 各 routine が「毎日1時」「毎日5時」「毎時」に動くと書く                                                              | prj-0001 の routine 定義はすべて `enabled: false`                                                                                                                                 | `docs/ja/projects/prj-0001/routines/rtn-*.yaml`                                  | 「有効にした場合の時刻」と書くか、無効にしてある理由を書く。意図は未確認                         | 小     |
| 10  | 順次実行（exec-cycle）            | step 1 を「`exec-resume --due`」と書く                                                                               | コマンドは `exec resume --due`                                                                                                                                                    | `exec resume --help`                                                             | 表記を直す                                                                                       | 小     |
| 11  | exec を経由しない specdojo action | 例の `args: [dashboard, build]`                                                                                      | `dashboard build` は互換の入口。今の入口は `build --only dashboard`                                                                                                               | `dashboard build --help`。prj-0001 の `rtn-dashboard-refresh.yaml` も同じ `args` | 例を `[build, --only, dashboard]` に直すか、互換の入口と注記する（routine 定義の変更は別に判断） | 小     |

### 5.12. レビューガイド（review-guide）

| No  | 章                                       | 古い記述の要約                                            | 今の仕組み                                                                                                              | 根拠                                                                                         | 直し方の案                                                                                                              | 直す量 |
| --- | ---------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | review plan の構成・review result の構成 | frontmatter の例の id が `xrp-<task-id>`・`xrr-<task-id>` | id は run ID から作る（`xrp-<run-id>`・`xrr-<run-id>`。例: `xep-pjr-xe6w-20261129t033751z-8b611b01`）                   | `src/exec/plans-generation.ts` の `execDocId(projectId, "xrp", stem)`、`src/exec/results.ts` | 例の id を run ID の形に直す。必須の `targets` も例に足すとよい（plan-result-lifecycle-guide の「planとresultの役割」） | 小     |
| 2   | 成果物 grade と review result の責務境界 | 「`grade --target deliverable` を正とします」             | コマンドは `grade run --target deliverable`（選ぶだけなら `grade list`）                                                | `grade --help`・`grade run --help`                                                           | サブコマンドを書く                                                                                                      | 小     |
| 3   | grade と共有する評価属性・rubric         | `grade apply` が大きさの指標を測る、と書く                | `grade apply` は隠しコマンドとして残る。`grade run` が単段で評価する今、指標を測る入口が `grade apply` のままかは未確認 | `grade apply --help`、`grade run --help`                                                     | 未確認。直す todo でコードを読んで確かめる                                                                              | 小     |

- review plan・result の配置（`runs/schedule/<task-id>/<run-id>/`）、verdict の 6 値、rubric `grade-rubric-v3`・`pass_score: 75`・28 観点、`src/docs/viewpoint-document-kinds-check.ts` は実物と一致した。

### 5.13. ガイドどうしの食い違いと重複のまとめ

- 食い違い: 親検証の ID の数（exec-config-guide の中の 2 か所）、reporter のログ名（plan-result-lifecycle-guide と exec-config-guide・exec-operation-guide）、規約の置き場（schedule-operation-guide の `plan-conventions/` と plan-result-lifecycle-guide の `conventions/`）、Kata 評価の時刻（routine-operation-guide の中の 2 か所）、strategy での agent の指名（schedule-design-guide の中と exec-config-guide）。
- 重複: 検証の判定規則（exec-operation-guide と exec-config-guide）、`related: true` の全件テストの時機（同）、register 実行の場所と post-review の設定（同）、再実行の手順（exec-operation-guide と plan-result-lifecycle-guide）、commit から除くパス（exec-worktree-guide と exec-config-guide）。
- 存在しない id を指す wikilink は見つからなかった。リンクではない文中の誤参照が 1 件ある（exec-operation-guide 表 No 1）。

### 5.14. 修正の todo に分ける案

| No  | まとまり                                          | 対象のガイド                                                                                                     | 含める点                                                                              | 直す量の見込み |
| --- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------- |
| 1   | exec の設定値・一覧を今の実装へ合わせる           | exec-config-guide                                                                                                | 5.3 の No 1〜6                                                                        | 小             |
| 2   | 実行記録・テンプレート・コマンド名を直す          | plan-result-lifecycle-guide、schedule-operation-guide、timeline-design-guide、review-guide、exec-operation-guide | 5.5 の No 1〜4、5.7 の No 1、5.9 の No 1、5.12 の No 1〜3、5.2 の No 1・2・7          | 小             |
| 3   | Timeline の非推奨を schedule とトラックへ反映する | schedule-design-guide、track-design-guide                                                                        | 5.6 の No 1〜3、5.8 の No 1                                                           | 小             |
| 4   | routine の grade・cron の説明を作り直す           | routine-operation-guide                                                                                          | 5.11 の No 1〜11                                                                      | 中             |
| 5   | exec 系ガイドの重複を整理する                     | exec-operation-guide、exec-config-guide、exec-worktree-guide、plan-result-lifecycle-guide                        | 5.2 の No 3〜6、5.3 の No 7、5.4 の No 1、5.5 の No 5（正本を決めて片方を参照にする） | 中             |
| 6   | 確かめられなかった振る舞いの確認（任意）          | exec-operation-guide、exec-config-guide、review-guide                                                            | 5.12 の No 3 と、今回コードと照らしていない段落ごとの振る舞い                         | 中             |

- No 1〜3 は機械的な書き換えが中心のため、1 件の todo にまとめてもよい。No 5 は書き換えの量が多く、No 1・2 の後に流すと衝突しにくい。

### 5.15. 判断した点

- 隠しコマンドのうち `--help` が「Internal compatibility entry」と表示するもの（`register build`・`dashboard build`）は、動くが今の入口ではないため直す点に数えた。`exec trial`・`exec slots`・`exec scheduler`・`agent` など、互換と表示しない隠しコマンドは直す点に数えなかった。
- 章番号のない見出し・番号の重複は「古い記述」ではないが、ガイドの直す点として表に入れた（直す量が小さく、同じ todo でまとめて直せるため）。
- 計測値・件数の記述（2026-09 時点の件数など）は、判断の根拠として残す意図がありうるため「削るか注記する」の 2 案で書いた。
- 段落ごとの細かい振る舞いは全件をコードと照らしておらず、照らしていない点は古いと判定していない。

### 5.16. CHANGELOG に書く事項

- なし

## 6. 関連ドキュメント

- 対象のガイド: [[specdojo:exec-operation-guide]]、[[specdojo:exec-config-guide]]、[[specdojo:exec-worktree-guide]]、[[specdojo:plan-result-lifecycle-guide]]、[[specdojo:schedule-design-guide]]、[[specdojo:schedule-operation-guide]]、[[specdojo:track-design-guide]]、[[specdojo:timeline-design-guide]]、[[specdojo:job-sequence-guide]]、[[specdojo:routine-operation-guide]]、[[specdojo:review-guide]]
- 照合に使った文書: [[specdojo:command-reference]]、[[specdojo:register-operation-guide]]
- 用語の決定: PJR-SV58（「実践の型」の言い方）、PJR-R6XC（specdojo-overview-guide の見直し）
