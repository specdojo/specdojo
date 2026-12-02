---
specdojo:
  id: prj-0001:pjr-14ce-waiting-run-records-push-block
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T21:54:53Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-02T22:48:38Z"
  conclusion: register の run が waiting になったときの wait commit に evidence.json も含め、waiting の間もほかの commit の push が記録の検査で止まらないようにした。統合テストで確かめ、新しい runner で PJR-2QBJ の run が親の検証で waiting になったときに、develop の先端の records-only の検査が通ることを確かめた
  derived_from:
    - PJR-3PXM
---

# PJR-14CE register の run が waiting の間も、ほかの commit の push が記録の検査で止まらないようにする

## 1. 概要

register の run が止まって waiting になると、runner は plan・result・pipeline-state を統合先へ commit するが、evidence.json は worktree にしか無い。push の前の exec validate --records-only がこれを欠けとみなし、ほかの項目の分も含めて push 全体が止まる

## 2. 入力

- 2026-12-03 に PJR-HFR7 の run が親の検証で止まって waiting の間、develop の先端の records-only の検査が PJR-HFR7 の run の evidence.json の欠けで失敗し、push できなかった。HFR7 の統合の後は通った
- 同じ形は 2026-12-02 の PJR-PZZJ でも起きた（統合の段で止まった run の記録）。--force-restart の場合は PJR-3PXM で直した

## 3. 完了条件

- register の run が waiting の間（親の検証や統合の段で止まった状態）に統合先へ commit された run の記録が、push の前の `exec validate --records-only` で、ほかの commit の push を止めないようにする。直し方（waiting の間は evidence.json も揃えて commit する、止まった run の記録を未完了の印付きで検査から外す、など）は executor が決め、理由を個票の対応結果に書く。
- 再開して統合したときに、run の記録が最終的に揃う（`--records-only` が通る）ことは変えない。統合の後の記録の揃いの検査を弱めない。
- 統合テストで、親の検証で止まった run が waiting の間に統合先の先端で `--records-only` が通ることと、再開して統合した後も通ることを確かめる。
- CI の Check execution record layout と、push の前の hook（`protect-main`）の振る舞いが同じになることを確かめる。`.github/workflows/` や `lefthook.yml` を変える必要がある場合は変えず、案を個票の対応結果に書く。
- exec 運用ガイドの該当の説明を、振る舞いに合わせて直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                         | 担当   | 状態 | メモ                                                                                          |
| --- | ---------------------------- | ------ | ---- | --------------------------------------------------------------------------------------------- |
| 1   | waiting 時の記録保存を修正   | DEV    | done | 通常実行・再開に共通の記帳対象へ保存済み state と evidence を追加                             |
| 2   | 統合テストと旧記録の回帰確認 | DEV    | done | 親検証失敗・統合失敗、別 commit の追加、再開後の揃いと欠落の検出をテストへ追加                |
| 3   | 運用ガイドと整形を更新       | DEV    | done | wait commit の evidence 保存、配置検査と完了判定の違いを追記                                  |
| 4   | 親の静的検査・テストを実行   | runner | open | pipeline の指定により executor 内では実行しない。終了後に親 runner が設定済みの検査を実行する |

## 5. 対応結果

### 実施内容と判断

- `src/exec/run/register-worktree.ts` の通常実行・再開に共通する統合処理で、保存済みの `pipeline-state.json` と同じ run の `evidence.json` を記帳対象へ加えた。waiting 時は既存の複製・commit・exec branch 同期へ渡し、再開後の統合でも同じ集合を扱う。
- evidence を揃えて保存する方式を採用した。親検証の失敗や統合失敗の根拠を統合先から確認でき、配置検査に waiting 専用の除外条件を追加する必要がないため。executor 起動前など evidence がまだない run には仮の evidence を作らない。
- `validate-records.ts` と commit tree の検査条件は変更していない。統合後に plan・result・evidence が欠けた run を許容する条件も増やしていない。
- `tests/src/exec/register-wait-records.integration.test.ts` を追加した。親検証と統合の各失敗について、waiting 時と別 commit の追加後、同じ run の再開・統合後に、CI のコマンドと push hook の記録検査入口がともに成功することを確認する。親検証の失敗・再検証成功が evidence に保存されることと、統合後に evidence を削除した場合は両方の検査が失敗することも確認する。
- `tests/src/exec/register-force-restart.integration.test.ts` は、修正前の不完全な wait commit を明示的に再現する形へ更新した。既存の不完全な記録を `--force-restart` で外す回帰確認を維持する。
- [[specdojo:exec-operation-guide|exec運用ガイド]] に waiting 時の保存と検査の意味を追記した。CI と hook は共通の `exec validate --records-only` を使い続けるため、`.github/workflows/` と `lefthook.yml` の変更案はない。

### 検証と申し送り

- Prettier の変更ファイル検査、履歴リンク検査、catalog 検査、本体 build は合格した。catalog の未作成文書・再 export 参照に関する警告は残るが、今回の変更対象外であり終了コードは 0。実行コマンドと結果は executor evidence に記録する。
- `npm run typecheck`、`npm run lint:ts`、`npm run test:unit`、`npm run lint:md` と追加した統合テストを含む `npm run test:integration` は、pipeline の親検証へ委ねる。executor 内では同じ検査を重複実行しない。親検証の合格確認は runner の evidence を正とする。
- 既に commit された不完全な旧 run の移行は行わない。旧 run は従来どおり再開して記録を揃えるか、[[prj-0001:pjr-3pxm-force-restart-incomplete-run-records|PJR-3PXM の対応]] による `--force-restart` の整理を使う。

### CHANGELOG に書く事項

- 区分: Fixed
- 行の文案: register の worktree 実行が親検証や統合で waiting になった際、保存済み evidence も wait commit に含め、ほかの変更の push が実行記録の欠落検査で止まる問題を修正。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
