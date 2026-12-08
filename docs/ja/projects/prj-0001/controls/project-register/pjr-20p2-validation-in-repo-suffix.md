---
specdojo:
  id: prj-0001:pjr-20p2-validation-in-repo-suffix
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-07T23:31:33Z"
  due_on: "2026-12-09"
  completed_at: "2026-12-08T03:04:47Z"
  conclusion: plan の表示（parentValidationDisplayCommands）と runner の照合（productRepoCommand）を formatRepoSuffixedCommand・parseRepoSuffixedCommand で結び付け、末尾の (in `<repo>`) を repos の宣言のリポジトリのコマンドとして解釈するようにした
  derived_from:
    - PJR-S3PZ
---

# PJR-20P2 runner が (in `<repo>`) の形の検証を解釈するようにする

## 1. 概要

S3PZ の分けた下書き（staging8、手元だけ）で `exec run` を試したときに見つかった不具合。plan は、`repos` のリポジトリに割り当てた親の検証を `npm run lint:md:changed (in cli)` の形で表示する（`src/exec/parent-validation.ts` の `parentValidationDisplayCommands`）。executor がこの形のまま `not_run`（親が流す）と報告すると、runner の `src/exec/reporter.ts` の `productRepoCommand` が `(in <repo>)` を解釈できず、cli で親の検証が通っていても「executor validation failed or not run: npm run lint:md:changed (in cli)」で止まる。分けた後は、cli を変える run が executor の書き方しだいで止まる。

## 2. 入力

- S3PZ の分けた下書き（staging8）の exec run で見つけた。利用者の『進めてください』（12/8）の範囲で、移す前に直す項目として起票した

## 3. 完了条件

1. runner の検証の照合（`productRepoCommand` か `normalizeValidationCommand` のあたり）が、末尾の `(in <repo>)`（plan が表示する形）を、`repos` に宣言したリポジトリのコマンドとして解釈する。`npm --prefix` の形や `<repo>:` の形など、今の解釈は変えない。宣言の無い repo 名は今までどおり project のコマンドとして扱うか、原因の分かる扱いにする。
2. 単体テストで、`npm run lint:md:changed (in cli)` を executor が `not_run` と報告し、runner が cli で同じ検査を通した場合に止まらないこと、runner の cli の検査が落ちた場合は止まることを確かめる。
3. 親の検証の表示の形（`(in <repo>)`）と、照合が受け付ける形が同じ場所の定数か関数で結び付いていることを確かめ、ずれないようにする（片方だけを変えるとテストが落ちる形）。
4. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。統合の後、オーケストレーターが分けた下書きで、cli を変える `exec run` が通ることを確かめる。

## 4. 作業内容

| No  | 作業                                                                               | 担当               | 状態 | メモ                                                              |
| --- | ---------------------------------------------------------------------------------- | ------------------ | ---- | ----------------------------------------------------------------- |
| 1   | `parent-validation.ts` に表示と解釈の対の関数を追加し、`productRepoCommand` で使う | DEV                | done | 表示 `formatRepoSuffixedCommand`、解釈 `parseRepoSuffixedCommand` |
| 2   | `reporter.test.ts` に通る・落ちる・往復の単体テストを追加                          | DEV                | done | 宣言の無い repo は従来どおり project のコマンド扱い               |
| 3   | 統合後に分けた下書きで cli を変える `exec run` を確かめる                          | オーケストレーター | open | executor は実行できない                                           |

## 5. 対応結果

- `src/exec/parent-validation.ts` に `formatRepoSuffixedCommand` / `parseRepoSuffixedCommand` を追加し、`parentValidationDisplayCommands` の表示が前者を使う。
- `src/exec/reporter.ts` の `productRepoCommand` が末尾の `(in <repo>)` を後者で解釈し、`repos` に宣言した repo のコマンドとして扱う。宣言の無い repo は project のコマンドのまま。`--prefix` と `<repo>:` の形は変更なし。
- `tests/src/exec/reporter.test.ts` に、cli 相当の repo で通る場合・runner が落とした場合に止まる場合・表示と解釈の往復のテストを追加した。
- 残課題: `npm test` の全件は親の検証で、統合後の分けた下書きでの `exec run` はオーケストレーターが確かめる。

## 6. 関連ドキュメント

- `PJR-S3PZ`（派生元）
