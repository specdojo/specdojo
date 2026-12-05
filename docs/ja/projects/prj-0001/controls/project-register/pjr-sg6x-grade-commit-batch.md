---
specdojo:
  id: prj-0001:pjr-sg6x-grade-commit-batch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T23:11:27Z"
  due_on: "2026-12-17"
---

# PJR-SG6X grade run を worktree で流せるようにし、結果を 1 回で取り込む

## 1. 概要

grade run に exec run と同じ --worktree・--in-place と exec-defaults の設定を足し、worktree のときは結果を worktree のブランチに commit して run の最後に統合先へ 1 回で取り込む。流している間、本体の作業ツリーを clean に保つ。prj-0001 は設定で worktree を既定にする

## 2. 入力

- 利用者の判断（2026-12-06）: grade の commit を文書ごとではなくまとめられるようにする（案 B）。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-06）: 2026-12-05 夜の BPS の grade は、文書 1 本ごとに grade run を流す 29 段の exec queue で、29 個の commit（chore(grade): record g-bps-…）になった。src/grade/run.ts は、--commit のとき文書ごとに commitGradePaths（src/grade/commit.ts）を呼ぶ（新しく grade した文書と、再開で完了した文書の 2 か所）。文書ごとに commit するのは、途中で止まっても済んだ分を残すためと、commit のときだけ登録簿の lifecycle のロックを取って並行の run と取り合わないため
- grade run の --path は選択の共通の指定（src/grade/command-shared.ts の addGradeSelectionOptions）で既に繰り返しを受け付けるため、1 回の run で複数の文書を grade できる。ヘルプの grade run の --path の説明が単数に見える点は確かめて直す

## 3. 完了条件

- `grade run` に `--worktree` と `--in-place` を足し、`exec run --register` の `--worktree`・`--in-place`・`exec-defaults.yaml` の `run.register_execution` と同じ形にそろえる（利用者の判断、2026-12-06）。どちらも付けないときは `exec-defaults.yaml` の新しい設定（例: `run.grade_execution`。名前は `run.register_execution` にそろえて決め、理由を書く）に従い、設定が無ければ今の動きと変わらないよう `in-place` にする。worktree のときは、対象の project の統合先のブランチから worktree を作って grade し、結果・criteria・pipeline の記録を worktree のブランチに commit し、run の最後に統合先のブランチへ 1 回で取り込む。worktree の準備・統合・ロックは exec run の仕組みを使い回し、使い回した部品と使い回さなかった部品を理由とともに個票の対応結果に書く。
- `--in-place` のとき（と設定が無いとき）は、今の動き（本体の作業ツリーで grade し、`--commit` なら文書ごとに commit）のままにする。prj-0001 では新しい設定を `worktree` にする案を、`exec-defaults.yaml` が保護された設定のため個票の対応結果と報告の `handoff` に全文で書く（反映はオーケストレーター）。
- worktree で流すときの `--commit` の扱いを決めて理由を書く（例: `--commit` が無ければ、結果を本体の作業ツリーへ写して commit しない。または worktree では commit を必須にする）。結果が取り込まれずに消えることが無いようにする。
- worktree で流している間、本体の作業ツリーに grade の結果や記録を書かない（clean のまま）。統合先で同じ文書の結果が先に変わっていてぶつかったときは、取り込まずに止まり、残した worktree と片付け方を示す。
- 途中で止まった場合（agent の失敗・連続の失敗の上限・中断の合図など）は、済んだ文書の分を取り込んでから止まる。取り込めなかったときは、同じ `--run-id` で再開して取り込めるようにする。取り込みの commit のメッセージに、run id と grade した文書の数（多ければ一覧の要約）を入れる。
- `grade run` を呼ぶ routine・job・exec queue の定義（`rtn-grade-recheck` など）と、`grade run --auto` などの他の入口を洗い出し、prj-0001 で設定を `worktree` にしたときにそのままでよいか、`--in-place` が要るかを表にして個票の対応結果に書く。`.specdojo/` や routine の定義を変える必要があれば、保護された設定は案を書く。
- `grade run --help` の `--path` の説明が繰り返しを受け付けることを示すようにする（選択の共通の指定と同じ説明にそろえる）。
- 統合テスト（実際の Git）で、`--worktree`（と設定が `worktree` のとき）に worktree で流れること、複数の文書の結果が 1 回の取り込みになり本体の作業ツリーが流している間 clean のままであること、途中で止まると済んだ分が取り込まれること、同じ run id で再開できること、統合先と結果がぶつかると止まること、`--in-place` と設定が無いときの動きが変わらないことを確かめる。agent は既存のテストの差し替えの形を使う。
- コマンドリファレンスの `grade run` と、grade の運用の説明（レビューガイドなど）に、`--worktree`・`--in-place` と新しい設定、夜の列で複数の文書を 1 回の run で流す例を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分（設定が無いときの動きは変わらないため、主に「追加」）と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
