---
specdojo:
  id: prj-0001:pjr-g67a-vscode-tests-into-extension
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-07T03:38:02Z"
  due_on: "2026-12-08"
  conclusion: 拡張のテスト 3 件を Node のテストへ書き直して packages/vscode-specdojo/test/ へ移し、chat と doc-index の fixture の写しを拡張の中に置いた。写しのずれは root の tests/repo/vscode-fixture-sync.test.ts で確かめる。拡張の LICENSE の年をそろえた。root の tests/packages/vscode-specdojo/ は無くなり、S3PZ の作業 14 は拡張のディレクトリを写すだけになった
  derived_from:
    - PJR-BNMA
---

# PJR-G67A 拡張のテストを拡張の中で動く形にする

## 1. 概要

PJR-BNMA（sol の再監査）の SOL-01 と、PJR-6MVW の NEW-04 への対応。root の `tests/packages/vscode-specdojo/` の拡張のテスト 3 件（`chat`・`markdown-table`・`doc-index-contract`）は Vitest で書かれ、`tests/helpers/chat-renderer-suite.ts` は `packages/docs-site` の依存（`markdown-it`・`@vue/compiler-dom`）を相対パスで読む。一方、拡張の `npm test` は Node のテストの仕組みで `test/` だけを対象にする。PJR-S3PZ の作業 14 で写すだけでは動かないため、移す前に拡張の中で動く形にする。

## 2. 入力

- 利用者が 2026-12-07 に、移す前に直す項目として起票を承認した（担当 DEV・期限 12/8）

## 3. 完了条件

1. 拡張のテスト 3 件を `packages/vscode-specdojo/test/` へ移し、拡張の `npm test` の中で動く形にする。Node のテストへ書き直すか、拡張に Vitest を足すかを選び、理由を個票の対応結果に書く。root の `tests/packages/vscode-specdojo/` は空になる。
2. 移したテストは `packages/docs-site` を相対パスで読まない。chat の描画の一致は、PJR-AV74 で作った期待出力の fixture（`tests/fixtures/chat/renderer-parity.json`）の写しを拡張の中に置き、拡張がそれと一致することで確かめる。docs-site 側のテスト（root の `tests/packages/docs-site/chat.test.ts`）は今の fixture と一致することを確かめ続ける。2 つの写しがずれないことを root のテストで確かめる。
3. `doc-index-contract` のテストは、拡張が読むキーの fixture（`tests/fixtures/doc-index/extension-read-keys.json`）の写しを拡張の中に置き、拡張のソースと突き合わせる。CLI 側の schema との突き合わせは root に残す。2 つの写しがずれないことを root のテストで確かめる。
4. 拡張の `package.json` の依存や scripts を変える必要があれば、変える内容（パッケージ名と版、scripts）を個票の対応結果と報告の `handoff` に正確に書く。executor は `packages/*/package.json` を書き換えられないため、オーケストレーターが反映して `npm install` し、再開する。
5. `packages/vscode-specdojo/LICENSE` の著作権の年を `2025-2026` にそろえる（NEW-04）。
6. 拡張の中で `npm run compile`・`npm test`（移した 3 件を含む件数を対応結果に書く）・`npm run lint`・`npm run format:check` が通る。root の `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。
7. PJR-S3PZ の作業 14（拡張のテストを `specdojo-vscode` へ移す段）は、この項目で拡張の中へ移した後は「`packages/vscode-specdojo/` をそのまま写す」だけで済む。そのことを対応結果に書く（作業表の更新はオーケストレーターが行う）。

8. 2 回目: リポジトリを分けた下書き（`specdojo-cli` に `packages/vscode-specdojo` が無い形）で、`tests/repo/vscode-fixture-sync.test.ts` の 2 件が `ENOENT`（`packages/vscode-specdojo/test/fixtures/...` が無い）で落ちた。分けた後も `specdojo-cli` の `npm run test:unit` が通るようにする。拡張のディレクトリが無いときは、このテストを飛ばす（飛ばす理由をテストの名前か `it.skipIf` の条件で読めるようにする）。分けた後に 2 つの写しのずれをどこで確かめるか（例: 拡張の CI で `specdojo-cli` の fixture を取得して比べる、どちらかを正本にして片方を消す）の案を、個票の対応結果に書く。
9. 2 回目: 拡張のディレクトリがある今のリポジトリでは、このテストは今までどおり流れて通る。`npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                                         | 担当 | 状態 | メモ                                                                                                                                                                                               |
| --- | ------------------------------------------------------------ | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 拡張のテスト 3 件を Node のテストへ書き直して `test/` へ移す | DEV  | done | `chat`・`markdown-table`・`doc-index-contract`。root の `tests/packages/vscode-specdojo/` は空                                                                                                     |
| 2   | fixture の写しを拡張へ置き、root に写しの一致テストを足す    | DEV  | done | `tests/repo/vscode-fixture-sync.test.ts`                                                                                                                                                           |
| 3   | `LICENSE` の年を `2025-2026` にそろえる                      | DEV  | done | NEW-04                                                                                                                                                                                             |
| 4   | 拡張の `compile`・`test`・`lint`・`format:check` を実行する  | DEV  | done | オーケストレーターが worktree で実行し、`compile` 終了コード 0、`test` は tsc の後に `node --test` 41 件すべて通過（既存 16 件と移した 25 件）、`lint` 終了コード 0、`format:check` 通過を確認した |

