---
specdojo:
  id: prj-0001:pjr-geze-agy-session-windows-paths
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
  registered_at: "2026-12-04T22:55:14Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: lint-ts"
---

# PJR-GEZE agy のセッションの設定を Windows のパスで正しく組み立て、テストを Windows で通す

## 1. 概要

Windows の CI で antigravity-session と orchestrator の agy のテスト 9 件が、POSIX のパスを期待して落ちる。実装が Windows で agy に渡す許可・deny の形を確かめて直す

## 2. 入力

- 利用者の判断（2026-12-05）: Windows の CI の失敗を直す todo を起票して流す。担当は DEV、期限は 12/17
- GitHub Actions の Onboarding（run 47440355872、develop の 0b1bc16e81）で、windows-git-bash の npm run test:unit が失敗した。失敗は tests/src/exec/antigravity-session.test.ts の 8 件と tests/src/commands/orchestrator.test.ts の 1 件（launches agy with one session profile and read-only references）で、ほかの 5041 件は通った。macOS と Linux の job は通った
- 失敗の例: 期待値の `write_file(C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-agy-session-xxxx/package.json)` が deny に無い。args に /product が 1 つあることを期待したが 0 だった。テストは /product や ${cwd}/package.json の POSIX のパスで期待値を組み立てている
- 12/4 に Windows の test:unit の continue-on-error を外して必須にした（feature/prj-0001/windows-unit-required）ため、失敗が CI の失敗として出るようになった

## 3. 完了条件

- `src/exec/antigravity-session.ts` などが Windows のパス（ドライブ文字・`\` の区切り）を受けたときに、agy に渡す許可・deny の指定（`write_file(...)`・`read_file(...)` の対象のパス、作業の場所の一覧の引数）の形を確かめ、個票の対応結果に、入力のパスと組み立てた指定の例を表で書く。
- Windows の agy が許可・deny の指定でどの区切りとドライブ文字の書き方を照合するかを、agy の公開の文書などの根拠で確かめて書く。確かめられない場合は `_UNDECIDED_` とし、どの形にそろえたかと理由を書く。同じ場所を指す区切りの違いで deny をすり抜けないようにする。
- 実装が Windows で誤った形を組み立てていれば直す。POSIX での組み立ての結果は変えない（今の Linux・macOS のテストが変えずに通る）。
- 2 つのテストファイルの期待値を、実装と同じ規則（`node:path` などを使い、文字列の `/` の連結にしない）で組み立て、Windows と POSIX のどちらでも通る形にする。Windows でしか起きない形を確かめるテストは、パスの関数を差し替えるなどして Linux の上でも確かめる。テストを Windows で飛ばして済ませない。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。Windows の CI の onboarding が通ることは、統合の後にオーケストレーターが確かめる。
- 保護された設定（`templates/antigravity/` の配る設定を除く `.specdojo/`・`.github/workflows` など）を変える必要があれば、案を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
