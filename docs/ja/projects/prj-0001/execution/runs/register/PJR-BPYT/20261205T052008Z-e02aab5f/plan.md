---
specdojo:
  id: prj-0001:xep-pjr-bpyt-20261205t052008z-e02aab5f
  type: exec-plan
  rulebook: none
  task_id: PJR-BPYT
  name: "本体の hook や設定が prj-0001 を決め打ちし、prj-0001 を外部の project にした checkout で動かない"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-BPYT 本体の hook や設定が prj-0001 を決め打ちし、prj-0001 を外部の project にした checkout で動かない

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-BPYT「本体の hook や設定が prj-0001 を決め打ちし、prj-0001 を外部の project にした checkout で動かない」に対応する。

lefthook.yml・index-config.yaml・routine の cron・tools/grade が --project prj-0001 などを決め打ちしており、prj-0002 を主にし prj-0001 を `external\_projects` にした checkout（prj-0002 の PJR-7QR8）で hook などが止まる

## 2. 対象項目

- `id`: PJR-BPYT
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-bpyt-hardcoded-prj-0001-in-hooks.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-BPYT/20261205T052008Z-e02aab5f/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 由来: prj-0002 の PJR-7QR8（prj-0002 の develop の設定を、`current_project` を prj-0002 にし prj-0001 を `external_projects` として宣言する形に直す、期限 12/17）の洗い出しから切り出した（2026-12-05、indie の判断）。本体のファイルを prj-0002 の develop だけで変えると取り込みのたびに衝突するため、prj-0001 で直す。
- prj-0001 の develop で prj-0001 を決め打ちしている箇所: lefthook.yml の 9 行目（git --project prj-0001 --warn-unlocked）・14〜15 行目（register branch-guard --project prj-0001 と prj-0001 の登録簿の glob）・106 行目（pre-push の check-run-record-layout-push と check-register-push の --project prj-0001）、.specdojo/index-config.yaml の 26 行目（prj-0001 の pm-review-viewpoints.yaml）、.devcontainer/specdojo-routine.cron の 14 行目（routine run --project prj-0001）、tools/grade/run-per-document.sh の既定の project。
- とくに pre-push の hook は、prj-0002 の作業ツリーで projects.prj-0001 を外すと prj-0001 を解決できず、guarded-push が止まるおそれがある。.github/workflows/onboarding.yml の --project prj-0001 は新しいリポジトリでの検証のため、影響があるかは prj-0001 で確かめる。
- 直し方（`current_project` を使う、project の一覧から決める、主の project の記録だけを検査する、など）は prj-0001 で決める。prj-0002 の 7QR8 は、これと prj-0001 の PJR-QX7H（worktree ごとの手元の設定）が prj-0002 の develop に入ってから設定を反映する。
- 起票の経路: prj-0002 の作業ツリーの CLI（0.12.0）は、prj-0001 の同期ブランチの agent-members.yaml の antigravity の member を拒んで起票できなかったため、prj-0001 の作業ツリーの CLI で起票した。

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

## 再開の指示（2026-12-05T05:41:35.773Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の test-integration で、足した tests/tools/local-project-hooks.integration.test.ts の 3 件（preserves checks in the original single-project checkout・checks local projects with prj-0001 current・checks local projects with prj-0002 current）が落ちた。pre-commit の guard の hook が「Register remote origin is not configured; add a named remote before enabling sync.」で exit 1 になっている。テストの一時的なリポジトリで sync を有効にするなら、bare の remote を作って origin として足し、必要なブランチを push してから hook を流す（tests/src/register/*.integration.test.ts の既存の準備に合わせる）。hook の動きそのものの誤りでなければ、実装は変えずにテストの準備だけを直す。直したら完了として報告する

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
