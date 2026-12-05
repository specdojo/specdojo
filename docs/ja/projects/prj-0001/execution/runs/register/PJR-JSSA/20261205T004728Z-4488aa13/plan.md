---
specdojo:
  id: prj-0001:xep-pjr-jssa-20261205t004728z-4488aa13
  type: exec-plan
  rulebook: none
  task_id: PJR-JSSA
  name: "タスク選択の決定に合わせて fifo の順・戦略の値・ID の比べ方・戦略の検証を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-JSSA タスク選択の決定に合わせて fifo の順・戦略の値・ID の比べ方・戦略の検証を直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-JSSA「タスク選択の決定に合わせて fifo の順・戦略の値・ID の比べ方・戦略の検証を直す」に対応する。

fifo を Ready になった順にし、schema の未実装の戦略の値を外し、ID の比べ方を文字コードの順にそろえ、exec run --auto の --strategy を検証する（PJR-GYAW の決定 U-02・U-03・U-06・U-07）

## 2. 対象項目

- `id`: PJR-JSSA
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-jssa-task-selection-decisions-impl.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-JSSA/20261205T004728Z-4488aa13/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の決定（2026-12-05）: U-02 は案 B。fifo を Ready になった順にする。Ready になった時刻は最後の先行タスクの complete の時刻（先行が無いタスクは track に入った時点、reopen で戻ったタスクは reopen の時刻）とし、同じ時刻なら計画の順（`phase_suffix` → track の中の並び → ID の文字コード順）で並べる
- 利用者の決定（2026-12-05）: U-03 は schema（pm-members.schema.yaml・agent-members.schema.yaml の `scheduler_strategy`）から未実装の dependency-first・manual を外す。U-06 は ID の比べ方を文字コードの順にそろえる。U-07 は戦略の誤り → 派生ビューの異常 → 候補なし → 工程の計算ができない の順で、exec run --auto でも --strategy を検証する
- PJR-GYAW の調べ: src/exec/schedule/ready.ts の orderReadyIds は fifo で ID を localeCompare で並べる（76・86・90 行目付近）。src/exec/schedule/cpm.ts は Array.prototype.sort()（文字コードの順）。src/exec/run/schedule-mode.ts は opts.strategy を検証せず、fifo 以外を critical-first として扱う（162・206〜209 行目付近）。型に `fifo_rank` があるが、どこでも 0 のまま使われていない
- PJR-T2X5 の決定: v1.0 まで破壊的な変更をしない。消す・変えるときは先に非推奨にして少なくとも 1 つの minor の版のあいだ残す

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

## 再開の指示（2026-12-05T02:06:10.300Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 利用者の判断（2026-12-05、案 C）: 先行の無いタスクは最初から Ready だったとみなし、そのあいだは計画の順（phase_suffix → track の中の並び → ID の文字コード順）で並べる。track に入った時刻を記録するための note イベント（meta.schedule_entry）は書かない。recordScheduleEntries とその呼び出し（src/exec/commands.ts・src/schedule/schedule.ts）、events.ts の schedule_entry の除外を外し、schedule build と exec refresh が実行イベントを書かない元の動きに戻す。先行のあるタスクは決定どおり最後の先行の complete の時刻（reopen は reopen の時刻）で並べる。親の検証の test-integration は、この note イベントが実行イベントの並びに増えたことで 4 件落ちていた（pipeline-e2e・pipeline-e2e-resume-merged・pipeline-e2e-resume-integrate）。fifo の単体テストと、利用者向けの文書・個票の対応結果も案 C に合わせて直す

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
