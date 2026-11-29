---
specdojo:
  id: prj-0001:pjr-xe6w-guides-audit-exec
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  registered_at: "2026-11-29T03:02:36Z"
---

# PJR-XE6W ガイドの古い記述を洗い出す（実行と計画）

## 1. 概要

実行と計画 のガイドを今の CLI・リファレンス・運用ガイドと照らし、直す点を個票の対応結果に表で書く（調査だけで、ガイドは変えない）

## 2. 入力

- indie の指摘（2026-11-29）: specdojo の各種ガイドの一部の記述が古くなっている。直す点を洗い出して todo にまとめてほしい
- 対象のガイド（docs/ja/specdojo/guides/ の下）: exec-operation-guide・exec-config-guide・exec-worktree-guide・plan-result-lifecycle-guide・schedule-design-guide・schedule-operation-guide・track-design-guide・timeline-design-guide・job-sequence-guide・routine-operation-guide・review-guide
- 「実践の型」の言い方は PJR-SV58 で決めるため、この調査では拾わない。specdojo-overview-guide は PJR-R6XC で見直したため対象外
- 担当・期限は未定

## 3. 完了条件

- 対象のガイド（入力に挙げたもの）を 1 本ずつ読み、今の仕組みと違う記述を洗い出す。今の仕組みは、`npx specdojo <command> --help` の出力、コマンドリファレンス、設定リファレンス、ほかの運用ガイドの今の版で確かめ、必要ならコードを読む。
- 洗い出した点を、個票の対応結果にガイドごとの表で書く。列は、No・章・古い記述の要約・今の仕組み・根拠（確かめたコマンドの出力、または文書の名前と章）・直し方の案・直す量（小・中・大）とする。
- 確かめられなかった点は「未確認」と書き、推測で古いと判定しない。直す点がなかったガイドも、確かめたことを書く。
- ガイドどうしの食い違いと重複、存在しない id を指す wikilink も拾い、同じ表に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は拾わない（用語は別の decision で決める）。
- 直す点を、修正の todo に分ける案（まとまりごとの対象のガイドと、直す量の見込み）として個票の対応結果に書く。
- ガイドとほかの文書は変えない。変えるのはこの個票だけとする。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                 | 担当         | 状態 | メモ |
| --- | ---------------------------------------------------- | ------------ | ---- | ---- |
| 1   | 対象のガイドを今の仕組みと照らし、直す点を表に書く   | BA           | open | -    |
| 2   | 修正の todo に分ける案を書く                         | BA           | open | -    |
| 3   | `lint:md`・`validate:history-links` と親の検証を通す | BA           | open | -    |
| 4   | 結果から修正の todo を起票し、indie に見せる         | orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
