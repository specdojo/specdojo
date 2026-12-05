---
specdojo:
  id: prj-0001:xep-pjr-2qbj-20261202t224041z-a03298c0
  type: exec-plan
  rulebook: none
  task_id: PJR-2QBJ
  name: "grade と run の統合を並べて流せるようにする（統合の commit を限り、grade の記録を枠の中で commit する）"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-2QBJ grade と run の統合を並べて流せるようにする（統合の commit を限り、grade の記録を枠の中で commit する）

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-2QBJ「grade と run の統合を並べて流せるようにする（統合の commit を限り、grade の記録を枠の中で commit する）」に対応する。

grade は結果と criteria を主の作業ツリーに書くだけで commit せず、run の統合は同じ作業ツリーで merge と commit をするため、並べて流すと grade の書きかけが統合の commit に混ざる。統合の commit を exec のブランチの変更に限り、grade の記録は lifecycle の枠の中で commit できるようにする

## 2. 対象項目

- `id`: PJR-2QBJ
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-2qbj-grade-run-concurrent-integration.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-2QBJ/20261202T224041Z-a03298c0/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-02 に PJR-G434 の統合の commit（58cd4b1cfc）へ、同時に流れていた CDFD の grade が書いた criteria の 2 ファイル（cdfd-exec-cycle-358da095d1-done-criteria.yaml・cdfd-routine-513f35f4d7-done-criteria.yaml）が入った
- 進め方は案 A＋B（統合の commit を exec のブランチの変更に限る、grade に記録の commit を足して lifecycle の枠の中で行う）。v0.12.0 に入れる（2026-12-03 の利用者の判断）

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

## 再開の指示（2026-12-02T22:49:55.992Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の test-integration で、足した tests/src/grade/commit.integration.test.ts の 2 件（pre-commit と commit-msg の hook で拒まれた後に、結果と criteria と元の index が残るか）が AssertionError（expected [ …(3) ] to deeply equal [ Array(2) ]）で落ちた。失敗の出力は引き継いだ親の検証の結果にある。実装とテストの両方から原因を調べて直し、npm run test:integration の該当ファイルを通す。worktree の個票は統合先の版に戻してあり、これまでの記録は登録簿へ移した。個票は書き換えず、記録は handoff に書く。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
