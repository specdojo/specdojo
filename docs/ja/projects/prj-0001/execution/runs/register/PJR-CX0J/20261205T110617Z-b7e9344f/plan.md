---
specdojo:
  id: prj-0001:xep-pjr-cx0j-20261205t110617z-b7e9344f
  type: exec-plan
  rulebook: none
  task_id: PJR-CX0J
  name: "配布の雛形の agy の member が、agy で使えない Gemini 3.8 の model を指す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-CX0J 配布の雛形の agy の member が、agy で使えない Gemini 3.8 の model を指す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-CX0J「配布の雛形の agy の member が、agy で使えない Gemini 3.8 の model を指す」に対応する。

`templates/antigravity/agent-members-snippet.yaml` の flash 系の member が `gemini-3.8-flash-*` を指し、agy 1.5.9 では `invalid model selection` で起動に失敗する。prj-0001 の名簿と同じく Gemini 4（neon・carbon・hydrogen）に替える必要がある

## 2. 対象項目

- `id`: PJR-CX0J
- `type`: issue
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-cx0j-agy-template-gemini-4.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-CX0J/20261205T110617Z-b7e9344f/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用側（coderdojo-lessons-specdojo）で 0.13.0 に上げた後、雛形どおりの `flash-executor` で `exec run --register` を流すと、agy が `error: invalid model selection (--model "gemini-3.8-flash-medium")` で終わった（2026-12-05）。
- `agy models`（1.5.9）が返すのは `gemini-4-neon-*`・`gemini-4-carbon-*`・`gemini-4-hydrogen-*`・Claude の model で、`gemini-3.8-flash-*` は無い。
- 本家の prj-0001 の `.specdojo/agent-members.yaml` は `neon-executor`・`carbon-executor`・`hydrogen-reporter` などに替わっているが、配布の雛形と init が作る名簿は旧いまま。利用側は名簿を Gemini 4 の member に替え、旧い `flash-*` を alias で残して回避した。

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

## 再開の指示（2026-12-05T11:17:12.025Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の agy の executor は、雛形・init・provider-scaffold・ガイド・README・テスト・個票を Gemini 4 と gemini-pro-orchestrator 系へ書き換えたが、sandbox でコマンドを起動できず（connecting to sandbox の失敗）、検査も result も済んでいない。worktree に残った変更を完了条件に照らして確かめ、足りないところを直し、grep での確認と指定の検査を流して result と個票の対応結果を仕上げる。

## 再開の指示（2026-12-05T11:28:24.159Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の統合テスト tests/src/commands/init-agent-roster.integration.test.ts の「generates a two-level roster whose aliases resolve to concrete members with a model」だけが落ちた。init が作る名簿の alias に agy-expert-executor と agy-expert-review-executor が増えたが、テストの期待（99 行目の alias の一覧）が古いまま。増やしたのが意図どおり（Gemini 4 の carbon を expert に当てる）なら期待を新しい名簿に合わせ、そうでなければ名簿を直す。どちらにしたかと理由を個票の対応結果に書く。この統合テストを手元で流して通ることを確かめる。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
