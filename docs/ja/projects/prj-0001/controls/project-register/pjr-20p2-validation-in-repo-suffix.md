---
specdojo:
  id: prj-0001:pjr-20p2-validation-in-repo-suffix
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-07T23:31:33Z"
  due_on: "2026-12-09"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
