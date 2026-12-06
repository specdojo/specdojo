---
specdojo:
  id: prj-0001:pjr-t9zs-docs-lint-subcommands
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
  registered_at: "2026-12-06T22:50:36Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-06T23:25:38Z"
  conclusion: specdojo-docs-lint に changed・mermaid・d2 のサブコマンドを足し、tools/lint-*.mjs は自分の置き場から docs-lint を呼ぶ薄い入口にした。mermaid は mermaid 12.3.0 の parse だけで検査し、ブラウザ・docs-site に依存しない。D2_VERSION と mermaid の版の一致はテストで確かめる。specdojo-specdojo 側は scripts から specdojo-docs-lint を直接呼ぶ案を個票に書いた
  derived_from:
    - PJR-AV74
---

# PJR-T9ZS 文書の検査（変わった文書・mermaid・d2）をパッケージのコマンドにする

## 1. 概要

PJR-AV74（B1）で見つかった BRK-03 の残り。`tools/lint-changed.mjs`・`tools/lint-mermaid.mjs`・`tools/lint-d2.mjs` が `packages/docs-lint`・`packages/docs-site` を相対パスで読むため、分けた後の `specdojo-specdojo` で変わった文書と図の検査が動かない。移す前に、これらをパッケージのコマンドとして呼べるようにする。

## 2. 入力

- 利用者が 2026-12-07 に、移した後ではなく移す前に行うことを承認した（担当 DEV・期限 12/8、実行は sonnet、代わりは opus）
- npm への公開は移す日の v0.15.0 の公開に含める

## 3. 完了条件

1. 3 つの検査（今の `tools/lint-changed.mjs`・`tools/lint-mermaid.mjs`・`tools/lint-d2.mjs`）を `@specdojo/docs-lint` の bin のサブコマンドにする。mermaid は `mermaid` パッケージ（`docs-site` の `@mermaid-js/mermaid-cli` が使うのと同じ版に固定）の `parse` だけで検査し、puppeteer・Chromium・`@specdojo/docs-site` に依存しない。d2 は `d2` コマンドを呼ぶ。`docs-site` は `docs-lint` に依存させない（別々に公開するため）。期待する d2 の版（`D2_VERSION`）は両方のパッケージに置き、mermaid の版と d2 の版が `docs-site` とそろっていることを確かめるテストを置く。`docs-lint` の `package.json` の依存（`mermaid` `12.3.0`・`markdown-it`）はオーケストレーターが反映済み。
2. サブコマンドの実装は、リポジトリの相対パス（`packages/...`・`../packages/...`）を読まず、パッケージの中か、パッケージの依存から解決する。パッケージの `files` と `exports`（または `bin`）に必要なものが入っていることを `npm pack --dry-run` で確かめる。
3. `tools/lint-*.mjs` は新しいサブコマンドを呼ぶ薄い入口に変わり、今のリポジトリでの検査の結果（対象のファイルと、通る・落ちるの判定）は変わらない。`packages/docs-lint/package.json`・`packages/docs-site/package.json` は必要なら直してよい。root の `package.json` の scripts を変える必要があれば、案を個票の対応結果と報告の `handoff` に書く（root の `package.json` は直接変えない）。
4. 単体テストで、サブコマンドの引数の扱い・対象の選び方・失敗時の終了コードを確かめる。
5. PJR-AV74 の対応結果「設定の案」のうち、`parent_validations` と `specdojo-specdojo` 側の `tools/lint-*.mjs` の代わりの案を、新しいサブコマンドを使う形に書き直した案を、この個票の対応結果に書く。
6. パッケージの README（または該当ガイド）にサブコマンドの使い方を書く。
7. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                                          | 担当 | 状態 | メモ                                                                                                                            |
| --- | ------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------- |
| 1   | サブコマンドの実装を `packages/docs-lint/src` へ置く          | DEV  | done | `changed`・`mermaid`・`d2` を bin に追加                                                                                        |
| 2   | `packages/*/package.json` の依存・`exports` の更新            | DEV  | done | オーケストレーターが `mermaid` 12.3.0・`markdown-it` を反映済み。docs-site は docs-lint に依存させず、`D2_VERSION` は両方に置く |
| 3   | `tools/lint-*.mjs` を薄い入口へ、テスト・README・設定案の記述 | DEV  | done | 入口・テスト・README・設定案を実施。sandbox では `npm install` が拒否され、mermaid を実行するテストは親の検証で確かめる         |

## 5. 対応結果

- `tools/lint-changed.mjs`・`lint-mermaid.mjs`・`lint-d2.mjs` を、`specdojo-docs-lint` の `changed`・`mermaid`・`d2` を呼ぶ薄い入口に変えた。`tools/glob-markdown-files.mjs`・`mermaid-parse-worker.mjs`・`mermaid-parse-loader.mjs` は docs-lint 側へ移ったので削除した。
- テストの参照先を新しい場所へ直し、単体テスト `tests/packages/docs-lint/docs-lint-subcommands.test.ts` を置いた（引数・対象の選び方・終了コード、`D2_VERSION` の一致、mermaid の版が docs-site の解決版と一致）。
- `npm pack ./packages/docs-lint --dry-run` で、サブコマンドの実装と型宣言が `src` として入ることを確かめた。サブコマンドは bin から使うため `exports` は足さない。
- README にサブコマンドの使い方を書いた。
- mermaid の parse には描画用の設定を渡さない。`packages/docs-lint/src/mermaid-config.json`（`{}` の仮置き）は使わなくなったが、権限で削除できなかったため手で消す。

### 5.1. 設定の案（PJR-AV74 の書き直し）

- `pipeline.parent_validations` の検査は、`specdojo-specdojo` 側の scripts（`lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`）が `specdojo-docs-lint changed md`・`changed fm`・`mermaid`・`d2` を呼ぶ形に対応づける。
- `specdojo-specdojo` 側に `tools/lint-*.mjs` は置かず、scripts から `specdojo-docs-lint` を直接呼ぶ。
- root の `package.json` の scripts も同じく直接呼ぶ案とし、この task では変えない。

## 6. 関連ドキュメント

- 派生元は PJR-AV74（B1）。
