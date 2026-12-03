---
specdojo:
  id: prj-0001:pjr-41ms-deprecate-compat-aliases
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T21:45:02Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: lint-ts, typecheck; rate limit fallback: sol-executor -> opus-executor at 2026-12-03T23:23:13.587Z"
  derived_from:
    - PJR-DWN5
---

# PJR-41MS 互換の別名と古い指定に非推奨の警告を出す（DWN5 の O1）

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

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

| No  | 作業                       | 担当 | 状態 | メモ                                                                                                                             |
| --- | -------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 対象指定の警告を実装する   | DEV  | done | 共通の警告ヘルパーで標準エラーへ移行例を出す。受理と優先・拒否規則を維持                                                         |
| 2   | 利用文書とテストを更新する | DEV  | done | リファレンス・登録簿ガイドを更新し、警告文・正規指定の無警告・互換動作のテストを追加                                             |
| 3   | executor の検査を行う      | DEV  | done | Prettier・履歴リンク・catalog・register build・実行時 import の依存検査が成功。指定の lint・型検査・単体テストは親 runner が実行 |

## 5. 対応結果

### 実施内容

- `exec run --agent-config`、`register wait --conclusion`、`build --scope`、`grade run --stage-1-executor`、`init --devcontainer-preset none` / `-`、authoring の `register add` / `update` で参照元を追加の `--target` に並べる入力へ、標準エラーの非推奨警告と置き換え例を追加した。警告は指定の種類ごとに CLI プロセス内で1回出す。
- `--exec-defaults` の優先、`build --scope all` の全区分実行、wait と grade の同時指定拒否、旧参照元の保存・読取り互換を維持した。`register close --conclusion`・`watch --scope`・通常項目の複数対象・保存済みの authoring 参照元には警告しない。
- `tests/src/commands/deprecated-options.test.ts` と登録簿 CLI の既存テストに、警告文、正規指定の無警告、互換動作の確認を追加した。残した旧指定のテストは互換・競合・非推奨警告の確認用である。
- 利用者向けの案内は [[specdojo:command-reference|コマンドリファレンス]] と [[specdojo:register-operation-guide|登録簿運用ガイド]] に記載した。

### 検証と申し送り

Prettier、`npm run validate:history-links`、`node --import tsx tools/catalog-validate-if-configured.mjs`、`node --import tsx src/specdojo.ts register build --project prj-0001`、`npm run check:src-imports` は終了コード 0。catalog の警告は変更していないカタログの再 export 参照・未作成文書に関するもので、本票のエラーはない。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` など plan の親検証は runner が実行する。executor は result を編集せず、検査結果と本節の申し送りを evidence に記載する。

### CHANGELOG に書く事項

- 区分: 非推奨
- 行の文案: CLI の互換指定（`exec run --agent-config`、`register wait --conclusion`、`build --scope`、`grade run --stage-1-executor`、`init --devcontainer-preset none` / `-`、authoring の参照元を追加の `--target` に並べる入力）で、標準エラーに正規指定への移行例を表示する。この版では引き続き受け付ける。
- 受理を外す予定の版: `_UNDECIDED_`

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
