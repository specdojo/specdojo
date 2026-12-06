---
specdojo:
  id: prj-0001:xep-pjr-hxz9-20261206t085946z-d7a3eab8
  type: exec-plan
  rulebook: none
  task_id: PJR-HXZ9
  name: "実行記録の run ID の規則を register・schedule・job でそろえる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-HXZ9 実行記録の run ID の規則を register・schedule・job でそろえる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-HXZ9「実行記録の run ID の規則を register・schedule・job でそろえる」に対応する。

run ID を `<項目の ID>-<UTC>-<識別子>` にそろえ（register は PJR-XXXX-、job は `<Job の定義の ID>-<予定の時刻>-<ハッシュ>`）、Job の記録を runs/job/`<job-id>`/`<UTC>-<ハッシュ>`/ に移してパスの長さの上限に収め、名前の規則をガイドに書く

## 2. 対象項目

- `id`: PJR-HXZ9
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-hxz9-run-id-naming-rule.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-HXZ9/20261206T085946Z-d7a3eab8/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-06 の push で、夜の Job の run（runs/job/JBR-…/JBR-…/）の step のログのパスが 174〜177 文字になり、160 文字の上限で止まった。記録は commit から外して作業ツリーに残した（cb2b589ca5）
- 利用者と決めたこと（2026-12-06）: run ID は項目の ID を書いたとおりの表記で頭に付ける。Job は JBR- ではなく定義の ID（job-…）にする。予定の時刻と冪等キーのハッシュ 12 桁を使い、新しい乱数は足さない。register も PJR-XXXX- の大文字にそろえる
- 利用者と決めたこと（2026-12-06）: 文書の id とファイル名は小文字の kebab-case のまま。実行記録の名前は識別子の表記に合わせ、小文字へは変えない（大文字と小文字だけの改名は macOS・Windows で壊れやすく、約 22,000 ファイルに及ぶため）

## 3. 進め方

1. 個票（存在する場合）を読み、目的・完了条件・制約を把握する。登録簿の一覧は大きいため読まない。
2. 個票に完了条件がある場合はそれを作業の基準にする。無い場合はタイトルと説明から完了条件の仮説を立て、記録する。pipeline では個票の対応結果と executor の報告の `handoff` に書き、result を直接書ける実行形式では result に明記する。
3. 関連する成果物・設計書・実装を確認し、対象ファイルを特定して変更する。
4. 個票が存在する場合は、個票の作業内容・対応結果セクションを実施内容で更新する。作業内容の表は、各行の状態とメモを実績に合わせる。終えた行は状態を `done` にし、`_TODO_` を残さない。executor が実行できない行（grade の起動など）は状態を `open` のまま残し、その理由をメモに書く。理由のない `done` 以外の行や `_TODO_` の残る行があると、post-review と `register close` は完了にしない。
5. 個票の完了条件が result への記載を求める場合、pipeline の executor は個票の対応結果と報告の `handoff` の両方に書く。reporter と runner が result の申し送りへ反映する。executor は result を直接編集しない。
6. 判断に迷う箇所は _TODO_ / _ASSUMPTION_ で残し、根拠と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

## 4. 完了手順

1. 「進め方」に従って対応を完了する。
2. 共通規約に従って、必要な整形・静的検査を実行する。
3. result に実施内容・変更ファイル・申し送りを記入する。pipeline では executor は実施内容・変更ファイル・検証結果を報告し、申し送りを `handoff` に記載する。reporter と runner が result を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。
4. 登録簿（`pjr-index.md`）の行と個票のステータス項目は変更しない。状態遷移（review / close など）は runner と人間が行う。

## 5. 異常終了の条件

- 前提不足・対象ファイル不明・静的検査未解消の場合は異常終了する（終了コード 1）。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は登録簿の状態を変更せず、終了コードと標準エラー出力で runner に結果を返す。

## 再開の指示（2026-12-06T09:18:36.847Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の変更は worktree に残っている。作り直さず、次の扱いで完了として報告する。
- 全件の test:unit・test:integration・typecheck は親 runner の検証で流すので、executor では流さなくてよい。
- commit から外した JBR-nightly-integration-tests-21cc17f82b57 の記録は元の作業ツリーにだけあるため、統合の後にオーケストレーターが元の作業ツリーで移行の道具（--dry-run の後に本番）を流して新しい配置へ移し、commit する。その手順を個票の対応結果の「据え置き・申し送り」に書き、この完了条件はオーケストレーターが統合後に確かめるものとして扱う。

## 再開の指示（2026-12-06T09:25:59.304Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 作業内容の表の No.7（記録の移行と commit）と No.10（npm test）は、担当を specdojo-orchestrator に書き替え、状態は open のままでよい。これらは executor の担当ではない。
- executor の担当の作業はすべて済んでいるので、ファイルは変えずに completion_status を complete として報告する。オーケストレーターの担当が残っていることを理由に incomplete と報告しない。

## 再開の指示（2026-12-06T09:35:27.290Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の test-integration が 2 件失敗した（tests/src/exec/register-resume.integration.test.ts の「resumes recorded preparation after an older run was integrated ...」と「resumes legacy preparation after an older run was integrated ...」）。どちらも出力が 'Resuming preparation of run PJR-CD3…' で、期待は 'Resuming preparation of run pjr-cd34-…'。
- 昔の記録（小文字の run_id を持つ run）を再開するときは、ディレクトリから組み立てた ID ではなく、記録（pipeline-state・evidence・plan）にある run_id をそのまま使う。新しい run だけ PJR-XXXX- の大文字にする。昔の run の再開の出力と状態の run_id が記録と一致することを確かめる。新しい run のテストは新しい形を期待するように直してよいが、昔の run のテストの期待は変えない。
- 直した後、tests/src/exec/register-resume.integration.test.ts と関係する再開・watch・dashboard のテストを手元で流して通すこと。全件は親の検証が流す。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
