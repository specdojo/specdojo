---
specdojo:
  id: prj-0001:pjr-53tk-merge-kata-column-into-index-build
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  registered_at: "2026-12-04T14:36:42Z"
  completed_at: "2026-12-04T15:39:02Z"
  conclusion: index kata-column（--check なし）は受け付けたまま、index build で同じ結果になることを示す非推奨の警告を出す。--check は鮮度の検査として残し、警告を出さない（統合後の CLI で終了コード 0・警告なしを確かめた）。コマンドリファレンスの書き込みの案内を index build に替えた
  derived_from:
    - PJR-DWN5
---

# PJR-53TK index kata-column の書き込みを index build にまとめ、--check は残す（DWN5 の C4）

## 1. 概要

`index kata-column`（`--check` なし）と `index build` は同じ `syncDeliverablesReference` で成果物リファレンスの「型」の列を書き込み、入口が重複している。書き込みの入口を `index build`（利用者向けは `build --only index`）にまとめ、`index kata-column --check` は鮮度の検査として残す。

## 2. 入力

- DWN5 の調べ: src/docs/index-command.ts で index kata-column と index build が同じ syncDeliverablesReference を呼び、index build が型の列も生成する。package.json の check:kata-column は鮮度の検査として使っている
- 利用者の判断（2026-12-04）: DWN5 の C4 を起票して今晩の列で流す

## 3. 完了条件

- `index kata-column`（`--check` なし）は、受け付けたまま、`index build` で同じ結果になることを示す非推奨の警告を出す。動きは変えない。
- `index kata-column --check` は鮮度の検査として残し、警告を出さない。`package.json` の `check:kata-column` と CI の検査は失わせない（`package.json` は保護された設定のため変えない）。
- コマンドリファレンスなど利用者向けの文書で、書き込みの用途の案内を `index build` に置き換える。
- 単体テストで、警告の文と、`--check` では警告が出ないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                                                                                    | 担当     | 状態 | メモ                                               |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---- | -------------------------------------------------- |
| 1   | `index kata-column` の `--check` なしの実行で非推奨の警告を標準エラーへ出す（動きは変えない）。`--check` の古い列の案内を `build --only index` に変える | executor | done | `src/docs/index-command.ts`                        |
| 2   | 警告の文と `--check` で警告が出ないことの単体テストを足す                                                                                               | executor | done | `tests/src/docs/index-command.test.ts`             |
| 3   | コマンドリファレンスの index の章で、書き込みの案内を `build --only index` に置き換え、`--check` の行を足す                                             | executor | done | `docs/ja/specdojo/references/command-reference.md` |
| 4   | 検証（`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md`）                                                               | runner   | done | 親 runner の検証で実行する                         |

## 5. 対応結果

- `index kata-column`（`--check` なし）は従来どおり列を書き込み、標準エラーへ「`specdojo build --only index`（index build）で同じ列を更新する」旨の非推奨の警告を出す。`--check` は警告を出さず、古いときの案内を `specdojo build --only index` に変えた。
- `package.json` の `check:kata-column`（`index kata-column --check`）と `check` の連鎖は変えていない。
- コマンドリファレンスの index の章に `index kata-column --check` の行と、`build --only index` が「型」の列も更新することの説明を足した。
- 単体テスト `tests/src/docs/index-command.test.ts` で警告の文と `--check` では警告が出ないことを確かめる。

### 5.1. CHANGELOG に書く事項

- 区分: 非推奨（Deprecated）
- 文案: `specdojo index kata-column` の `--check` なしの実行を非推奨にし、標準エラーへ警告を出すようにしました。「型」の列は `specdojo build --only index` で更新します。`--check` は鮮度の検査として残します（PJR-53TK）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]
- 派生元: PJR-DWN5
