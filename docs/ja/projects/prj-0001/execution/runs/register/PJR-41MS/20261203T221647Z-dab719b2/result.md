---
specdojo:
  id: prj-0001:xer-pjr-41ms-20261203t221647z-dab719b2
  type: exec-result
  task_id: PJR-41MS
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-41MS/20261203T221647Z-dab719b2/plan.md
  started_at: "2026-12-03T22:17:55.568Z"
  completed_at: "2026-12-03T22:31:01.674Z"
  agent: sol-executor
  block_reason: "parent validation failed: test-unit"
---

# Edit Result

## 1. 実施内容

- DWN5 の O1 に該当する 6 種類の旧指定（`--agent-config`、`--conclusion`、`--scope`、`--stage-1-executor`、`--devcontainer-preset none` および `-`、`--target` に参照元を並べる形式）に対し、標準エラーへの非推奨警告と移行例を追加しました。
- 変更に伴い、`src/commands/`、`src/exec/run/`、`src/grade/`、`src/register/` 内の各種ソースコード、および `tests/` 内の回帰テスト、`docs/` 内の関連ガイドを更新しました。
- 個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-41ms-deprecate-compat-aliases.md` を更新し、対応結果を記録しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: `register` 操作における旧指定の非推奨事項に関する記述を更新しました。
- `docs/ja/specdojo/references/command-reference.md`: 各コマンドのオプション仕様における非推奨の警告と移行例の記載を追加しました。
- `src/commands/build.ts`: `--scope` オプションの非推奨化に伴う変更を適用しました。
- `src/commands/init.ts`: `--devcontainer-preset` オプションの非推奨化に伴う変更を適用しました。
- `src/exec/run/register-command.ts`: `--agent-config` オプションの非推奨化に伴う 변경 を適用しました。
- `src/grade/command-run.ts`: `--stage-1-executor` オプションの非推奨化に伴う変更を適用しました。
- `src/register/create-commands.ts`: `--target` オプションの指定形式の変更に関する実装を更新しました。
- `src/register/transition-commands.ts`: 登録状態の遷移に関連するロジックを更新しました。
- `tests/src/register/commands.test.ts`: 新しい仕様に基づく回帰テストを追加しました。
- `tests/src/commands/deprecated-options.test.ts`: 非推奨オプションの挙動と警告の検証を行うテストを追加しました。

## 3. 申し送り

- 変更ファイル: `src/commands/build.ts`, `src/commands/init.ts`, `src/exec/run/register-command.ts`, `src/grade/command-run.ts`, `src/register/create-commands.ts`, `src/register/transition-commands.ts`, `tests/src/commands/deprecated-options.test.ts`, `tests/src/register/commands.test.ts`, `docs/ja/specdojo/references/command-reference.md`, `docs/ja/specdojo/guides/register-operation-guide.md`, `docs/ja/projects/prj-0001/controls/project-register/pjr-41ms-deprecate-compat-aliases.md`。
- CHANGELOG は変更していない。個票の「CHANGELOG に書く事項」に区分「非推奨」と文案を記載した。受理を外す予定の版は `_UNDECIDED_`。
- 型検査・lint・単体テストなど指定の親検証は executor 内では実行していない。runner の検証結果を result へ反映すること。catalog 検証は成功したが、変更していないカタログの再 export 参照・未作成文書に関する既存警告がある。
- 変更ファイル: src/commands/build.ts、src/commands/init.ts、src/exec/run/register-command.ts、src/grade/command-run.ts、src/register/create-commands.ts、src/register/transition-commands.ts、tests/src/commands/deprecated-options.test.ts、tests/src/register/commands.test.ts、docs/ja/specdojo/references/command-reference.md、docs/ja/specdojo/guides/register-operation-guide.md、docs/ja/projects/prj-0001/controls/project-register/pjr-41ms-deprecate-compat-aliases.md。
- 適用外の検証: `npm run validate:schema:file`（executor が変更したファイルは TypeScript と Markdown で、YAML ファイルの変更はない。）

## 4. 進め方

DWN5 の O1 に基づき、既存の互換性のある別名および古い指定方法に対して、実行時に標準エラーへ非推奨の警告を表示するよう実装を変更しました。また、これらが将来的に削除されることを見据え、関連するドキュメントの更新と、仕様変更が正しく動作することを確認するための回帰テストの作成を行いました。
