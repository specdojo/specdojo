---
specdojo:
  id: prj-0001:pjr-3bzv-guides-dedupe-canonical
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
  registered_at: "2026-11-29T05:24:22Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:15:44Z"
  conclusion: exec 系と docs 系のガイドで重複した説明の正本を決め、ほかは wikilink で参照するようにした
  derived_from:
    - PJR-XE6W
---

# PJR-3BZV exec 系と docs 系のガイドで重複した説明の正本を決めて整理する

## 1. 概要

exec 系 4 本と docs 系のガイドで重複した説明について、正本を決めてほかは参照にする

## 2. 入力

- indie の承認（2026-11-29）: PJR-XE6W の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-XE6W の対応結果の「修正の todo に分ける案」の No 5 と、PJR-X250 の対応結果の T8（S6・B4・B6・G3）・T9（G4）を直す。
- 重複ごとに正本にする文書を決め、ほかの文書は wikilink で参照する。決めた正本と理由を個票の対応結果に表で書く。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                                                      |
| --- | -------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------- |
| 1   | 根拠を `--help`・リファレンス・実装で確かめ直す                | BA   | done | 5.1 に確かめた内容を書いた。食い違いは 5.3                                                |
| 2   | 重複ごとに正本を決め、ほかの文書を wikilink の参照に置き換える | BA   | done | 対象 8 本を変えた。正本と理由は 5.2                                                       |
| 3   | T9（G4）の見張りの節の置き場所を決める                         | BA   | done | 置き場所を変えないと決めた。理由は 5.4                                                    |
| 4   | `lint:md`・`validate:history-links` と親の検証を通す           | BA   | done | `validate:history-links` は executor が通した。`lint:md` ほかは親 runner の検証で確かめる |

## 5. 対応結果

### 5.1. 確かめ直した根拠

- `run.register_execution` の既定（未設定は in-place）と `run.register_post_review` の既定（`false`）は `src/exec/agent-config.ts` と `exec run --help` の `--in-place` の説明で、post-review の review executor の既定 `claude-expert-review-executor` は `src/exec/run/register-post-review.ts` の `DEFAULT_REGISTER_POST_REVIEW_EXECUTOR` で確かめた。
- reporter に渡す `runner_context`（`mechanically_not_applicable`・`runner_managed_attempt_changes`）は `src/exec/reporter.ts` で確かめた。
- commit から除くパスは `src/exec/worktree-ops-commit.ts` の `isCommitTargetPath`（`tmp/`、`.specdojo/doc-index.json`、plan / result の記録、対象 run 以外の記録、`exec/events/`、`<execution_path>/generated/`）で確かめた。
- `npm run check:release`・`npm run test:integration` は `package.json` に存在する。
- 承認方式の正本は、`git-branching-standard` の「承認ゲートと PR 強制条件」が type 別の承認フローの正本を登録簿運用ガイドとしていることで確かめた。

### 5.2. 決めた正本と変えた箇所

