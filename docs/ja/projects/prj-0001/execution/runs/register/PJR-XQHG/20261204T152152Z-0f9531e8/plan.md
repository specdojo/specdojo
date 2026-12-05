---
specdojo:
  id: prj-0001:xep-pjr-xqhg-20261204t152152z-0f9531e8
  type: exec-plan
  rulebook: none
  task_id: PJR-XQHG
  name: "waiting の項目の再開で、runner が書いた個票と実行の記録が統合先とぶつかって止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-XQHG waiting の項目の再開で、runner が書いた個票と実行の記録が統合先とぶつかって止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-XQHG「waiting の項目の再開で、runner が書いた個票と実行の記録が統合先とぶつかって止まる」に対応する。

登録簿の専用ブランチを有効にした project で、waiting の項目を再開すると、runner が worktree に残した個票と実行の記録が統合先とぶつかって止まる。オーケストレーターが記録を手で移す回避をしなくても、再開の前の同期と統合が通るように runner を直す。

## 2. 対象項目

- `id`: PJR-XQHG
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-xqhg-resume-ticket-run-record-conflict.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-XQHG/20261204T152152Z-0f9531e8/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-04 の観測 1（41MS・C67R）: waiting の間に同じファイルを変える別の項目が develop に統合されると、再開の前の同期が「uncommitted executor changes conflict with project/prj-0001/develop」で止まった。worktree に、executor の変更と、develop の wait の commit と同じ中身の実行の記録（pipeline-state.json・result.md・evidence.json）が未 commit のまま残っていた
- 2026-12-04 の観測 2（X0TD）: executor から再開して親の検証が通った後、統合の段が「Concurrent register ticket edits conflict」で止まった。再開のとき runner が worktree の個票に `block_reason` を書き、その後の develop の取り込みが「Your local changes … would be overwritten by merge」で失敗した。exec のブランチと develop の間で、同じ run の pipeline-state.json も食い違っていた（git merge-tree で CONFLICT）
- オーケストレーターの回避: 個票の記録を登録簿へ移し、develop と同じ中身の実行の記録を戻してから再開した（tmp/orchestrator/prep-resume.sh）。観測 2 はそれでも止まり、--force-restart で作り直した
- 似た不具合の PJR-CTV4・PJR-R0XA は直っている。今回は、再開の前の同期と統合の段で起きる別の経路
- 利用者の判断（2026-12-04）: 起票する。担当 DEV、期限 2026-12-17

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
