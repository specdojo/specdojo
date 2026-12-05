---
specdojo:
  id: prj-0001:pjr-xfct-guides-fix-exec-schedule
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-29T05:15:55Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:10:07Z"
  conclusion: exec 系と schedule 系のガイド 8 冊の設定値・実行記録・コマンドの記述を今の実装に合わせた
  derived_from:
    - PJR-XE6W
---

# PJR-XFCT exec 系と schedule 系のガイドの設定値・実行記録・コマンド名・Timeline の非推奨を今の実装に合わせる

## 1. 概要

exec-config・plan-result-lifecycle・schedule・timeline・track・review・exec-operation の各ガイドの古い記述を今の実装に合わせる

## 2. 入力

- indie の承認（2026-11-29）: PJR-XE6W の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-XE6W の対応結果の「修正の todo に分ける案」の No 1・No 2・No 3 に挙げた点を、`exec-config-guide`・`plan-result-lifecycle-guide`・`schedule-operation-guide`・`schedule-design-guide`・`track-design-guide`・`timeline-design-guide`・`review-guide`・`exec-operation-guide` で直す。
- 重複した説明の整理（同じ案の No 5）はこの項目では行わない。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                            | 担当 | 状態 | メモ                                                                                      |
| --- | ------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------- |
| 1   | PJR-XE6W の No 1 の点（exec-config-guide）を実装で確かめて直す                  | BA   | done | 5.3 の No 1〜6 を直した                                                                   |
| 2   | PJR-XE6W の No 2 の点（実行記録・テンプレート・コマンド名）を実装で確かめて直す | BA   | done | 5 本のガイドを直した。`grade apply` の点はコードで確かめて直した                          |
| 3   | PJR-XE6W の No 3 の点（Timeline の非推奨）を実装で確かめて直す                  | BA   | done | `catalog_status` の導き方は洗い出しと実装が食い違ったため、実装に合わせて書いた           |
| 4   | `validate:history-links` を流し、`lint:md` ほかは親の検証に渡す                 | BA   | done | `validate:history-links` は executor が通した。`lint:md` ほかは親 runner の検証で確かめる |

## 5. 対応結果

### 5.1. 確かめ方

- 根拠は `npx specdojo` の `--help`（`build`・`dashboard build`・`grade`・`grade list`・`exec queue`）、[[specdojo:command-reference|コマンドリファレンス]]、`src/` の実装で確かめ直した。
- 重複の整理（PJR-XE6W の案の No 5）と、対象外のガイド・英語版・`CHANGELOG.md` は変えていない。

### 5.2. 直した点

