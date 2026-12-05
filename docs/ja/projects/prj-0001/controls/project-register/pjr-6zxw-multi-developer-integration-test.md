---
specdojo:
  id: prj-0001:pjr-6zxw-multi-developer-integration-test
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T02:40:57Z"
  due_on: "2026-12-17"
---

# PJR-6ZXW 複数人での開発を、2 つの clone を使う統合テストで自動で確かめる

## 1. 概要

2 人の開発者が別の clone から同じ project を並行して扱う場面（並行の記帳、claim の取り合い、develop への push の競合、1 つの役割の member の claim）を、bare の remote と 2 つの clone で再現する統合テストにする。実際の Windows の端末での試しは、手順の表にして別に行う

## 2. 入力

- 利用者の判断（2026-12-05）: 別の Windows の端末で specdojo を clone し、同じ GitHub のアカウントのまま、名簿に足した協力者 collab-a（prj-0001 は BA、prj-0002 は BA・DEV・UX）で複数人での開発を試す。試験の todo は担当 DEV、期限 12/17。試験は vitest などで自動化できないかを検討する
- オーケストレーターの調べ（2026-12-05）: 端末の中のロック（登録簿の lifecycle、統合の待ち合わせ）は別の端末には効かず、端末をまたぐ記帳は専用ブランチへの push と rebase で整合させる。member の roles は権限ではなく、schedule の claim と自動選択の振り分け（src/exec/core.ts の resolveClaimOwner、src/exec/commands.ts の ownerCandidates）に使われ、1 つの役割の member と複数の役割の member で処理が分かれる。登録簿の記帳（--by）は役割を確かめない。routine の状態は端末ごとに持つため、2 台で cron を動かすと二重に流れる
- 既存の統合テスト: `tests/src/register/register-branch*.integration.test.ts`・sync-branches.integration.test.ts は bare の remote を使い、別の clone が push した後の rebase（register-branch.integration.test.ts の「rebases a runner response after another clone pushes between its pull and push」）などを確かめている。guarded-push.integration.test.ts もある。2 人の開発者の一連の流れを通すテストはない
- GitHub の権限・branch protection・PR の承認は、同じアカウントでは試せない（PJR-CJQM の範囲）。この項目では扱わない

## 3. 完了条件

- bare の remote と 2 つの clone（開発者 A・B）を一時ディレクトリに作り、それぞれから specdojo の CLI を起動する統合テスト（`*.integration.test.ts`）を作る。登録簿の専用ブランチ（`sync`）を有効にした設定で、次の場面を確かめる。
  - A と B が同時に起票・状態遷移をしても、専用ブランチへの push と rebase で両方の記帳が残り、ID が重ならない。後から push した側が止まった場合は、案内どおりの操作で直る。
  - A と B が同じ schedule のタスクを claim したとき、後の側が正しく止まる（実行イベントの専用ブランチを通した取り合い）。
  - A と B が develop に並行して push したとき、後の側の `guarded-push` が fast-forward でないとして止まり、取り込んでから送り直せる。
  - 1 つの役割（BA）だけを持つ member の claim と自動選択が、BA のタスクだけを選び、claim の記録の担当が BA になる。複数の役割の member（今の indie）の振る舞いは変わらない。
- 見つかった不具合は、この項目で直せる小さなものは直し、大きなものは個票の対応結果に書いて別の項目にする案を書く。
- 実際の Windows の端末で確かめる項目（導入、Git Bash での記帳と `exec run`、Windows 側で routine を起動しないこと、agent のサインイン）を、自動のテストで確かめた範囲と分けて、手順の表として個票の対応結果に書く。手順は利用者が別の端末で行う。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証（統合テストを含む）を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（テストだけなら「なし」）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
