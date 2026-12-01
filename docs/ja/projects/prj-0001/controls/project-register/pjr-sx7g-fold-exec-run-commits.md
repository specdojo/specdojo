---
specdojo:
  id: prj-0001:pjr-sx7g-fold-exec-run-commits
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T13:57:43Z"
  due_on: "2026-12-10"
---

# PJR-SX7G exec run --register の途中の記帳の commit を畳む

## 1. 概要

1 回の exec run --register で、start・wait・review・結果の公開・統合などの commit が約 10 件 develop に入る。途中の状態の commit を畳み、成功した実行で 2〜3 件にする。

## 2. 入力

- 直近 2,000 件の commit のうち約 1,960 件が記帳で、exec の実行の途中の commit が多い（2026-12-01 の調べ）。v0.12.0 に入れる（2026-12-01 の利用者の判断）。
- CDFD の残りを epic の track で流す前に、schedule のタスクの実行も対象に含めて流す（2026-12-01 の利用者の判断）。

## 3. 完了条件

- `exec run --register` が実行の途中で 1 段ごとに作る記帳の commit（start・wait・review の遷移、結果の公開、develop の取り込みなど。今は 1 回の実行で約 10 件）を減らす。目安は、成功した 1 回の実行で develop の上に 2〜3 件とする。何件にするか（たとえば、統合の 1 件と登録簿の遷移の 1 件）と、その理由を個票の対応結果に書く。
- 途中の状態（start・wait など）は、次のどちらかで残す方法を executor が決め、理由を書く。1 つ目は、exec-events などの専用ブランチだけに残し、develop には統合のときにまとめて入れる方法。2 つ目は、作業ツリーとロックのファイルにだけ残し、commit は統合のときに行う方法。
- 途中で止まった実行の再開（`--resume`・`--resume-from`）、別の主体による `exec release`、`exec status`・watch での状態の読み取り、夜間の実行が、今と同じく動くことを確かめる。途中の commit に頼っているところがあれば洗い出し、代わりの読み方に直す。
- 失敗して `waiting` になったときに、利用者が状態を確かめられることを保つ（止まった理由が登録簿の個票とイベントに残ること）。
- 登録簿の専用ブランチを有効にした project と、有効にしない project の両方で確かめる。
- 統合テストで、成功した実行の commit の数、止まった実行の再開、`exec release` を確かめる。
- exec の運用のガイドとコマンドリファレンスの、記帳の commit の説明を直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。commit の数と形が変わるため、「利用者から見て動きが変わる点」の文案も書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- schedule のタスクの実行（`exec run --auto`・`--track`・`--task`、夜間の実行）も対象に入れる。1 件のタスクの成功した実行で develop の上に作る記帳の commit を、register の項目と同じ目安まで減らす。schedule の状態（claim・complete・block などのイベント）の扱いは、register の項目と揃える。
- 統合テストで、schedule のタスクの成功した実行の commit の数と、止まったタスクの再開（`exec resume --task`）も確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
