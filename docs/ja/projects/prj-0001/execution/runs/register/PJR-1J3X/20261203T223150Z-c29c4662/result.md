---
specdojo:
  id: prj-0001:xer-pjr-1j3x-20261203t223150z-c29c4662
  type: exec-result
  task_id: PJR-1J3X
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1J3X/20261203T223150Z-c29c4662/plan.md
  started_at: "2026-12-03T22:32:03.087Z"
  completed_at: "2026-12-03T22:41:32.412Z"
  agent: sol-executor
  block_reason: "parent validation failed: test-unit"
---

# Edit Result

## 1. 実施内容

- kata 3 操作の `--dry-run` オプションを非表示化し、互換受理と非推奨警告を追加しました。
- scaffold 2 入口の `--global` オプションを非表示化し、user-level 設定への非対応と、リポジトリ設定の生成方法を案内するエラーメッセージへの統一を行いました。
- 関連するソースコード、テストコード、および利用文書を更新しました。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-config-guide.md`: scaffold 操作の `--global` オプションに関する説明を更新し、非対応である旨とリポジトリ設定の生成方法に関する案内を追加しました。
- `docs/ja/specdojo/references/command-reference.md`: kata 操作の `--dry-run` オプションに関する説明を更新し、非推奨警告に関する記述を追加しました。
- `src/exec/commands.ts`: コマンドの実行ロジックおよびオプションの制御を更新しました。
- `src/kata/command.ts`: kata 操作における `--dry-run` オプションの取り扱いを変更しました。
- `src/shared/provider-scaffold.ts`: scaffold 提供に関するロジックを更新しました。
- `src/shared/specdojo-config.ts`: 設定管理に関する実装を更新しました。
- `tests/src/cli-verb-taxonomy.test.ts`: CLI 語彙の分類に関するテストを更新しました。
- `tests/src/kata/command.test.ts`: kata 操作の変更に伴う単体テストを更新しました。
- `tests/src/shared/provider-scaffold.test.ts`: scaffold 提供に関する単体テストを更新しました。

## 3. 申し送り

- 指定された型検査・`lint`・単体テストなどは pipeline の指示に従い親 runner に委ねた。個票の作業内容 No. 4 は `open` のまま、理由を記載済み。親検証の成功後に完了を確認する。
- CHANGELOG.md は変更していない。個票 5.1「CHANGELOG に書く事項」に Deprecated（kata の無作用な `--dry-run`）と Changed（scaffold の非対応な `--global`）の文案を記載済み。
- result は executor の担当外のため編集していない。変更内容・検証結果・申し送りは個票の対応結果に記載済み。
- 指定された型検査・lint・単体テストなどは pipeline の指示に従い親 runner に委ねた。個票の作業内容 No. 4 は open のまま、理由を記載済み。親検証の成功後に完了を確認する。
- CHANGELOG.md は変更していない。個票 5.1「CHANGELOG に書く事項」に Deprecated（kata の無作用な --dry-run）と Changed（scaffold の非対応な --global）の文案を記載済み。
- 適用外の検証: `npm run validate:schema:file`（executor が変更した YAML ファイルがないため。）

## 4. 進め方

提示された入力に基づき、kata の `--dry-run` および scaffold の `--global` という「働きのないオプション」を削除・非表示化する変更を行いました。具体的には、ドキュメントの更新、ソースコードの修正、および対応する単体テストの更新を実施しました。また、個票の作業進捗についても、未完了のタスクを `open` として残すなどの指示に従い更新しています。