| No  | 洗い出しの点            | 重複した内容                                                                          | 正本                                                                                                          | 理由                                                                                     | ほかの文書の扱い                                                                                                                                                                                                                                                 |
| --- | ----------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | XE6W 5.2 No 3           | `run.register_execution`・`run.register_post_review` の既定、review executor の既定   | [[specdojo:exec-config-guide\|exec設定ガイド]] の「register の難易度別振り分け」                              | 設定値の意味と既定は設定ガイドに置き、運用ガイドは手順を書く分担にした                   | exec運用ガイドの「ユースケース別の選び方」「register統合後のreviewと自動close」と、登録簿運用ガイドの「通常の agent 実行」から既定の説明と YAML の例を除き、参照にした                                                                                           |
| 2   | XE6W 5.2 No 4、5.3 No 7 | 検証の判定規則（`not_run`・`not_applicable`・`requires_human`）と reporter に渡す情報 | [[specdojo:exec-config-guide\|exec設定ガイド]] の「evidence とログの引き渡し方針」                            | 詳しい規則を既に持ち、変更ファイルの種類の条件は共通規約の検査表を正本と明記しているため | exec運用ガイドの「executor / reporter pipelineの実行と復旧」の長い段落を、要点（機械生成と blocked の条件）と参照にした。正本にだけない `runner_context` の 2 項目は正本へ移した                                                                                 |
| 3   | XE6W 5.2 No 5           | `related: true` のときに全件を流す時機                                                | [[specdojo:exec-operation-guide\|exec運用ガイド]] の「executor / reporter pipelineの実行と復旧」              | 全件を流す時機と失敗時の直し方は運用の手順のため                                         | exec設定ガイドの `pipeline.parent_validations` の箇条書きを除き、参照にした                                                                                                                                                                                      |
| 4   | XE6W 5.2 No 6、5.5 No 5 | reopen → claim → run → complete の手順                                                | [[specdojo:exec-operation-guide\|exec運用ガイド]] の「完了済みタスクをtodoに戻す」「完了済みタスクの再実行」  | `reopen` の条件と後続 task の扱いまで書いているため                                      | plan/resultライフサイクルガイドの「再実行」は、plan / result の記録の残り方だけを残し、手順は参照にした                                                                                                                                                          |
| 5   | XE6W 5.4 No 1           | commit から除くパスの一覧                                                             | [[specdojo:exec-worktree-guide\|exec worktree運用ガイド]] の「commit」                                        | 理由付きの表で、`tmp/` まで含むため                                                      | exec設定ガイドの「共通の構造的対策」の行を参照にした。正本の表に、実装にあって表になかった `.specdojo/doc-index.json` を足した                                                                                                                                   |
| 6   | X250 S6・B6             | `Refs:` の運用、merge の方式ごとの残り方、`git log --grep`                            | [[specdojo:docs-structure-guide\|ドキュメント構成ガイド]] の「result によるトレーサビリティ」                 | 規則・確認・移行を最も詳しく持つため（X250 の案のとおり）                                | ブランチワークフローガイドの「merge の方式ごとの `Refs:` の残り方」「追跡を trace key で行う」を 1 つの節にまとめて参照にし、merge の方式の表と squash の設定は正本の「rebase / squash merge 後の確認」へ移した。v0.3.0 移行ガイドの検索のコマンド例も参照にした |
| 7   | X250 B4・G3             | 承認方式（commit ベースと PR 強制 3 ケース）と承認節への書き戻し                      | [[specdojo:register-operation-guide\|登録簿運用ガイド]] の「承認フローと承認者」「PO 留保事項の PR 承認運用」 | `git-branching-standard` が type 別の承認フローの正本を登録簿運用ガイドとしているため    | ブランチワークフローガイドの「承認方式を使い分ける」から `register close` の例と書き戻しの説明を除き、参照にした。PR を作るブランチの例は、ブランチの手順として残した。書き戻しと自己承認の扱いは正本へ移した                                                    |

- 変えた文書: [[specdojo:exec-operation-guide]]、[[specdojo:exec-config-guide]]、[[specdojo:exec-worktree-guide]]、[[specdojo:plan-result-lifecycle-guide]]、[[specdojo:docs-structure-guide]]、[[specdojo:branch-workflow-guide]]、[[specdojo:register-operation-guide]]、[[specdojo:release-v0-3-0-migration-guide]]。英語版は変えていない。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えていない。

### 5.3. 洗い出しと今の実装の食い違い

- XE6W 5.4 No 1 は除外の表を 5 行としていたが、実装は `.specdojo/doc-index.json` も除く。洗い出しの判定（重複）は今の実装と合っていたため直し、正本の表に 1 行を足した。
- そのほかの点は、洗い出しの判定と今の `--help`・実装が合っていた。

### 5.4. 判断した点（報告の `handoff` にも記載）

- T9（G4）: 登録簿運用ガイドの見張り・手当て・診断の節（「止まった実行を見張る」から「判断が要る止まりの診断案」）は移さないと決めた。理由: 設定のキーは exec設定ガイドの「見張りの手当て」「判断が要る止まりの診断」、動きと記録は登録簿運用ガイドと既に分担しており重複がない。`guide-authoring-standard` に行数の上限がなく、移し先の exec運用ガイドも 1,000 行近い。新しいガイドを作ることは、この項目の対象の文書の外になる。長さが問題になれば、別の項目で新しいガイドへ分けるかを決める。
- 正本の節に、消す側にしかなかった事実（`runner_context` の 2 項目、merge の方式の表と squash の設定、承認節への書き戻し）を移してから消した。
- exec運用ガイドの「完了済みタスクをtodoに戻す」と「完了済みタスクの再実行」の中の重なりは、同じ文書の中のため直していない。
- 変えた箇所の文書へのリンクは wikilink で書いた。変えていない箇所の Markdown リンクはそのままにした。

### 5.5. CHANGELOG に書く事項

- 区分: 変更（文書）
- 行の文案: 「exec 系と文書・ブランチ・登録簿のガイドで重複していた説明（register の実行場所と post-review の既定、検証の判定規則、全件テストの時機、再実行の手順、commit から除くパス、`Refs:` の運用、承認方式）の正本を決め、ほかのガイドは参照に置き換えた（PJR-3BZV）。」

## 6. 関連ドキュメント

- 洗い出しの元: [[prj-0001:pjr-xe6w-guides-audit-exec]]、[[prj-0001:pjr-x250-guides-audit-docs]]
- 用語の決定: PJR-SV58
- 承認の正本の根拠: [[specdojo:git-branching-standard]]
