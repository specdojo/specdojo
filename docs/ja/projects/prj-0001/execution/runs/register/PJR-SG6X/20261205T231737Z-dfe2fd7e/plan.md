---
specdojo:
  id: prj-0001:xep-pjr-sg6x-20261205t231737z-dfe2fd7e
  type: exec-plan
  rulebook: none
  task_id: PJR-SG6X
  name: "grade run を worktree で流せるようにし、結果を 1 回で取り込む"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-SG6X grade run を worktree で流せるようにし、結果を 1 回で取り込む

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-SG6X「grade run を worktree で流せるようにし、結果を 1 回で取り込む」に対応する。

grade run に exec run と同じ --worktree・--in-place と exec-defaults の設定を足し、worktree のときは結果を worktree のブランチに commit して run の最後に統合先へ 1 回で取り込む。流している間、本体の作業ツリーを clean に保つ。prj-0001 は設定で worktree を既定にする

## 2. 対象項目

- `id`: PJR-SG6X
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-sg6x-grade-commit-batch.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-SG6X/20261205T231737Z-dfe2fd7e/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-06）: grade の commit を文書ごとではなくまとめられるようにする（案 B）。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-06）: 2026-12-05 夜の BPS の grade は、文書 1 本ごとに grade run を流す 29 段の exec queue で、29 個の commit（chore(grade): record g-bps-…）になった。src/grade/run.ts は、--commit のとき文書ごとに commitGradePaths（src/grade/commit.ts）を呼ぶ（新しく grade した文書と、再開で完了した文書の 2 か所）。文書ごとに commit するのは、途中で止まっても済んだ分を残すためと、commit のときだけ登録簿の lifecycle のロックを取って並行の run と取り合わないため
- grade run の --path は選択の共通の指定（src/grade/command-shared.ts の addGradeSelectionOptions）で既に繰り返しを受け付けるため、1 回の run で複数の文書を grade できる。ヘルプの grade run の --path の説明が単数に見える点は確かめて直す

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

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
