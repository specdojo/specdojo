---
specdojo:
  id: prj-0001:pjr-41ms-deprecate-compat-aliases
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T21:45:02Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T10:28:01Z"
  conclusion: 互換の別名と古い指定（exec run --agent-config、register wait --conclusion、build --scope、grade run --stage-1-executor、init --devcontainer-preset none と -、register の --target に参照元を並べる旧入力）に、置き換え先を示す非推奨の警告を足した。受理と動きは変えていない。統合後の CLI で grade run --stage-1-executor の警告と、--by との両方指定の拒否が保たれていることを確かめた
  derived_from:
    - PJR-DWN5
---

# PJR-41MS 互換の別名と古い指定に非推奨の警告を出す（DWN5 の O1）

## 1. 概要

DWN5 で非推奨 O1 とした互換の別名と古い指定に、正規の指定と置き換え例を示す警告を出す。受理は保ったまま利用者を正規の指定へ移し、後の版で受理を外せるようにする。

## 2. 入力

- 利用者の判断（2026-12-04）: DWN5 の整理の案のうち、影響の小さい O1・O2・C1・C3 から 1 件ずつ todo にして流す
- 対象は DWN5 の個票のコマンドの表で O1 とした指定（exec run の --agent-config、register wait の --conclusion、build の --scope、grade run の --stage-1-executor、init の --devcontainer-preset none と -、register の --target に参照元を並べる旧入力）

## 3. 完了条件

- DWN5 の個票のコマンドの表で「非推奨 O1」とした指定を使うと、正規の指定と置き換えの例を示す警告を標準エラーに出す。動き（受け付けて同じ結果になること）は変えず、この版では受理を外さない。
- 置き換え先は DWN5 の表のとおりとする（`--agent-config` は `--exec-defaults`、`register wait --conclusion` は `--reason`、`build --scope` は `--only`、`grade run --stage-1-executor` は `--by`、`--devcontainer-preset none` と `-` は `minimal`、`--target` に参照元を並べる旧入力は `--source`）。`register close --conclusion` と `watch --scope` は正規の指定なので警告しない。
- コマンドリファレンスなど利用者向けの文書で、これらの指定を案内している箇所を正規の指定に置き換え、非推奨であることと置き換え先を書く。
- 単体テストで、各指定の警告の文と、正規の指定では警告が出ないことを確かめる。既存のテストが古い指定を使っている場合は、互換を確かめるテストを除いて正規の指定に直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分（非推奨）と行の文案を書く。受理を外す予定の版は `_UNDECIDED_` とする。
- 2 回目の実行（2026-12-04）: 1 回目は親の検証の `test-unit` で、`tests/src/commands/deprecated-options.test.ts` の「grade run still rejects both executor options」が `process.exit unexpectedly called with "1"` で落ちた。`--by` と `--stage-1-executor` の両方を指定したときの拒否は保ち、テストは既存のテストの書き方に合わせて `process.exit` を受け止めて確かめる。1 回目の後に 8R22・1J3X が同じファイル（コマンドリファレンス、`src/exec/run/register-command.ts` など）を変えて統合されたため、今の develop の内容を土台にして作り直す。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ                                                                                                                                      |
| --- | -------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 対象指定の警告を実装する   | DEV  | done | 2 回目は今の develop を土台に作り直した。既存の `warnDeprecated` で標準エラーへ置き換え例を出し、受理と優先・拒否規則を維持               |
| 2   | 利用文書とテストを更新する | DEV  | done | コマンドリファレンス・登録簿運用ガイドを更新し、警告文・正規指定の無警告・互換動作のテストを追加                                          |
| 3   | executor の検査を行う      | DEV  | done | Prettier・履歴リンク・実行時 import の依存検査と関係するテストファイルの vitest が成功。指定の lint・型検査・単体テストは親 runner が実行 |

## 5. 対応結果

### 実施内容

- `exec run --agent-config`、`register wait --conclusion`、`build --scope`、`grade run --stage-1-executor`、`init --devcontainer-preset none` / `-`、`*-authoring` の `register add` / `update` で 2 個目以降の `--target` に手本を並べる入力へ、`src/shared/deprecation.ts` の `warnDeprecated` で標準エラーの非推奨警告と置き換え例を出すようにした。警告は指定の種類ごとに CLI プロセス内で 1 回出す。
- 受理と結果は変えていない。`--exec-defaults` の優先、`build --scope all` の全区分実行、`wait` と `grade run` の同時指定の拒否、旧手本の `sources` への保存と保存済み個票の読取りを維持した。`register close --conclusion`・`watch --scope`・`init` の対話入力・保存済みの authoring 旧形式には警告しない。
- 1 回目の失敗（`grade run` の両方指定のテストが `process.exit` で落ちた）に対し、新しい `tests/src/commands/deprecated-options.test.ts` は `exitOverride` と必須の `--target` を渡し、`process.exit` を例外に置き換えて呼ばれないことを確かめる。拒否は `commandError` による `process.exitCode = 1` で確かめる。警告の 1 回制限はテストごとに `vi.resetModules()` で数え直す。
- 登録簿 CLI のテスト（`tests/src/register/commands.test.ts`）に `wait --conclusion` と旧 `--target` の警告、`wait --reason`・`close --conclusion`・`--source` の無警告を足した。`tests/src/grade/run.test.ts` に `--stage-1-executor` が `--by` として渡る互換のテストを足した。残した旧指定のテストは互換・競合・警告の確認用である。
- 利用者向けの案内は [[specdojo:command-reference|コマンドリファレンス]] と [[specdojo:register-operation-guide|登録簿運用ガイド]] で、非推奨であることと置き換え先を書いた。`exec run` のオプション表に `--exec-defaults` の行を足した。help の文言も「Deprecated alias」に揃えた。

### 検証と申し送り

Prettier、`npm run validate:history-links`、`npm run check:src-imports`、関係するテストファイル（`deprecated-options`・`register/commands`・`build-command`・`init`・`grade/run`・`cli-verb-taxonomy`）の vitest は成功した。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` は親 runner が実行する。

再開（2026-12-04）: 親の検証の `typecheck`（`vi.spyOn` の型引数の TS2344）と `lint-ts`（`import()` の型注釈の `consistent-type-imports`）の失敗を受け、`tests/src/commands/deprecated-options.test.ts` を既存のテストの書き方（`import type * as` と `MockInstance`）に直した。ファイル単体の `tsc -p tsconfig.test.json`・ESLint・Prettier・vitest（12 件）は成功した。

### CHANGELOG に書く事項

- 区分: 非推奨
- 行の文案: CLI の互換指定（`exec run --agent-config`、`register wait --conclusion`、`build --scope`、`grade run --stage-1-executor`、`init --devcontainer-preset none` / `-`、`*-authoring` の手本を 2 個目以降の `--target` に並べる入力）を非推奨にし、標準エラーに正規の指定への置き換え例を出す。この版では引き続き受け付ける。
- 受理を外す予定の版: `_UNDECIDED_`

## 6. 関連ドキュメント

- 影響先: [[specdojo:command-reference|コマンドリファレンス]]、[[specdojo:register-operation-guide|登録簿運用ガイド]]
- 根拠: PJR-DWN5 の個票のコマンドの表（非推奨 O1）
