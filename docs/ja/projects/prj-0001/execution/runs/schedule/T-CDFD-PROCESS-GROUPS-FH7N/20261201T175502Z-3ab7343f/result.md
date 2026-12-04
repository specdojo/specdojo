---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-fh7n-20261201t175502z-3ab7343f
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-FH7N
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-FH7N/20261201T175502Z-3ab7343f/plan.md
  started_at: "2026-12-01T17:55:13.169Z"
  completed_at: "2026-12-01T18:01:34.957Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cdfd-routine
---

# Edit Result

## 1. 実施内容

- 成果物 `cdfd-routine` の磨き込みを行い、`done_criteria` および `cdfd-rulebook` の必須要素を満たす状態に整えました。
- 具体的には、「Job と定期実行の定義」図の後の注記において、Markdown の記述ルールに基づき章番号での参照をタイトルでの参照に変更し、記述を 2 文にまとめました。
- その他の記述については、 owner および ARC・QE 視点での `done_criteria` を満たしているため、保守的な磨き込みの方針に従い維持しています。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`: 「Job と定期実行の定義」図の後の注記において、章番号（5.2）による参照をタイトルによる参照に修正し、文章を 2 文にまとめました。

## 3. 申し送り

- 「実行機会の判定から結果の記録まで」の図の後の注記は現在 4 文であり、 `cdfd-rulebook` が求める「1〜2 文」を超えていますが、経路ごとの番号範囲や省略事項など必須の情報を含み、重複がなかったため修正せず残しました。次回の review で要約を検討してください。
- `E-05-07` が参照する `cdfd-exec-cycle` の `E-07-02` については、本タスクの宣言された参照範囲外であるため検証を行っていません。review 時に照合が必要です。
- 実装根拠（ `src/routine/routine.ts` ）と照合し、重複起動防止の排他制御、busy 時の流し直し上限、結果の集約順などの挙動が本文の `E-05-04`・`E-05-05`・`P-05-03` と矛盾しないことを確認しました。
- 未決事項（実行機会の判定責務の所在、および次回判定状態と実行履歴の保管先）の 2 件は、決定タイミングが `cdfd-orchestrator` 作成時および全体概要のデータストア改訂時であるため、現状のまま維持しています。
- 「Job と定期実行の定義」の図の後の注記にあった「5.2 と共有する」は、Markdown の記述ルール（章は番号でなくタイトルで参照する）に反していた。「実行機会の判定から結果の記録まで」の図と共有する、という書き方に直し、`cdfd-rulebook` の「1〜2 文」に合わせて 2 文にまとめた。
- 「実行機会の判定から結果の記録まで」の図の後の注記は 4 文で、`cdfd-rulebook` の「1〜2 文」を超えている。ただし経路ごとの番号の範囲・省略事項など rulebook が求める内容を含み、削れる重複がないため変えていない。次の review で 2 文にまとめるかを判断する。
- `E-05-07` が参照する `cdfd-exec-cycle` の `E-07-02` は、宣言された参照範囲の外にあるため存在を確かめていない。review で照合する。
- 実装の根拠（`src/routine/routine.ts`）と照合した。重複起動を防ぐ排他（1 時間を超えた古いものは引き継ぐ）、busy で飛ばした回の流し直しと上限（24 回）、`missed_run: skip` の暦の条件での扱い、結果の集約順（失敗＞部分完了＞スキップ＞成功）は本文の `E-05-04`・`E-05-05`・`P-05-03` と矛盾しない。
- 未決事項の 2 件（実行機会の判定の責務を routine 系と Orchestrator のどちらに置くか、次回判定の状態と実行履歴の保管先）は変えずに残した。決定は `cdfd-orchestrator` の作成時と全体概要のデータストアの改訂時。
- 適用外の検証: `npm run validate:history-links`（変更したのは product 成果物の cdfd-routine.md だけで、plan・result・個票を変更していないため）
- 適用外の検証: `npm run validate:schema:file`（変更したファイルは Markdown のみで、`*.yaml` / `*.yml` を変更していないため）

## 4. 進め方と実践の型の適用

fully-guided
