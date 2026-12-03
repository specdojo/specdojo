---
specdojo:
  id: prj-0001:xep-pjr-ghvt-20261203t150551z-533895a6
  type: exec-plan
  rulebook: none
  task_id: PJR-GHVT
  name: "プロセスグループ別の CDFD 7 文書と全体概要を、新しい型の形と色に直す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
---

# Edit Plan: PJR-GHVT プロセスグループ別の CDFD 7 文書と全体概要を、新しい型の形と色に直す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-GHVT「プロセスグループ別の CDFD 7 文書と全体概要を、新しい型の形と色に直す」に対応する。

HFR7 で CDFD の型を変えた（全体概要は囲みの形の色分け、プロセスグループ別はシーケンス図）が、プロダクトの CDFD 7 文書と全体概要は前の形のまま。受け渡しの中身を変えずに新しい型の形と色へ直し、grade してから人が確定する

## 2. 対象項目

- `id`: PJR-GHVT
- `type`: todo
- `priority`: medium
- `owner`: BA
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-ghvt-cdfd-docs-retrofit-new-kata.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-GHVT/20261203T150551Z-533895a6/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-03、CDFD の確定の前に、7 文書（cdfd-project-config・register・schedule・routine・exec-cycle・deprecation・orchestrator）の図が囲みの形の D2 のままで、HFR7 の後の型（シーケンス図）に合っていないことが分かった。全体概要（cdfd-overview）も新しい色分けになっていない
- 利用者の判断（2026-12-03）: CDFD の文書は ready にせず v0.12.0 のリリースを先に進める。直しはリリースの後に行い、書き方の rulebook 4 つ（cdfd-d2・cdfd-d2-sequence・cdfd-mermaid・cdfd-mermaid-sequence）の ready と一緒に人が確定する。担当 BA、期限 2026-12-17
- 確定のタスクは track cdfd-process-groups の finalize（T-CDFD-PROCESS-GROUPS-GE89・P67D・A6AR・S93Q・3D4Q・9ECK・8YVF）で、前の段の review は done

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
