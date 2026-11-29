---
specdojo:
  id: prj-0001:pjr-m1sq-dist-hook-skip-sync-branch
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
  registered_at: "2026-11-29T10:30:48Z"
  due_on: "2026-11-30"
  completed_at: "2026-11-29T11:03:48Z"
  conclusion: 配る pre-commit の入口が、設定の専用ブランチへの commit では register-build と catalog-validate を飛ばすようにした
  derived_from:
    - PJR-25TB
---

# PJR-M1SQ 配る pre-commit の入口で、登録簿の専用ブランチの commit では重い検査を飛ばす

## 1. 概要

PJR-25TB はこのリポジトリの lefthook.yml だけを直したため、利用者に配る specdojo-pre-commit.mjs でも専用ブランチの commit では register-build と catalog-validate を飛ばし、利用者の記帳を速くする

## 2. 入力

- オーケストレーターの確認（2026-11-29）: templates/lefthook/tools/specdojo-pre-commit.mjs には専用ブランチで飛ばす仕組みがなく、利用者の記帳では register-build・catalog-validate が毎回流れる
- indie の指示（2026-11-29）: 今回の版に入れ、すぐに流す。担当 DEV・期限 2026-11-30 はオーケストレーターの案で、indie が進めるよう指示した

## 3. 完了条件

- 利用者のリポジトリに配る pre-commit の入口（`templates/lefthook/tools/specdojo-pre-commit.mjs`）で、登録簿の専用ブランチへの commit のときは `register-build` と `catalog-validate` を飛ばす。PJR-25TB でこのリポジトリの `lefthook.yml` に入れた飛ばしと同じ考え方とする。
- 専用ブランチかどうかは、今のブランチ名が設定の専用ブランチ（`sync` の `branches`、互換の `register_sync` のブランチ、どちらも既定の名前を含む）に一致するかで判定する。設定を読めない場合や detached HEAD の場合は飛ばさず、今までどおり流す。判定の方法は executor が決め、理由を個票の対応結果に書く。
- 飛ばしたときは、飛ばしたことと理由を 1 行で出力する。
- 入口は依存なしで動く plain JS のまま保つ（TypeScript 実装ルールの hook の入口の決まり）。
- 単体テストまたは統合テストで、専用ブランチでは 2 つを飛ばすこと、develop・feature のブランチでは今までどおり流すこと、判定できない場合は流すことを確かめる。
- 配るフックの説明がある文書（登録簿運用ガイドなど）に、専用ブランチで飛ばすことを書き足す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                                          | 担当 | 状態 | メモ                                                                     |
| --- | ------------------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------ |
| 1   | 配る入口 `specdojo-pre-commit.mjs` に専用ブランチの判定と `register-build`・`catalog-validate` の飛ばしを追加 | DEV  | done | 飛ばしたときは 1 行を出力する                                            |
| 2   | 統合テストを追加し、運用ガイド（`command-reference.md`）へ追記                                                | DEV  | done | `tests/templates/lefthook/tools/specdojo-pre-commit.integration.test.ts` |

## 5. 対応結果

### 5.1. 実施内容

- `templates/lefthook/tools/specdojo-pre-commit.mjs` に、今のブランチ名を `git symbolic-ref --short -q HEAD` で取り、設定の専用ブランチと照らす判定を足した。`register-build` と `catalog-validate` だけが、一致したときに `[specdojo-hook] skipped <command>: ...` を 1 行出して終了コード 0 で終わる。
- 判定の方法: `sync.enabled` が true の project は `sync.branches.<kind>.branch`（無ければ `project/<id>/sync/<kind>`）の 2 本、そうでなく `register_sync.enabled` が true の project は `register_sync.branch`（無ければ `project/<id>/register`）を専用ブランチとする。lefthook.yml の `project/*/sync/*` の固定指定より、改名された専用ブランチにも効く。
- 設定の読み取り失敗・detached HEAD・設定なしでは飛ばさず、今までどおり流す。入口は Node 標準だけの plain JS のまま。
- `docs/ja/specdojo/references/command-reference.md` の配るフックの説明へ、専用ブランチで飛ばすことを追記した。
- 統合テストで、既定名・改名・互換の専用ブランチで飛ばすこと、develop・feature では流れること、設定なしでは流れることを確かめた（git を使うため統合テスト）。
- 保護された設定は変えていない。

### 5.2. CHANGELOG に書く事項

- 区分: Changed
- 案: 利用者に配る `specdojo-pre-commit.mjs` が、登録簿の専用ブランチへの commit では `register-build` と `catalog-validate` を飛ばすようにした（PJR-M1SQ）。

### 5.3. 残課題

- なし。親の検証（`test:integration` など）は runner が実行する。

## 6. 関連ドキュメント

- `PJR-25TB`（このリポジトリの `lefthook.yml` の飛ばし）