| ガイド                                                                    | PJR-XE6W の表の No | 直した内容                                                                                                                                      | 根拠                                                                   |
| ------------------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| [[specdojo:exec-config-guide\|exec設定ガイド]]                            | 5.3 の No 1・2     | 親検証の ID を 14 個に直し、正本のコードを書いた。evidence の節の列挙は「exec-defaults」の章への参照にした                                      | `src/exec/parent-validation.ts` の `ParentValidationId`                |
| [[specdojo:exec-config-guide\|exec設定ガイド]]                            | 5.3 の No 3        | `approach` の列挙に `draft`・`catalog-planning`・`strategy-planning`・`finalize`・`bootstrap-finalize` を足し、`*-authoring` は使えないと書いた | `src/exec/strategy.ts` の `isApproach`                                 |
| [[specdojo:exec-config-guide\|exec設定ガイド]]                            | 5.3 の No 4・5     | 図と provider の説明の `pm-members` を `agent-members` に直した                                                                                 | `.specdojo/agent-members.yaml`                                         |
| [[specdojo:exec-config-guide\|exec設定ガイド]]                            | 5.3 の No 6        | `.specdojo/**` の重複を 1 項目にまとめ、`node_modules/**` を足し、正本の定義名を書いた                                                          | `src/exec/agent-protected-config.ts` の `PROTECTED_DIRECTORY_PREFIXES` |
| [[specdojo:plan-result-lifecycle-guide\|plan/resultライフサイクルガイド]] | 5.5 の No 1        | run ディレクトリの例の `reporter.log` を `reporter-attempt-<n>.stdout.log`・`.stderr.log` に直した                                              | `src/exec/evidence.ts`                                                 |
| [[specdojo:plan-result-lifecycle-guide\|plan/resultライフサイクルガイド]] | 5.5 の No 2        | result テンプレートの表に condense・cross-deliverable-dedup・human の draft の 3 行を足した                                                     | `src/exec/results.ts` の `loadResultTemplate`                          |
| [[specdojo:plan-result-lifecycle-guide\|plan/resultライフサイクルガイド]] | 5.5 の No 3        | 「condense の記録」を `#### 3.2.1.` にした                                                                                                      | Markdown 記述ルールの「見出し階層と番号付け」                          |
| [[specdojo:plan-result-lifecycle-guide\|plan/resultライフサイクルガイド]] | 5.5 の No 4        | `dashboard build`・`register build` を `specdojo build --only dashboard`・`--only register` に直した                                            | `dashboard build --help`・`build --help`                               |
| [[specdojo:schedule-operation-guide\|Schedule実行運用ガイド]]             | 5.7 の No 1        | 記帳の commit の表の `plan-conventions/` を `conventions/` に直した                                                                             | `src/shared/run-records.ts` の `planConventionsDirectory`              |
| [[specdojo:timeline-design-guide\|Timeline から epic への移行ガイド]]     | 5.9 の No 1        | 冒頭・手順・コマンド例・互換運用の `register build`・`dashboard build` を `build --only` の形に直した                                           | 同上                                                                   |
| [[specdojo:review-guide\|レビューガイド]]                                 | 5.12 の No 1       | review plan・result の id の例を `xrp-<run-id>`・`xrr-<run-id>` に直し、`targets` を例に足した                                                  | `src/exec/plans-core.ts` の `execDocId`、`src/exec/results.ts`         |
| [[specdojo:review-guide\|レビューガイド]]                                 | 5.12 の No 2       | `grade --target deliverable` を `grade run --target deliverable`（選ぶだけなら `grade list`）に直した                                           | `grade --help`                                                         |
| [[specdojo:review-guide\|レビューガイド]]                                 | 5.12 の No 3       | 大きさの指標を測るのは grade result へ反映する段で、`grade run` も隠しコマンドの `grade apply` も同じ処理を使う、と直した                       | `src/grade/apply.ts` の `applyGradeSubmission`、`src/grade/run.ts`     |
| [[specdojo:exec-operation-guide\|exec運用ガイド]]                         | 5.2 の No 1        | 「本ガイドの「2. 実行の列の組み方」」を、コマンドリファレンスの「実行の予約（exec queue）」への wikilink に差し替えた                           | `exec queue --help`                                                    |
| [[specdojo:exec-operation-guide\|exec運用ガイド]]                         | 5.2 の No 2        | 計測値を「この判断をした時点の計測（2026-09-01）」と明記した                                                                                    | 文中の日付                                                             |
| [[specdojo:exec-operation-guide\|exec運用ガイド]]                         | 5.2 の No 7        | plan 生成の出どころに register の個票と Job を足した                                                                                            | `exec plan --help`・`exec run --help`                                  |
| [[specdojo:schedule-design-guide\|Schedule設計ガイド]]                    | 5.6 の No 1        | strategy の生成入力（本文と生成フローの図）の Timeline を「epic（旧 Timeline）」に直した                                                        | [[specdojo:timeline-design-guide]] の「互換運用」                      |
| [[specdojo:schedule-design-guide\|Schedule設計ガイド]]                    | 5.6 の No 2        | `catalog_status` を登録簿から導くことに書き直した                                                                                               | `src/register/catalog-status.ts`                                       |
| [[specdojo:schedule-design-guide\|Schedule設計ガイド]]                    | 5.6 の No 3        | アンチパターンを「agent の定義を strategy に書く」とし、phase の `agent` による指名とは分けた                                                   | 同ガイドの「executor / reporter pipeline」                             |
| [[specdojo:track-design-guide\|トラック設計ガイド]]                       | 5.8 の No 1        | カタログを定義するトラックを、epic とカタログ計画の todo を軸にした言い方へ直した                                                               | `src/register/catalog-status.ts`、`src/register/track-plan.ts`         |

### 5.3. 洗い出しと実装の食い違い

- `catalog_status` の導き方（PJR-XE6W の 5.6 の No 2、5.8 の No 1）: 洗い出しは「epic の状態から導く（epic が `done` なら `primary`）」としたが、実装は epic ではなく、`approach: catalog-planning` の todo をドメインごとに見て、track のドメインがすべて `done` なら `primary`、一部でも着手なら `draft` とする。ガイドが Timeline 前提で古いという判定は実装と合うため、直し方だけを実装に合わせて書いた。
- review plan・result の `targets`（5.12 の No 1）: 洗い出しは「必須の `targets`」としたが、生成コードは対象が 1 件以上あるときだけ書く。例には足したが「必須」とは書いていない。

### 5.4. 判断した点

- 「condense の記録」は 3.2 の内容のため、後続の番号を振り直さず `#### 3.2.1.` にした。章番号の参照の陳腐化を避けるため。
- exec-operation-guide の計測値は判断の根拠として要るため、削らずに計測の時点を明記した。
- `src/exec/trailing-records.ts` のコメントに `plan-conventions/` が残るが、対象の文書の外のため直していない。
- 再開（2026-11-29）: 親の検証 test-docs が `tests/src/exec/run-records.test.ts` の配置の木の検査で落ちた。古いのはテストの期待値（`reporter.log`）のため、オーケストレーターの判断に従い期待値を `reporter-attempt-<n>.stdout.log`・`.stderr.log` に直した。同じ検査が [[specdojo:docs-structure-guide]] の木も照合するため、そちらに残っていた `reporter.log` も同じ名前に直した。

### 5.5. CHANGELOG に書く事項

- なし（ガイドの記述を今の実装に合わせただけで、利用者に見える振る舞いは変わらない）

## 6. 関連ドキュメント

- 洗い出しの項目: [[prj-0001:pjr-xe6w-guides-audit-exec|PJR-XE6W]]
- 直したガイド: [[specdojo:exec-config-guide]]、[[specdojo:plan-result-lifecycle-guide]]、[[specdojo:schedule-operation-guide]]、[[specdojo:schedule-design-guide]]、[[specdojo:track-design-guide]]、[[specdojo:timeline-design-guide]]、[[specdojo:review-guide]]、[[specdojo:exec-operation-guide]]
