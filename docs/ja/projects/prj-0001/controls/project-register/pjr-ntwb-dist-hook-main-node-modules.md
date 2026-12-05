---
specdojo:
  id: prj-0001:pjr-ntwb-dist-hook-main-node-modules
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T10:40:47Z"
  due_on: "2026-11-30"
  completed_at: "2026-11-29T11:59:58Z"
  conclusion: 配る pre-commit の入口が、作業ツリーに node_modules が無ければ主の作業ツリーの道具を使うようにした
  derived_from:
    - PJR-M1SQ
  depends_on:
    - PJR-M1SQ
---

# PJR-NTWB 配る pre-commit の入口で、作業ツリーに node_modules が無ければ主の作業ツリーの道具を使う

## 1. 概要

登録簿の専用 worktree は node_modules を持たないため、利用者は npm ci を流さないと記帳の commit の hook が止まる。配るフックが主の作業ツリーの node_modules から道具を探すようにし、npm ci を要らなくする

## 2. 入力

- 利用者の報告（2026-11-29、indie 経由）: sync の worktree で npm ci を実行する必要があった。自動化したい
- indie の選択（2026-11-29）: 案 B（symlink を作らず、フックが主の作業ツリーの `node_modules` から道具を探す）。担当 DEV・期限 2026-11-30 は indie の指定

## 3. 完了条件

- 利用者のリポジトリに配る pre-commit の入口（`templates/lefthook/tools/specdojo-pre-commit.mjs`）で、markdownlint など `node_modules` の道具を探すとき、今の作業ツリーに無ければ主の作業ツリーの `node_modules` を使う。主の作業ツリーは `git rev-parse --git-common-dir` で求めた共通の `.git` の親とする。どちらにも無ければ、今の specdojo のコマンドと同じく飛ばしたことを 1 行で出力して飛ばす。
- 道具だけを主の作業ツリーから使い、作業する場所と検査するファイルは今の作業ツリー（専用 worktree など）のままにする。symlink は作らず、作業ツリーにファイルを置かない。
- 入口は依存なしで動く plain JS のまま保つ（TypeScript 実装ルールの hook の入口の決まり）。PJR-M1SQ の変更と同じファイルのため、M1SQ の後に入る変更として衝突しない形にする。
- 単体テストまたは統合テストで、`node_modules` の無い linked worktree で主の作業ツリーの道具が使われること、今の作業ツリーにあればそれを使うこと、どちらにも無ければ飛ばすことを確かめる。
- 配るフックの説明がある文書（登録簿運用ガイドなど）に、専用 worktree では `npm ci` が要らないことを書き足す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                               | 担当 | 状態 | メモ                                                         |
| --- | ------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------ |
| 1   | 入口に `toolRoot()` を足し、道具の探索先を主の作業ツリーへ広げる   | DEV  | done | `specdojo-pre-commit.mjs`。plain JS のまま                   |
| 2   | 統合テストを足す                                                   | DEV  | done | 主の道具を使う・今の作業ツリー優先・どちらにも無ければ飛ばす |
| 3   | 登録簿運用ガイドに専用 worktree では `npm ci` が要らないことを書く | DEV  | done | `register-operation-guide.md` の branch-merge の段落の後     |

## 5. 対応結果

- `templates/lefthook/tools/specdojo-pre-commit.mjs` に `toolRoot()` を追加した。今の作業ツリーに `node_modules` があればそれを使い、無ければ `git rev-parse --git-common-dir` の親（主の作業ツリー）の `node_modules` を使う。どちらにも無ければ従来どおり `unavailable` を 1 行出力して飛ばす。cwd・検査対象は今の作業ツリーのまま、symlink は作らない。markdownlint・prettier・specdojo CLI・`ignore` モジュールの探索に適用した。
- `tests/templates/lefthook/tools/specdojo-pre-commit.integration.test.ts` に 3 件追加（主の道具を使う、今の作業ツリー優先、どちらにも無ければ飛ばす）。
- `docs/ja/specdojo/guides/register-operation-guide.md` に専用 worktree で `npm ci` が不要な旨を追記した。
- 保護された設定は変更していない。

### 5.1. CHANGELOG に書く事項

- 区分: Changed
- 文案: 配る pre-commit の入口が、作業ツリーに `node_modules` が無いとき主の作業ツリーの `node_modules` から道具を探す。専用 worktree で `npm ci` は不要。

## 6. 関連ドキュメント

- `PJR-M1SQ`（同じファイルを変更した先行項目）
