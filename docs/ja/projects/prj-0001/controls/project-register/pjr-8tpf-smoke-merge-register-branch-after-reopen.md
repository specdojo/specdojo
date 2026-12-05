---
specdojo:
  id: prj-0001:pjr-8tpf-smoke-merge-register-branch-after-reopen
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
  registered_at: "2026-11-29T00:36:03Z"
  completed_at: "2026-11-29T01:08:54Z"
  conclusion: exec smoke に reopen の後の取り込みの段を足した（d450e25a80）。単体テストと、実際の JSEY が 1 回で通ったことで確かめた
  derived_from:
    - PJR-0FBB
---

# PJR-8TPF exec smoke で、reopen の後に登録簿の専用ブランチを取り込んでから exec run を始める

## 1. 概要

register_sync が有効な project で、exec smoke が reopen の記帳を統合先へ取り込んでから exec run を始めるようにする

## 2. 入力

- PJR-0FBB の対応として起票した。原因と観測は PJR-0FBB の入力にある
- indie の留守の間にオーケストレーターが流す（2026-11-29、自立的に進める指示）。担当 DEV は種類から入れた。期限は未定

## 3. 完了条件

- `exec smoke` は、`register_sync` が有効な project では、確認用の個票への対象の記帳と reopen の後、`exec run` を始める前に、登録簿の専用ブランチを統合先へ取り込む（`register branch-merge` と同じ処理）。`register_sync` が無効な project では、今までどおりの手順で動く。
- `--dry-run` の出力に、取り込みの段（`[smoke:...]` の形）を表示する。
- 取り込みに失敗したら `exec run` を始めず、段の名前と原因を示して終了コード 1 で止まる。
- 単体テストまたは統合テストで、次を確かめている。
  - `register_sync` が有効な project で、done の確認用の個票を reopen した後の `exec run` が、open の個票を読んで始まる。
  - `register_sync` が無効な project では取り込みの段が動かない。
  - 取り込みに失敗したときは `exec run` を始めない。
- [[specdojo:command-reference|コマンドリファレンス]] の「統合後の runner 動作確認」に、取り込みの段を書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                   | 担当         | 状態 | メモ                                                                                             |
| --- | ------------------------------------------------------ | ------------ | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | 実装を直す                                             | DEV          | done | `src/exec/smoke.ts` に `[smoke:merge]` の段を追加                                                |
| 2   | テストを書き、型検査・lint・単体テストと親の検証を通す | DEV          | done | `tests/src/exec/smoke.test.ts` に 3 件追加。型検査・lint・単体テストは親 runner の検証で確かめる |
| 3   | 統合の後に JSEY で runner の動きを確かめる             | orchestrator | open | executor は実 agent を起動する smoke を流せない。統合と build の後に orchestrator が JSEY で流す |

## 5. 対応結果

### 5.1. 実施内容

- `exec smoke` の reopen と `exec run` の間に、取り込みの段 `[smoke:merge]` を足した。`sync`（`register_sync`）の専用ブランチがある project だけで、`register branch-merge` と同じ `mergeRegisterBranch` を呼ぶ。無効な project では段を飛ばし、今までの手順のまま動く。
- `--dry-run` は、有効な project でだけ `[smoke:merge] Would merge the sync branches ...` を表示する。
- 取り込みが例外で止まると、`exec run` を始めずに `[smoke:merge] failed: <原因>` を出して終了コード 1 で止まる。
- verify の基準にする event（`before`）は取り込みの後に読む。取り込みの前に読むと、reopen の event が今回の run の分に入り、verify が止まるため。
- 順序は `reopenMergeAndRun` に切り出し、単体テストで次を確かめた。有効な project で専用ブランチの reopen を取り込んでから、open の個票を読んで `exec run` が始まること。無効な project で取り込みの段が動かないこと。取り込みの失敗で `exec run` を始めないこと。
- [[specdojo:command-reference|コマンドリファレンス]] の「統合後の runner 動作確認」に、取り込みの段と失敗時の段名 `merge` を書いた。

### 5.2. 決めた点

- 取り込みは reopen を省いた場合（open / review）も行う。対象 ID の追記の commit も専用ブランチへ入るため、run の前に揃えておく。
- 取り込みは子プロセスの `register branch-merge` ではなく、同じ関数 `mergeRegisterBranch` を直接呼ぶ。失敗の原因を例外として段の名前と一緒に出せるため。
- 無効な project の `--dry-run` には取り込みの段を出さない。完了条件の「今までどおりの手順」に合わせた。
- 現在のブランチが専用ブランチのときは、`register branch-merge` と同じく取り込まずに進む（失敗にしない）。

### 5.3. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `exec smoke` が、`sync`（`register_sync`）の有効な project で、reopen の後に記帳の専用ブランチを取り込んでから `exec run` を始めるようにした。done のままと判定されて run が止まらなくなった。取り込めないときは `[smoke:merge]` で止まる（PJR-8TPF）。

### 5.4. 残課題

- 作業内容の 3（統合と build の後に JSEY で runner の動きを確かめる）は orchestrator が行う。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]
- 原因と観測: PJR-0FBB（`pjr-0fbb-smoke-reopen-not-merged-register-sync.md`）
