---
specdojo:
  id: prj-0001:pjr-cvp6-commands-logic-to-features
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T12:20:24Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-S3PZ
---

# PJR-CVP6 src/commands の中身の処理を機能ごとのディレクトリへ移し、テストの置き場をそろえる

## 1. 概要

src/commands を CLI の組み立てだけにし、init・build・watch・guarded-push・night-orchestrator・orchestrator-handoff などの処理を機能ごとのディレクトリへ移し、vscode のテストを tests/packages へ移す

## 2. 入力

- 2026-12-06 のコードの置き場の確認で、src/commands が TypeScript の実装ルール（CLI の組み立てに専念）と違い、中身の処理を抱えていると分かった
- specdojo-cli も履歴なしで始めるため、移す前に置き場をそろえる（2026-12-06、利用者）

## 3. 完了条件

- `src/commands/` に置かれた中身の処理（`init.ts`・`build.ts`・`build-freshness.ts`・`watch.ts`・`guarded-push.ts`・`night-orchestrator.ts`・`orchestrator-handoff.ts` など）を、機能ごとのディレクトリ（例: `src/init/`・`src/build/`・`src/watch/`・`src/orchestrator/`・`src/git/`）へ移す。`src/commands/` にはコマンドの登録（オプションの定義と、機能の関数の呼び出し）だけを残す。動きは変えない。移した先の案と理由を個票の対応結果に書く。
- 移したコードの依存の向きが TypeScript の実装ルール（`src/shared/` は依存の根、ほかの機能から `src/commands/` を import しない、機能どうしの循環を増やさない）を守ることを、`npm run lint:ts` と `npm run typecheck` で確かめる。`src/commands/` が CLI の組み立てだけであることを ESLint の規則で検査できるか確かめ、できるなら足す。
- テストを、移したコードの置き場に合わせて移す。`tests/vscode-markdown-table.test.ts` を `tests/packages/vscode-specdojo/` へ移す。
- CLI の `--help` の出力とコマンドの動きが変わらないことを、既存のテストで確かめる。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。CHANGELOG に書く事項（利用者に見える変更が無ければ「無し」）を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
