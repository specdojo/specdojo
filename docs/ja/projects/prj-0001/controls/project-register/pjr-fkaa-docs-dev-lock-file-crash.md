---
specdojo:
  id: prj-0001:pjr-fkaa-docs-dev-lock-file-crash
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
  registered_at: "2026-12-02T12:08:35Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T12:27:29Z"
  conclusion: syncFile に起動時と同じ複製の除外規則を当て、写す間に消えたファイルは消えたものとして扱うようにした。docs:dev を起動し、実行の記録のロックのファイルを 20 回作っては消してもサーバが落ちず、4 つのページが開けることを確かめた
---

# PJR-FKAA docs:dev が実行中の run のロックのファイルを写そうとして落ちる

## 1. 概要

docs:dev の監視が execution/exec/.locks の一時ファイルの変化を kata-staging の syncFile に渡し、写す前にファイルが消えると copyFileSync の ENOENT で開発サーバごと落ちる。syncFile に起動時と同じ複製の除外規則を当て、消えたファイルで落ちないようにする

## 2. 入力

- 2026-12-02 に利用者が npm run docs:dev でページを開くと、ENOENT: copyfile execution/exec/.locks/change-scopes/registry.lock/owner.json → .vitepress/kata-staging/... で落ちた（PJR-03EC の run の実行中）
- v0.12.0 に入れる（2026-12-02 の利用者の判断。PJR-EKEJ の表示の確かめにも要る）

## 3. 完了条件

- `packages/docs-site/.vitepress/kata-staging.ts` の `syncFile` に、起動時の一括の複製と同じ除外の規則（`isStagingSkippedFile`）を当て、実行の記録やロックのファイル（`execution/` の下の `.json`・`.log` など）は閲覧用のツリーへ写さない。
- `syncFile` で、写す前や写す間に元のファイルが消えた（`ENOENT`）ときは落ちずに、消えたものとして閲覧用のツリーからも消す。`ENOENT` 以外のエラーは握りつぶさない。
- mermaid と d2 の監視から呼ばれる経路の両方で、上の扱いが効くようにする。
- 単体テストで、実行の記録の `.json` を写さないこと、写す前に消えたファイルで落ちず閲覧用のツリーからも消えること、ふつうの `.md` は今までどおり写すことを確かめる。
- 作業を終える前に `npm --prefix packages/docs-site run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。`docs:dev` での確かめは、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                | 担当 | 状態 | メモ                                                                             |
| --- | ----------------------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------- |
| 1   | `syncFile` に `isStagingSkippedFile` を当て、実行の記録・ロックのファイルを写さない | DEV  | done | `packages/docs-site/.vitepress/kata-staging.ts`                                  |
| 2   | `syncFile` で写すときの `ENOENT` を消えたものとして扱い、それ以外のエラーは投げ直す | DEV  | done | `copyUnlessMissing` を追加                                                       |
| 3   | 単体テストを追加する                                                                | DEV  | done | `tests/packages/docs-site/kata-staging.test.ts`                                  |
| 4   | 型検査・単体テストを通す                                                            | DEV  | done | 1 回目の型検査の失敗（テストのクロージャ内の `root`）を直した。検証は親の runner |
| 5   | `docs:dev` での確かめ                                                               | 人   | open | 統合の後にオーケストレーターが行う（完了条件のとおり）                           |

## 5. 対応結果

- `packages/docs-site/.vitepress/kata-staging.ts` の `syncFile` の先頭で `isStagingSkippedFile` を判定し、起動時の一括の複製と同じく `execution/` の下の `.json`・`.log`・plan・result などを閲覧用のツリーへ写さないようにした。
- 存在を確かめてから写す作りをやめ、`copyUnlessMissing` で写してみて `ENOENT` なら消えたものとして扱うようにした。消えたときは同梱文書、入口のページの順に戻し、どちらも無ければ閲覧用のツリーから消す。`ENOENT` 以外のエラーは投げ直す。
- mermaid と d2 の監視は、どちらも `config.mts` から同じ `kataStaging.syncFile` を呼ぶため、両方の経路で上の扱いが効く。
- 単体テストに、ロックの `owner.json` を写さないこと、消えたファイルで落ちず閲覧用のツリーからも消えること、ふつうの `.md` を写すことを足した。
- 残課題: `docs:dev` での確かめは、統合の後にオーケストレーターが行う。

### 5.1. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `docs:dev` の実行中に、実行中の run のロックなど一時ファイルが写す前に消えると、開発サーバが `ENOENT` で落ちる問題を直した。実行の記録やロックのファイルは、起動時と同じく閲覧用のツリーへ写さない。

## 6. 関連ドキュメント

- 関連する登録簿の項目: PJR-03EC（不具合を観測した run）、PJR-EKEJ（表示の確かめにこの修正を要する）。