## 5. 対応結果

- 選択: Node のテストへの書き直し。理由は、拡張の `npm test` が既に Node のテストの仕組みで、依存を足さずに済み、拡張の `package.json` を変える必要がないため。Vitest を足すと依存と scripts が増える。
- 移したテストは `test/chat.test.ts`・`test/markdown-table.test.ts`・`test/doc-index-contract.test.ts`。`packages/docs-site` は読まない。`markdown-it` は使わず、fence の差し替えは最小の代役オブジェクトで確かめる。Vue のコンパイラを通す確認（`@vue/compiler-dom`）は docs-site の描画に固有のため、root の `tests/packages/docs-site/chat.test.ts`（共通の `tests/helpers/chat-renderer-suite.ts`）に残した。
- fixture の写しは `packages/vscode-specdojo/test/fixtures/chat/renderer-parity.json` と `.../doc-index/extension-read-keys.json`。2 つの `description` を、新しいテストの場所に合わせて両方同じ文面に直した。root の `tests/repo/vscode-fixture-sync.test.ts` が、写しと root の fixture がバイト一致することを確かめる。CLI 側の schema との突き合わせ（`tests/src/docs/doc-index-schema.test.ts`）は root に残る。
- `vitest.unit.config.ts` の Windows 除外一覧から、移した `tests/packages/vscode-specdojo/chat.test.ts` を外した。
- 拡張の `package.json` の依存と scripts は変更不要（Node のテストで `tsconfig.test.json` が `test/` を対象にする）。
- `LICENSE` の著作権の年を `2025-2026` にした。
- 拡張の `npm test` の件数: 実行できず未確認。移した 3 件のほか既存の `repo-path.test.ts` が対象。
- PJR-S3PZ の作業 14: 拡張のテストと fixture の写しはすべて `packages/vscode-specdojo/` の中にあるため、`packages/vscode-specdojo/` をそのまま写すだけで済む。作業表の更新はオーケストレーターが行う。
- 2 回目（完了条件 8・9）: `tests/repo/vscode-fixture-sync.test.ts` に `describe.skipIf(!hasExtension)` を足した。`packages/vscode-specdojo/test/fixtures` が無いリポジトリ（分けた後の `specdojo-cli`）では、テスト名「skipped when packages/vscode-specdojo is absent」のとおり飛ばす。拡張がある今のリポジトリでは今までどおり 2 件が流れる。
- 分けた後のずれの確かめ方（案）: `specdojo-cli` の fixture を正本にし、拡張側の CI で `specdojo-cli` の該当 fixture 2 件を取得して拡張の写しとバイト比較する。取得が重ければ、拡張の写しを消して CI で取得したものを読む形にして写しを無くす案もある。判断はオーケストレーターに委ねる。
- 残課題: 拡張の `compile`・`test`・`lint`・`format:check` が未実行（executor の sandbox で承認されなかった）。root の `typecheck`・`lint:ts`・`test:unit` は親の検証で確かめる。

## 6. 関連ドキュメント

- `prj-0001:pjr-index`
