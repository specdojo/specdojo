---
specdojo:
  id: prj-0001:pjr-m1sq-dist-hook-skip-sync-branch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T10:30:48Z"
  due_on: "2026-11-30"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
