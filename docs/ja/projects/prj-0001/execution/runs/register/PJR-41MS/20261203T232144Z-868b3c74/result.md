---
specdojo:
  id: prj-0001:xer-pjr-41ms-20261203t232144z-868b3c74
  type: exec-result
  task_id: PJR-41MS
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-41MS/20261203T232144Z-868b3c74/plan.md
  started_at: "2026-12-03T23:21:58.740Z"
  completed_at: "2026-12-03T23:32:37.845Z"
  agent: sol-executor
  block_reason: "parent validation failed: lint-ts, typecheck; rate limit fallback: sol-executor -> opus-executor at 2026-12-03T23:23:13.587Z"
---

# Edit Result

## 1. 実施内容

- DWN5 の O1 とした互換指定（`exec run --agent-config`, `register wait --conclusion`, `build --scope`, `grade run --stage-1-executor`, `init --devcontainer-preset none/-`, および `register --target` への参照元追加）に対し、標準エラーへの非推奨警告と置き換え例を追加しました。
- 現在の `develop` ブランチ上で実装を行い、`grade run` の両方指定に関するテストでは `process.exit` を受け止める形に調整して検証を行いました。
- コマンドリファレンス、登録簿運用ガイド、および個票を更新しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/register-operation-guide.md`: 登録簿の運用に関するガイドを更新しました。
- `docs/ja/specdojo/references/command-reference.md`: コマンドのリファレンスに非推奨事項と置き換え例を追加しました。
- `src/commands/build.ts`: `build` コマンドの変更を行いました。
- `src/commands/init.ts`: `init` コマンドの変更を行いました。
- `src/exec/run/register-command.ts`: `register` コマンドの実行ロジックを変更しました。
- `src/grade/command-run.ts`: `grade run` コマンドの変更を行いました。
- `src/register/create-commands.ts`: `register` 関連のコマンド生成ロジックを変更しました。
- `src/register/transition-commands.ts`: `register` の遷移コマンドに関する変更を行いました。
- `tests/src/grade/run.test.ts`: `grade run` に関するテストを追加・更新しました。
- `tests/src/register/commands.test.ts`: `register` コマンドに関するテストを更新しました。
- `tests/src/commands/deprecated-options.test.ts`: 非推奨オプションに関するテストを作成しました。

## 3. 申し送り

- CHANGELOG に書く事項は個票の対応結果に書きました。区分は「非推奨」、行の文案は個票のとおりです。
- 受理を外す版は `_UNDECIDED_` で、利用者が決定してください。
- 警告は `warnDeprecated` により指定の種類ごとに 1 プロセスで 1 回出力されます。テストでは `vi.resetModules()` を使用して回数を再確認しています。
- CHANGELOG に書く事項は個票の対応結果に書いた。区分は「非推奨」、行の文案は個票のとおり。受理を外す版は `_UNDECIDED_` で、利用者が決める。
- 警告は `warnDeprecated` により指定の種類ごとに 1 プロセスで 1 回出す。テストでは `vi.resetModules()` で数え直している。
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-03T23:23:13.587Z に再開

## 4. 進め方

DWN5 の O1 に基づき、互換性のための「古い指定」に対して標準エラーへの警告 (`warnDeprecated`) を実装しました。また、それに関連する各コマンドの変更と、テストコードにおける検証（特に `process.exit` を伴うケースのハンドリング）を行いました。
