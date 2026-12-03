---
specdojo:
  id: prj-0001:pjr-sx7g-fold-exec-run-commits
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T13:57:43Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T16:12:36Z"
  conclusion: 統合の直前に exec ブランチの途中の commit を 1 件に畳み、成功した 1 回の実行で develop に入る commit を約 10 件から 2〜3 件（first-parent では 1 件）にした。register の項目と schedule のタスクの worktree 実行が対象。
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

| No  | 作業                                                                   | 担当 | 状態 | メモ                                                                                               |
| --- | ---------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | 1 回の実行で develop に入る commit を調べ、畳む位置と件数を決める      | DEV  | done | 対応結果の「決めた件数と理由」に記載                                                               |
| 2   | 統合の直前に exec branch の commit を 1 件へ畳む処理を入れる           | DEV  | done | `foldExecBranchCommits`。register と schedule のタスクの worktree 実行に適用                       |
| 3   | merge が失敗したときに exec branch を畳む前へ戻す                      | DEV  | done | 再開・`exec release`・`exec status` が畳む前と同じ履歴を読む                                       |
| 4   | 統合テストで commit の数・止まった実行の再開を確かめる                 | DEV  | done | sync の有無の両方、register の `--resume`、schedule の `exec resume --task`                        |
| 5   | exec worktree ガイドとコマンドリファレンスの記帳の commit の説明を直す | DEV  | done | `merge` の節と `exec run --register` の節                                                          |
| 6   | 専用ブランチの遷移の commit（start・応答の公開・review）をさらに減らす | DEV  | open | 今回は見送り。専用ブランチに残り develop へは取り込みの 1 件で入る。案は対応結果の「残課題」に記載 |

## 5. 対応結果

### 5.1. 実施内容

- 統合の直前（`mergeWorktreeIntoCurrent` の `foldMessage`）に、exec branch の途中の commit（`start` / `prepare execution` の checkpoint、成果物、統合段の state、`review`、wait の後の取り込みの merge）を 1 件の commit へ畳む処理を入れた。木は exec branch の先端のまま、親は統合先との merge-base にする。畳んだ commit の本文には、畳んだ commit の subject を `Folded-Exec-Commits:` の行で残す。
- 適用先は `exec run --register` の worktree 実行と、schedule のタスクの worktree 実行（`--auto`・`--track`・`--task`、夜間の実行）。手動の `exec worktree merge` と Job の統合は変えていない。
- merge が失敗したとき（衝突・hook の拒否）は、exec branch を畳む前の先端へ戻す。

### 5.2. 決めた件数と理由

- 登録簿の専用ブランチを使わない project: 成功した 1 回の実行で develop に入る commit は 2 件（畳んだ 1 件と、`Transition`・`Executor`・`Refs` を持つ merge commit）。merge commit を残すのは、統合の再開が「exec branch の先端が first-parent の外で HEAD に含まれる」ことで統合済みを見分けており（`isExecBranchMergedIntoCurrent`・`integratedCommitRange`）、squash にすると統合済みの判定と post-review・post-integration の差分範囲の読み方を作り直す必要があるため。
- 専用ブランチを使う project: develop で作る commit は 3 件（畳んだ 1 件、merge commit、専用ブランチの取り込みの merge commit）。start・応答の公開・review の遷移は専用ブランチにだけ commit され、統合の後の取り込み 1 件でまとめて develop に入る。完了条件の 2 つ目の方法のうち 1 つ目（専用ブランチだけに残し、統合のときにまとめて入れる）を採った。
- 途中の状態は今までどおり exec branch と worktree・ロック・`pipeline-state.json` と、専用ブランチの個票・イベントに残る。畳むのは統合の直前だけなので、途中の commit を読む処理は統合の前の段にしかなく、読み方を変える必要はなかった。

### 5.3. 動きの確認

