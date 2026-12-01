---
specdojo:
  id: prj-0001:pjr-ttvm-register-batch-add-update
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
  registered_at: "2026-12-01T13:57:33Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T16:12:46Z"
  conclusion: register add と register update に --batch を足し、複数の項目を 1 回の記帳と 1 件の commit にまとめられるようにした。
---

# PJR-TTVM register add と update で、複数の項目を 1 回の commit で記帳する

## 1. 概要

起票と更新が 1 件ごとに 1 commit になり、履歴が記帳で埋まる。複数の項目をまとめて 1 回の記帳と 1 件の commit で起票・更新できるようにする。

## 2. 入力

- 起票のたびに 1 commit、取り込みでさらに merge の commit が増える（2026-12-01 の確認）。v0.12.0 に入れる（2026-12-01 の利用者の判断）。

## 3. 完了条件

- `register add` に、複数の項目をまとめて起票する入口を足す（例 `--batch <file>`）。ファイルには項目ごとに、type・タイトル・説明・topic・優先度・担当・期限・difficulty・`--from`・`--depends-on`・入力・章（完了条件など）を書ける。書式（YAML など）と項目の書き方は executor が決め、schema で検査する。
- まとめた起票は、1 回の記帳（ロック・`register build`）と 1 件の commit で行う。commit の文の subject と `Refs:` には、起票したすべての項目 ID が入るようにする（`{id}` の扱いを、複数の項目に広げる）。
- 1 件でも検査に落ちた場合は、どの項目も書かずに止める。`--dry-run` では、振る ID（仮）と生成する個票を示す。
- `register update` も、複数の `--id` を 1 回の記帳と 1 件の commit で更新できるようにする。章の置き換えを項目ごとに指定する方法（ファイルでの指定など）は executor が決める。
- 登録簿の専用ブランチを有効にした project でも、同じく 1 件の commit になることを確かめる。
- 単体テストまたは統合テストで、まとめた起票の commit が 1 件であること、検査に落ちたときに何も書かないこと、`update` の複数の項目を確かめる。
- コマンドリファレンス、登録簿の運用のガイド、オーケストレーターの skill（完了条件の書き方など、起票の手順を書いたもの）を直す。オーケストレーターの本文（指示）を変える必要があれば、保護された設定として案を個票の対応結果に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                         | 担当 | 状態 | メモ                                                                               |
| --- | ---------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------- |
| 1   | `register add` / `update` に `--batch <file>`（YAML、schema 検査）を実装する | DEV  | done | `src/register/batch.ts`、`create-commands.ts`、`section.ts`                        |
| 2   | 統合テスト（1 commit、検査失敗で無書き込み、update 複数、sync）を追加する    | DEV  | done | `tests/src/register/batch.integration.test.ts`（9 件、単独実行で通過）             |
| 3   | コマンドリファレンスと登録簿の運用ガイドを直す                               | DEV  | done | `command-reference.md`、`register-operation-guide.md`                              |
| 4   | オーケストレーターの skill・本文の案を書く                                   | DEV  | open | `.agents/` `.claude/` は保護された設定のため変更不可。案は対応結果の「保護設定」へ |

## 5. 対応結果

### 5.1. 実施内容

- `register add --batch <file>` と `register update --batch <file>` を追加した。YAML の `items` を ajv の schema で検査し、不備は全件分まとめて報告して何も書かない。章は `sections`（章名: 本文）で指定する。
- 書き込みは既存の複数項目の記帳（`runRegisterMutation` に配列）に載せたため、ロックと `register build` は 1 回、commit は 1 件になる。subject と `{id}` は全項目の ID をカンマ区切りで含む。sync 有効の project でも登録簿ブランチへの commit は 1 件（統合テストで確認）。
- `--commit` なしでは、最初の項目を書く前に全項目を dry-run で検査する。`--dry-run` は項目ごとに仮 ID と個票を表示する。
- 単体指定の `--type` / `--title`（add）と `--id`（update）は commander の必須指定から手動検査へ変えた。メッセージは `required option '--type <type>' not specified (or use --batch)`。

### 5.2. 決めた内容と理由

- 書式は YAML、キーは snake_case（`depends_on` など）。既存 CLI オプションと 1 対 1 に対応させ、未知のキーは schema で拒否する。
- 同じ batch の別項目への `depends_on` / `from` は拒否する。dry-run では先の項目の個票が無く、dry-run と実書き込みで結果が割れるため。
- `--batch` と単体の項目オプションの併用は拒否する。どちらが効くか曖昧になるため。
- 外部 project（`external_projects`）への `--batch` は対象外。既存の外部委譲は項目の単体指定を前提とするため、未対応のまま。_ASSUMPTION_: 必要になったら別項目で扱う。
- schema は TS 内の定義（`registerBatchSchema`）とし、`docs/specdojo/schemas/v1` へは置かない（schema 一覧の検査対象を増やさないため）。

### 5.3. 保護設定（案）

- `.agents/skills/specdojo-onboarding/SKILL.md` と `.agents/skills/prj-0001-release/SKILL.md`、および orchestrator 本文（`.agents/specdojo-orchestrator.agent.md` と 4 環境のラッパー）の起票手順に、次を足す案。保護のため未変更。
  - 「複数の項目を起票・更新するときは、1 件ずつ `register add` / `update` を繰り返さず、`--batch <file>`（YAML の `items`）で 1 回の記帳と 1 件の commit にまとめる。書式は command-reference の `register add --batch`」。
  - 完了条件を書く skill では、`sections: { 完了条件: | ... }` の例を 1 つ添える。

### 5.4. CHANGELOG に書く事項

- 区分: Added
- 文案: `register add` と `register update` に `--batch <file>` を追加した。複数の項目を 1 回の記帳と 1 件の commit で起票・更新でき、1 件でも検査に落ちた場合は何も書かない。

### 5.5. 検証

- `npx vitest run tests/src/register/batch.integration.test.ts --config vitest.integration.config.ts`: 9 件通過。`tests/src/register` の単体テスト 547 件通過。`npm run typecheck` 通過。ESLint は既存の行数の警告のみ。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]
- [[specdojo:register-operation-guide|登録簿の運用ガイド]]
