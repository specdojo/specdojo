---
specdojo:
  id: prj-0001:xep-pjr-x0td-20261204t123748z-5a2c84fd
  type: exec-plan
  rulebook: none
  task_id: PJR-X0TD
  name: "Antigravity（agy）の対応を戻す"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-X0TD Antigravity（agy）の対応を戻す

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-X0TD「Antigravity（agy）の対応を戻す」に対応する。

PJR-HB6X の決定に従い、利用者自身のログインで改変していない公式 agy を SpecDojo から起動する対応を復元する。現行の scaffold・権限・run 配置に合わせ、prj-0001 の保護設定は適用案を申し送る。

## 2. 対象項目

- `id`: PJR-X0TD
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-x0td-restore-antigravity-provider.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-X0TD/20261204T123748Z-5a2c84fd/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の決定（2026-12-04、PJR-HB6X）: SpecDojo から改変していない agy を利用者自身のログインで起動する対応を戻し、prj-0001 の antigravity の agent の設定を再び有効にする
- 0.10.0 で agy の対応を外した commit は f1071c571d（PJR-N6FQ）、prj-0001 の名簿・設定・起動のスクリプトを消した commit は c811d4c742
- 外した後に、config scaffold と exec scaffold の --global は外した（PJR-1J3X）。--global は agy の user-level の設定のための指定だった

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

## 再開の指示（2026-12-04T12:53:07.509Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の test-unit で tests/src/shared/provider-scaffold.test.ts の「includes antigravity in the available-provider error」が落ちた。実際のエラーの文は「Unknown provider template: unknown-provider. Available: antigravity, claude, codex, copilot, devcontainer, host, lefthook, opencode (looked in ...)」で、期待値の正規表現 /Available: antigravity, claude, codex, copilot, opencode/ と合わない。テストは antigravity が一覧に含まれることを確かめる形に直し（一覧の全体を固定しない）、npm run test:unit を通す

## 再開の指示（2026-12-04T13:01:20.762Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回 incomplete と報告した原因の、全体の validate:history-links の失敗（4 回目の result の外部リンク）は develop で直した。統合先を取り込んだうえで残りの検査を流し、完了条件を満たしていれば完了として報告する

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
