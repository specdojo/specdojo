---
specdojo:
  id: prj-0001:pjr-sg6x-grade-commit-batch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T23:11:27Z"
  due_on: "2026-12-17"
---

# PJR-SG6X grade run の結果を、文書ごとではなく run の最後にまとめて 1 つの commit にできるようにする

## 1. 概要

grade run --commit は文書ごとに結果を commit するため、29 本の BPS の grade で 29 個の commit になった。run の最後にまとめて 1 つの commit にする指定を足し、途中で止まったときは済んだ分をまとめて commit してから止まる

## 2. 入力

- 利用者の判断（2026-12-06）: grade の commit を文書ごとではなくまとめられるようにする（案 B）。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-06）: 2026-12-05 夜の BPS の grade は、文書 1 本ごとに grade run を流す 29 段の exec queue で、29 個の commit（chore(grade): record g-bps-…）になった。src/grade/run.ts は、--commit のとき文書ごとに commitGradePaths（src/grade/commit.ts）を呼ぶ（新しく grade した文書と、再開で完了した文書の 2 か所）。文書ごとに commit するのは、途中で止まっても済んだ分を残すためと、commit のときだけ登録簿の lifecycle のロックを取って並行の run と取り合わないため
- grade run の --path は選択の共通の指定（src/grade/command-shared.ts の addGradeSelectionOptions）で既に繰り返しを受け付けるため、1 回の run で複数の文書を grade できる。ヘルプの grade run の --path の説明が単数に見える点は確かめて直す

## 3. 完了条件

- `grade run` に、commit の単位を選ぶ指定（例: `--commit-mode document|run`。名前は既存のオプションの付け方に合わせて決め、理由を書く）を足す。既定は今の文書ごとのまま（互換）。`run` のときは、grade した全文書の結果・criteria・pipeline の記録を、run の最後に 1 つの commit にまとめる。commit のときだけ lifecycle のロックを取る今の考え方は保つ。
- `run` のときに途中で止まった場合（agent の失敗・連続の失敗の上限・中断の合図など）は、止まる前に済んだ文書の分をまとめて commit してから止まる。commit できずに終わった場合は、同じ `--run-id` で再開したときにまとめて commit できるようにする（今の再開の仕組み `commitPaths` を使う）。
- commit のメッセージに、run id と grade した文書の数（多ければ一覧の要約）を入れる。
- `grade run --help` の `--path` の説明が繰り返しを受け付けることを示すようにする（選択の共通の指定と同じ説明にそろえる）。
- 統合テスト（実際の Git）で、`run` のときに複数の文書の grade が 1 つの commit になること、途中で止まると済んだ分が 1 つの commit になること、同じ run id で再開すると残りがまとめて commit されること、既定の `document` の動きが変わらないことを確かめる。agent は既存のテストの差し替えの形を使う。
- コマンドリファレンスの `grade run` と、grade の運用の説明（レビューガイドなど）に、まとめて commit する使い方と、夜の列で複数の文書を 1 回の run で流す例を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
