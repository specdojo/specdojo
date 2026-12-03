---
specdojo:
  id: prj-0001:pjr-a2n6-guides-fix-routine
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-29T05:17:16Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:13:11Z"
  conclusion: routine-operation-guide の grade と cron の説明を作り直した
  derived_from:
    - PJR-XE6W
---

# PJR-A2N6 routine-operation-guide の grade と cron の説明を作り直す

## 1. 概要

routine-operation-guide の grade・cron の説明を今の実装に合わせて作り直す

## 2. 入力

- indie の承認（2026-11-29）: PJR-XE6W の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-XE6W の対応結果の「修正の todo に分ける案」の No 4 に挙げた点を、`routine-operation-guide` で直す。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                     | 担当 | 状態 | メモ                                                                    |
| --- | -------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------- |
| 1   | 5.11 の No 1〜11 を今の実装・設定・`--help` で確かめ直す | BA   | done | 全件を確かめた。No 9 と No 6 の一部は判定と実装の食い違いを記録した     |
| 2   | `routine-operation-guide` を直す                         | BA   | done | 見出し番号、grade、cron、`kind`、コマンド名、`dashboard build` を直した |
| 3   | 個票の対応結果を書く                                     | BA   | done | 直した点・直さなかった点・CHANGELOG に書く事項を記録した                |
| 4   | `grade` の起動と検証の確認                               | BA   | open | lint は親 runner が実行する。executor は grade を起動しない             |

## 5. 対応結果

### 5.1. 直した点

対象は [[specdojo:routine-operation-guide]] のみ。PJR-XE6W の 5.11 の No に対応させて記す。

| No  | 直した内容                                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 冒頭の「v0.3.0 の公開物における grade は試験的」を外し、`grade run` が単段 pipeline を通しで評価し、定期実行は Job を routine から起動する書き方にした             |
| 2   | 「due判定と実行」の `kind` の記述を `job` と `specdojo` の 2 種に直した                                                                                            |
| 3   | 見出しに連番を振り直した（`1.1.` job run 出力、`1.1.1.` waiting Run、`1.2.` 複数 action、`1.3.` specdojo action、`1.4.` grade）                                    |
| 4   | Kata 評価の時刻を `rtn-grade-recheck` の 5 時にそろえた（週次の `rtn-grade-kata` は月曜 2 時と併記）                                                               |
| 5   | cron の例を実物の `0 * * * *` に合わせた                                                                                                                           |
| 6   | 評価者を Job の必須入力 `by`（未指定なら `grade run` の前に止まる）と `fallback_by` で説明し、表の判定段も入力 `by` に直した                                       |
| 7   | script 前提の記述（selection-v5、script の引数・`--run-id`、`results.tsv`）を `grade run` 前提に直した。`tools/grade/run-per-document.sh` の手動実行の説明は残した |
| 8   | 導入時の件数（46・262・308・232・19 件など）を削り、数え方のコマンドだけを残した                                                                                   |
| 9   | 「有効にした場合の時刻」と明記し、prj-0001 の定義が `enabled: false` であることを書いた（意図は未確認のため理由は定義の注記の範囲に留めた）                        |
| 10  | step 1 を `exec resume --due` に直した                                                                                                                             |
| 11  | 例の `args` を `[build, --only, dashboard]` に直し、`dashboard build` は互換の入口と注記した。本文の `rtn-dashboard-refresh` の説明も合わせた                      |

### 5.2. 確かめ直した根拠

- 版: `npx specdojo --version` は 0.10.0。`grade run --help` は単段 pipeline の通し評価。
- `src/routine/definition.ts` の `RoutineActionKind` は `"job" | "specdojo"`。
- `dashboard build --help` は「Internal compatibility entry for build --only dashboard」。`exec resume --help` は `exec resume`。
- `.devcontainer/specdojo-routine.cron` は `0 * * * *`。
- `rtn-grade-recheck` は `0 5 * * *`、`rtn-grade-kata` は `0 2 * * 1`、`rtn-grade-deliverable-recheck` は `0 1 * * *`。いずれも `enabled: false`。
- `job-grade-kata` / `job-grade-deliverable` の入力 `by` は必須で既定値なし。`grade list`・`grade state --exhausted` で対象を選び `grade run` を起動する。

### 5.3. 直さなかった点・判定と実装の食い違い

- No 9 の意図は未確認。無効の理由は routine 定義の注記（2026-11-28 に利用上限が近いため停止、再開は indie の指示、`rtn-grade-recheck` は評価者を決めるまで停止）にあり、ガイドには「prj-0001 では無効」と事実だけを書いた。
- No 6 の追加の食い違い: `rtn-grade-recheck`・`rtn-grade-kata`・`rtn-grade-deliverable-recheck` の `inputs` に `by` がない。Job の必須入力のため、有効にする前に `by` を足す必要がある。routine 定義の変更は対象外で、直していない。`rtn-grade-recheck` の `inputs` の注記は「評価者は Job 定義で指定した agy-expert-executor」のままで古い。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えていない（PJR-SV58）。英語版は変えていない。
- 英語 finding の翻訳（`gemma26-translator`）の段落と「表示化」行は 5.11 の対象外のため、今の実装との照合は未実施。`grade run` の `--help` に翻訳の記述は確認していない。

### 5.4. CHANGELOG に書く事項

- なし（ガイドの記述修正のみで、実装・挙動・公開 API の変更はない）。

### 5.5. 残課題

- 作業内容 No 4 は executor が grade を起動しないため `open`。
- 上記 5.3 の routine 定義の `by` 不足は別の todo で判断する。

## 6. 関連ドキュメント

- [[specdojo:routine-operation-guide]]
- [[prj-0001:pjr-xe6w-guides-audit-exec]]
