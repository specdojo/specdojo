---
specdojo:
  id: prj-0001:pjr-t8ep-grade-commit-pipeline-deletion
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-03T13:41:14Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-03T16:56:26Z"
  conclusion: grade run --commit が、git に入っていた途中の状態のファイルの削除を、その文書の結果と同じ commit に入れるようにした。cdt-sample の grade で、cdt-sample-a0374cb5bf51.json の削除が結果と一緒に commit され、作業ツリーに削除が残らないことを確かめた
  derived_from:
    - PJR-2QBJ
---

# PJR-T8EP grade run --commit が、消した途中の状態のファイルの削除を commit に入れない

## 1. 概要

grade run --commit は grade の結果を commit するが、終わって消した途中の状態のファイル（execution/grade/pipeline の json）が git に入っていると、その削除を commit に入れず、作業ツリーに削除が残る。--commit の対象に、その文書の途中の状態のファイルの削除を含める

## 2. 入力

- 2026-12-03 の cdfd-mermaid の grade（run id hfr7-kata-r4-2026-12-03）で、結果は 0b32f249c9 で commit されたが、cdfd-mermaid-rulebook-030c7311d187.json の削除が作業ツリーに残った。オーケストレーターが 97c895fd4b で手で commit した
- 途中の状態のファイルは、前に手で commit したときなどに git に入っていた（pipeline には 6 件が追跡されていた）
- 利用者の判断（2026-12-03）: v0.12.0 には入れない。担当 DEV、期限 2026-12-31

## 3. 完了条件

- `grade run --commit` が、grade を終えて消した途中の状態のファイル（grade の pipeline の json）が git に入っている場合に、その削除を同じ commit に含める。git に入っていない場合は今までどおり何もしない。
- ほかの文書の途中の状態のファイルや、作業ツリーのほかの変更は commit に入れない（文書ごとに、その文書のファイルだけに限る）。
- 単体テストまたは統合テストで、追跡されている途中の状態のファイルの削除が commit に入り、作業ツリーに削除が残らないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                          |
| --- | -------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | 完了時の削除と commit 対象を修正 | DEV  | done | 対象文書の JSON を commit 前に削除し、再開用の対象パスにも保存する            |
| 2   | 統合テストとコマンド説明を更新   | DEV  | done | 追跡の有無、旧形式・分離保存、再開、hook 失敗、無関係な変更の保持を対象にする |
| 3   | 整形・文書検査                   | DEV  | done | Prettier、markdownlint、履歴リンク、catalog 検証、register build が成功       |

## 5. 対応結果

### 実施内容

- `src/grade/pipeline-state.ts` の文書別パス算出を共有し、`src/grade/run.ts` がそのパスだけを `commitPaths` に保存する。完了時の JSON 削除を commit 前へ移し、追跡されている削除を結果・criteria と同じ commit に含める。未追跡の JSON は削除後に Git の変更がないため commit 対象にならない。
- 同じ run ID の再開時も commit 前に JSON を削除する。以前の run 記録に結果・criteria しか保存されていない場合も、その文書の JSON パスを補う。
- `tests/src/grade/commit.integration.test.ts` に実 Git の回帰ケースを追加した。追跡済みの削除が commit に入り、index と作業ツリーに残らないこと、未追跡の削除では結果・criteria だけが commit されることを検査する。旧 3 段構成と分離保存、評価し直さない再開、hook 失敗後の再開、別文書の staged 削除と無関係な staged・未 staged 内容の保持も検査する。
- [[specdojo:command-reference|CLIコマンドリファレンス]] の `grade run --commit` の対象を更新した。

### 検証・申し送り

- executor の Prettier、変更した Markdown の markdownlint、`npm run validate:history-links`、`node --import tsx tools/catalog-validate-if-configured.mjs`、`node --import tsx src/specdojo.ts register build --project prj-0001`、`git diff --check` が成功した。catalog 検証は既存の参照先などの警告があるが終了コード 0。
- 親 runner が `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run test:integration` を含む指定済みの検査を実行する。executor は同じ検査を重複実行せず、追加した統合テストの実行結果は親の evidence で確認する。

### CHANGELOG に書く事項

- 区分: 修正（v0.12.0 には含めず、次回リリース時に反映）。`CHANGELOG.md` は変更していない。
- 行の文案: `grade run --commit` が、完了時に削除した対象文書の追跡済み pipeline JSON を、結果と criteria と同じ commit に含めるようにしました。削除が作業ツリーに残りません（PJR-T8EP）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]（grade の保存先・再開・commit 範囲）
- [[sysd-cross-cutting-policy|SpecDojo システム設計横断ルール]]（保存状態の保護と再試行の境界）
