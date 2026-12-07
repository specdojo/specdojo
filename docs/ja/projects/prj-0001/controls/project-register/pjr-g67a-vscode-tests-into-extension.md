---
specdojo:
  id: prj-0001:pjr-g67a-vscode-tests-into-extension
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-07T03:38:02Z"
  due_on: "2026-12-08"
  block_reason: "executor reported incomplete: 拡張のテスト 3 件を Node のテストへ書き直して拡張の test/ へ移し、fixture の写し、root の写し一致テスト、LICENSE の年、個票の更新まで完了した。拡張の compile・test・lint・format:check は sandbox で npm の実行が承認されず未実行のため、完了とはしない。"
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

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
