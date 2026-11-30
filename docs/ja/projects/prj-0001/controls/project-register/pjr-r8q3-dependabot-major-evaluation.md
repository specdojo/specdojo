---
specdojo:
  id: prj-0001:pjr-r8q3-dependabot-major-evaluation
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
  registered_at: "2026-11-20T14:16:17Z"
  derived_from:
    - PJR-P318
---

# PJR-R8Q3 Dependabot の major の更新を評価して上げるかを決める（TypeScript 7・vitest 5 ほか）

## 1. 概要

TypeScript 7・vitest 5・@types/node 26・markdown-it 15・actions/checkout と setup-node 7 の major の更新を、1 つずつ試して上げるかを決める

## 2. 入力

- 利用者の決定（2026-11-20、案 A）: major の更新は minor・patch と分け、担当 DEV が 1 つずつ評価する。期限は未定。今晩の列には入れない
- orchestrator の調べ（2026-11-20）: #36 に TypeScript 6.0.3→7.0.2、vitest 4.1.12→5.1.0、@types/node 25.9.8→26.6.6（ルート）。#40 は markdown-it 14.3.3→15.0.3（docs-site の配る依存）。#35 は actions/checkout と actions/setup-node の 5→7
- orchestrator の見立て（2026-11-20）: TypeScript 7 と vitest 5 は型の検査とテストの動きが変わるおそれがある。package.json・lockfile・.github/workflows は保護された設定のため、変更は案として個票に書き、反映は利用者の承認のもとで行う

## 3. 完了条件

- Dependabot の major の更新のうち、vitest 5、`@types/node` 26、markdown-it 15（docs-site）、GitHub Actions の `actions/checkout`・`actions/setup-node` 7 を、1 つずつ worktree で試し、上げてよいかを評価する。TypeScript 7 は、7.0 に安定した API がなく typescript-eslint が対応していないため評価から外し、6 系のままにする（indie の判断、2026-11-30）。
- 試すときは worktree の中だけで `package.json` と lockfile を変えて `npm ci`・`npm run check` 相当の検査を流し、壊れる箇所と直し方を調べる。worktree の `package.json`・lockfile・workflow の変更は commit しない（保護された設定のため）。
- 更新ごとに、上げてよいか・直す箇所・リスクを表にした評価の報告を個票の対応結果に書く。上げる場合の `package.json` と workflow の変更の全文の案も書く。反映は indie の承認のもとオーケストレーターが行う。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・lockfile・`lefthook.yml`・`.github/workflows/` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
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
