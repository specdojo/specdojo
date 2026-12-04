---
specdojo:
  id: prj-0001:pjr-xqhg-resume-ticket-run-record-conflict
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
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

登録簿の専用ブランチを有効にした project で、waiting の項目を再開すると、runner が worktree に残した個票と実行の記録が統合先とぶつかって止まる。オーケストレーターが記録を手で移す回避をしなくても、再開の前の同期と統合が通るように runner を直す。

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
- 2 回目の実行（2026-12-05）: 1 回目の統合の後（dist も新しい版）、PJR-ZPT3 を統合の段から再開すると（`--resume`）、再開の前の同期で「Your local changes to the following files would be overwritten by merge: …/pjr-zpt3-lint-docs-site-breaking-markdown.md」と出て同期できず、統合の段が「Concurrent register ticket edits conflict」で止まった（2026-12-05 0 時台、オーケストレーターは再開の前に個票の記録を登録簿へ移し、develop と同じ中身の実行の記録を戻していた）。観測 2 と同じく、再開のとき runner が worktree の個票へ書き込み、それが develop の取り込みを妨げていると見られる。この経路（executor からではなく統合の段からの再開）を統合テストで再現し、止まらないように直す。

## 4. 作業内容

| No  | 作業                                                  | 担当 | 状態 | メモ                                                                                                   |
| --- | ----------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------ |
| 1   | 観測 1・観測 2 の統合テストでの再現                   | DEV  | done | 修正前は 6 件中 4 件が失敗することを確かめた。                                                         |
| 2   | wait の後の同期で worktree の個票を取り込みの前に戻す | DEV  | done | `syncExecBranchAfterWait` で個票も解放し、取り込みの後に書き戻す。                                     |
| 3   | 再開の前の同期で実行の記録と個票を退避の外で扱う      | DEV  | done | 実行の記録はそのまま戻し、個票は状態の欄を揃えて 3 方向で合わせる。                                    |
| 4   | 解けない衝突の理由に衝突したファイルを示す            | DEV  | done | stash を戻すときの衝突で、ファイル名を理由に含める。                                                   |
| 5   | exec 運用ガイドの再開の同期の説明を更新               | DEV  | done | 実行の記録と個票の扱いを追記した。                                                                     |
| 6   | `typecheck`・`lint:ts`・`test:unit` と親の検証を通す  | DEV  | open | `tsc -b` と変更ファイルの ESLint・Prettier・関連テストは通した。正式な検証は親 runner が実行するため。 |

## 5. 対応結果

### 5.1. 原因

- 原因 1: run の間にオーケストレーターが登録簿の専用ブランチを develop へ取り込むと、wait の後の同期（`syncExecBranchAfterWait`）が worktree の未 commit の個票で「Your local changes … would be overwritten by merge」となって止まっていた。登録簿の専用ブランチが有効な project では、個票は記帳のファイルに入らず、取り込みの前に解放されていなかった。同期が止まると、exec のブランチは wait の commit を取り込まず、worktree に wait の commit と同じ中身の実行の記録と、runner が状態の欄を書いた個票が未 commit で残る。
- 原因 2: その状態で再開すると、再開の前の同期で、exec のブランチと develop の双方が加えた `pipeline-state.json` などが commit の段で衝突し、個票は状態の欄が双方で違うため stash を戻す段で衝突した（観測 1）。stash を戻すときの理由は `exit 1` だけで、どのファイルかが分からなかった。

### 5.2. 実施内容

- `src/exec/run/register-state.ts`: wait の後の同期で、worktree の個票も取り込みの前に HEAD へ戻す。内容は保持済みの個票から書き戻す。再開の前の同期で使う個票の 3 方向の合わせ（`mergeRegisterTicketEdits`）を追加した。状態の欄は 3 つとも取り込み後の値へ揃えてから合わせるため、runner が書いた `block_reason` などは衝突しない。本文が重なる場合は、個票と直し方を示して止まる。
- `src/exec/repo-integration-sync.ts`: 取り込みの引数に `runnerOwnedPaths` と `uncommittedResolvers` を加えた。前者の未 commit の内容は stash と取り込みの外へ避けてそのまま戻し、commit の段の衝突は統合先を採る。後者は取り込み後の HEAD と resolver で合わせて戻す。失敗時は元の HEAD・stash・避けた内容をすべて元に戻す。stash を戻すときの衝突では、衝突したファイルを理由に含める。
- `src/exec/run/register-resume.ts`: 再開の前の同期（準備の段の再開を含む）に、再開する run のディレクトリと plan・result、個票の resolver を渡す。
- `docs/ja/specdojo/guides/exec-operation-guide.md`: 再開の前の同期の説明に、実行の記録と個票の扱いを追記した。
- テスト: `tests/src/exec/register-resume-register-sync.integration.test.ts`（登録簿の専用ブランチを有効にした project。executor・reporter からの再開と統合だけの再開、別の項目の統合が run の間と wait の後の両方、解けない衝突）、`tests/src/exec/run/register-ticket-merge.integration.test.ts`、`tests/src/exec/register-resume.test.ts` に追加した。どのテストも、記録を登録簿へ移す・同じ中身の記録を戻すといった回避の手順を行わずに統合まで通る。

### 5.3. 検証

- 修正前の src で新しい統合テストを流し、executor からの再開 2 件・reporter からの再開・解けない衝突の 4 件が失敗することを確かめた。修正後は 6 件すべて成功した。
- 関連する統合テスト・単体テスト（register の再開・wait の記録・task-repos・worktree-ops・register の pipeline E2E など 16 ファイル、406 件）が成功した。`tsc -b` は成功した。変更ファイルの Prettier は整形済み、ESLint はエラーなし（`resumeSingleRegisterItemWorktree` の関数の長さの warning は既存）。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証は親 runner が実行する。

### 5.4. 判断と残課題

- _ASSUMPTION_: 観測 2 の「Concurrent register ticket edits conflict」は、原因 1 で wait の後の同期が止まり、exec のブランチの個票が古いまま残ったことから生じたと判断した。統合だけの再開のテスト 2 件は修正前も成功しており、統合の段の公開での衝突そのものは再現できていない。修正後は wait の後の同期が止まらず、再開の前の同期でも個票を統合先と合わせるため、公開の 3 方向の基準が統合先と揃う。同じ停止が再び起きた場合は、そのときの個票・`pipeline-state.json`・exec のブランチの履歴を添えて別項目で扱う。

### 5.5. CHANGELOG に書く事項

- 区分: Fixed
- 行の文案: 登録簿の専用ブランチを有効にした project で、waiting の項目を再開すると、runner が worktree に残した個票と実行の記録（`pipeline-state.json`・result・evidence）が統合先とぶつかって止まる不具合を直しました。wait の後の同期は個票を取り込みの前に戻し、再開の前の同期は実行の記録をそのまま戻し、個票は状態の欄を統合先に揃えて合わせます。解けない衝突では、衝突したファイルを示して止まります（PJR-XQHG）。

## 6. 関連ドキュメント

- [[specdojo:exec-operation-guide|exec運用ガイド]]: 再開の前の同期の説明を更新した。
- [[prj-0001:pjr-x0td-restore-antigravity-provider|PJR-X0TD]]: 観測 2 の項目。
- [[prj-0001:pjr-41ms-deprecate-compat-aliases|PJR-41MS]]・[[prj-0001:pjr-c67r-merge-exec-scaffold-into-config|PJR-C67R]]: 観測 1 の項目。