- 止まった実行の再開: 失敗した段では畳まないため、`--resume`・`--resume-from executor`・`exec resume --task` は畳む前と同じ exec branch を使う。統合の段で merge が失敗した場合も、exec branch を畳む前の先端へ戻す。統合済みで撤去だけが残った再開は、畳んだ commit が merge commit の 2 番目の親になるため、`isExecBranchMergedIntoCurrent` で今までどおり見分けられる。
- `exec release`・`exec status`・watch・夜間の実行: どれも統合の前の worktree・ロック・イベント・`pipeline-state.json` か、統合の後の merge commit を読む。exec branch の途中の commit の subject を読む処理は、再開の前に wait の後の同期 merge を探す `findForeignWaitRecords` だけで、統合の前の段なので畳む影響を受けないことを確かめた（`register history` はイベントの正本と `--no-merges` の差分を読み、状態の遷移はイベントから再構成する）。
- 失敗して `waiting` になったとき: 止まった理由は今までどおり個票の `block_reason` とイベント（専用ブランチを使う project では専用ブランチ）、`integrate.log` に残る。wait の commit は畳む対象ではない。
- 統合テスト: `tests/src/exec/worktree-ops.integration.test.ts` に、畳んで 2 件になることと、衝突したときに exec branch が戻ることを足した。`tests/src/exec/register-pipeline-e2e.integration.test.ts` で、専用ブランチを使わない実行の commit が 2 件、使う実行の develop 側の commit が 3 件（`--resume` で再開した実行は止まったときの wait を足した 4 件）であることを確かめる。`tests/src/exec/pipeline-e2e.integration.test.ts` で、schedule のタスクの `exec resume --task` の後に増える commit が畳んだ 1 件・merge commit・記帳の commit の 3 件であることを確かめる。`exec release` の既存の統合テスト（`tests/src/exec/release-reset-worktree.integration.test.ts`）は変更なしで通る。
- schedule のタスクの claim・complete・block のイベントは、register の遷移と同じく今までどおりの記帳の経路（専用ブランチを使う project では exec-events のブランチ、使わない project では run の終わりの記帳の commit）に残す。

### 5.4. CHANGELOG に書く事項

- 区分 Changed: 「`exec run --register` と schedule のタスクの worktree 実行は、統合の直前に exec branch の途中の commit（start・prepare の checkpoint、成果物、review、統合段の state）を 1 件に畳む。成功した 1 回の実行で統合先に入る commit は、畳んだ 1 件と merge commit の 2 件になる（PJR-SX7G）。」
- 利用者から見て動きが変わる点: 「`git log` に `exec(register <ID>): start`・`exec(register <ID>): review`・`exec(<task-id>): prepare execution` が出なくなる。畳んだ commit の本文の `Folded-Exec-Commits:` の行に、畳んだ commit の subject が残る。merge commit の 2 番目の親は、畳んだ 1 件になる。畳む前の exec branch の先端は、worktree を撤去するまで exec branch の reflog に残る。」

### 5.5. 残課題

- 専用ブランチの遷移の commit（`docs(register <ID>): start`、`exec(register): publish response ...`、`docs(register <ID>): review`）は 1 回の実行で 3 件残り、取り込みの merge commit の 2 番目の親から `git log` に出る。応答の公開を review の遷移と同じ commit にまとめると 2 件にできる。案は、`register review --commit` に応答の 3 方向 merge を同じ専用 worktree の操作の中で行う隠しオプションを足し、`publishRegisterTicket` を review の遷移の直前へ移すこと。ただし、公開の前に worktree の個票を戻す今の順序（exec の commit に個票を入れない検査）を変える必要があり、応答を失わない順序の設計が要るため、別の項目で扱うのがよい。
- 保護された設定の変更は要らなかった。

## 6. 関連ドキュメント

- [[specdojo:exec-worktree-guide|exec worktree ガイド]]
- [[specdojo:command-reference|コマンドリファレンス]]
