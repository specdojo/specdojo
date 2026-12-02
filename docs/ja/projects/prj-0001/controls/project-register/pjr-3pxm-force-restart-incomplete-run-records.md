---
specdojo:
  id: prj-0001:pjr-3pxm-force-restart-incomplete-run-records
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
  registered_at: "2026-12-02T14:38:52Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T21:23:27Z"
  conclusion: --force-restart で前の run を捨てるとき、統合先に残る前の run の記録が records-only の検査を通る形になるようにし、失う記録を出力で知らせるようにした。統合テストで確かめ、新しい runner での PJR-MGCB の run が通ることを確かめた
  derived_from:
    - PJR-PZZJ
---

# PJR-3PXM --force-restart で作り直したとき、前の run の記録が evidence の欠けた形で残らないようにする

## 1. 概要

統合の段で止まった register の run を exec run --force-restart で作り直すと、worktree にだけあった前の run の evidence.json と executor.log が消え、統合先に commit 済みの plan・result・pipeline-state だけが残る。push の前の exec validate --records-only がこれを止める

## 2. 入力

- 2026-12-02 に PJR-PZZJ の run（20261202T131829Z-54c8bd15）を統合の段で止めたあと --force-restart で作り直した。push の前の検査が evidence.json の欠けを見つけ、オーケストレーターが使わなかった run の記録を外す commit（c93eaa42f0）で対処した
- 前の run の plan・result・pipeline-state は、止まったときに runner が wait の commit で統合先に入れていた

## 3. 完了条件

- `exec run --register --force-restart` で前の run を捨てるとき、統合先に commit 済みの前の run の記録（plan・result・pipeline-state など）が、`exec validate --records-only` を通る形で残るようにする。直し方（前の run の記録を揃えて残す、捨てた run として印を付けて検査から外す、記録を外す commit を runner が作る、など）は executor が決め、理由を個票の対応結果に書く。過去の run の記録を勝手に消す直し方にする場合は、そのことを対応結果に明記する。
- `--force-restart` の前に worktree にだけある記録（evidence.json・executor.log など）を失う場合は、何を失うかを実行の出力で知らせる。
- 統合テストで、統合の段で止まった run を `--force-restart` で作り直した後に `exec validate --records-only` が通ることを確かめる。
- exec 運用ガイドの `--force-restart` の説明を、振る舞いに合わせて直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                                        |
| --- | ------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | 再作成前の旧記録の整理と警告   | DEV  | done | 同じ項目の不完全な旧 run を専用 commit で外し、失う記録を破棄前に列挙する                   |
| 2   | 統合テストの追加               | DEV  | done | 統合失敗からの再作成、完全な過去 run の保持、dry-run、ローカル編集・hook 失敗時の保全を追加 |
| 3   | 運用ガイドとリリース事項の記録 | DEV  | done | ガイドへ削除・履歴保持・警告・失敗時の扱いを記載。CHANGELOG は未変更                        |

## 5. 対応結果

### 実施内容と判断

- `src/exec/run/register-restart.ts` に、ライフサイクルのロック内で再作成前の旧記録を整理する処理を追加し、`register-worktree.ts` の worktree 破棄直前から呼び出す。
- 統合先の HEAD にある同じ項目の run を `exec validate --records-only` と共通の必須記録判定で調べ、不完全な run の追跡済み記録を `exec(register <PJR-ID>): discard incomplete run records` の commit で外す方式にした。worktree の evidence を検証なしで統合先へ転記せず、検査の例外も増やさないためである。**過去の不完全な run の記録を現在のツリーから自動で削除する変更であり、以前の版は Git 履歴に残す。** 完全な過去 run と他項目の記録は対象外とする。
- worktree にだけある evidence・ログなどの実行記録と、統合先から外す記録を破棄前に警告へ列挙する。統合先の対象記録に未 commit 変更があれば停止し、削除の commit が失敗した場合は対象を復元して worktree を保持する。
- `tests/src/exec/register-force-restart.integration.test.ts` に、統合失敗で wait commit が残った run を再作成し、`exec validate --records-only` が成功する回帰テストを追加した。完全な履歴の保持、dry-run の無変更、ローカル編集と commit hook 失敗時の保全も検査する。
- [[specdojo:exec-operation-guide|exec 運用ガイド]] の `--force-restart` の説明を更新した。

### 検証と申し送り

executor で変更ファイルの Prettier 整形と検査、`catalog validate --project prj-0001`、`npm run validate:history-links`、`register build --project prj-0001`、`git diff --check` が成功した。catalog 検証には既存の参照先などの警告があるが、エラーはない。commit hook の機密検査も成功した（stage 済みファイルは 0 件）。型検査、TypeScript lint、Markdown lint、単体テスト、統合テストなどの親検証は、この pipeline の指示に従い executor 内では重複実行せず runner に委ねる。追加した統合テストの実行結果と、完了条件で求める親検証の成功は runner の evidence で確認する。

### CHANGELOG に書く事項

- 区分: Fixed
- 行の文案: `exec run --register --force-restart` で統合失敗後の run を再作成するとき、不完全な旧実行記録を専用 commit で外し、破棄する evidence・ログを事前に知らせるようにした。旧 run の evidence 欠落が `exec validate --records-only` と push を妨げる問題を修正。

## 6. 関連ドキュメント

- [[specdojo:exec-operation-guide|exec 運用ガイド]]
- [[specdojo:exec-worktree-guide|exec worktree 運用ガイド]]
