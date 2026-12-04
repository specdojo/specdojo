---
specdojo:
  id: prj-0001:pjr-xqhg-resume-ticket-run-record-conflict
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
  registered_at: "2026-12-04T12:09:51Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-41MS
    - PJR-C67R
    - PJR-X0TD
---

# PJR-XQHG waiting の項目の再開で、runner が書いた個票と実行の記録が統合先とぶつかって止まる

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 2026-12-04 の観測 1（41MS・C67R）: waiting の間に同じファイルを変える別の項目が develop に統合されると、再開の前の同期が「uncommitted executor changes conflict with project/prj-0001/develop」で止まった。worktree に、executor の変更と、develop の wait の commit と同じ中身の実行の記録（pipeline-state.json・result.md・evidence.json）が未 commit のまま残っていた
- 2026-12-04 の観測 2（X0TD）: executor から再開して親の検証が通った後、統合の段が「Concurrent register ticket edits conflict」で止まった。再開のとき runner が worktree の個票に `block_reason` を書き、その後の develop の取り込みが「Your local changes … would be overwritten by merge」で失敗した。exec のブランチと develop の間で、同じ run の pipeline-state.json も食い違っていた（git merge-tree で CONFLICT）
- オーケストレーターの回避: 個票の記録を登録簿へ移し、develop と同じ中身の実行の記録を戻してから再開した（tmp/orchestrator/prep-resume.sh）。観測 2 はそれでも止まり、--force-restart で作り直した
- 似た不具合の PJR-CTV4・PJR-R0XA は直っている。今回は、再開の前の同期と統合の段で起きる別の経路
- 利用者の判断（2026-12-04）: 起票する。担当 DEV、期限 2026-12-17

## 3. 完了条件

- 観測 1 と観測 2 を、統合テストで再現する（sync を有効にした project、waiting の間に同じファイルを変える別の項目の統合、executor からの再開と統合だけの再開）。
- 再開の前の同期で、worktree に残る実行の記録のうち統合先と同じ中身のものは、runner が自分で取り除いてから同期する。executor の変更（成果物）は失わない。
- 再開のときに runner が worktree の個票を書かないようにするか、書いた個票を統合先の取り込みの前に戻すようにして、統合の段の「Concurrent register ticket edits conflict」で止まらないようにする。同じ run の pipeline-state.json などの runner の状態のファイルは、統合先の版と食い違っても runner が解いてから統合する。
- 解けない衝突（executor の成果物どうしの衝突）は、今までどおり理由と直し方を示して止まる。
- 回避の手順（記録を登録簿へ移す、同じ中身の記録を戻す）が要らなくなったことを、統合テストで確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
