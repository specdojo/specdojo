---
specdojo:
  id: prj-0001:pjr-2qbj-grade-run-concurrent-integration
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-02T21:59:13Z"
  due_on: "2026-12-10"
  block_reason: "parent validation failed: lint-ts"
---

# PJR-2QBJ grade と run の統合を並べて流せるようにする（統合の commit を限り、grade の記録を枠の中で commit する）

## 1. 概要

grade は結果と criteria を主の作業ツリーに書くだけで commit せず、run の統合は同じ作業ツリーで merge と commit をするため、並べて流すと grade の書きかけが統合の commit に混ざる。統合の commit を exec のブランチの変更に限り、grade の記録は lifecycle の枠の中で commit できるようにする

## 2. 入力

- 2026-12-02 に PJR-G434 の統合の commit（58cd4b1cfc）へ、同時に流れていた CDFD の grade が書いた criteria の 2 ファイル（cdfd-exec-cycle-358da095d1-done-criteria.yaml・cdfd-routine-513f35f4d7-done-criteria.yaml）が入った
- 進め方は案 A＋B（統合の commit を exec のブランチの変更に限る、grade に記録の commit を足して lifecycle の枠の中で行う）。v0.12.0 に入れる（2026-12-03 の利用者の判断）

## 3. 完了条件

- 統合（register の run と schedule の run の両方）で統合先の作業ツリーに作る commit に、exec のブランチから来た変更と runner が自分で書く記録だけが入るようにする。統合の前から統合先の作業ツリーにある、関係のない変更（stage 済みのものと未 stage のものの両方）は commit に入れず、そのまま作業ツリーに残す。統合の前と後で、関係のない変更の中身が変わらないことを保つ。
- `grade run` に、書いた結果と criteria を commit するオプション（名前は実装で決める）を足す。commit は登録簿の記帳と同じ lifecycle の枠を取ってから行い、run の統合と取り合わないようにする。commit に入れるのは、その grade が書いたファイルだけにする。オプションを付けない場合の動きは変えない。
- 統合テストで、主の作業ツリーに grade の書きかけ（未 commit の結果・criteria）がある状態で register の run を統合しても、統合の commit にそのファイルが入らず、作業ツリーに残ることを確かめる。grade の commit のオプションが、統合と同時に流れても枠を待って commit することを確かめる。
- exec 運用ガイドと grade のガイド（またはコマンドリファレンス）の該当の説明を、振る舞いに合わせて直す。run の最中に grade を流さないという運用の注意があれば、直した振る舞いに合わせて書き換える。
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
