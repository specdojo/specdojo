---
specdojo:
  id: prj-0001:pjr-t1q7-parent-validation-unit-related
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-01T21:37:29Z"
  due_on: "2026-12-10"
  commit_type: chore
  commit_scope: exec
---

# PJR-T1Q7 親の検証の test-unit を関係するテストだけにし、図の lint を文書を変えた run だけにする

## 1. 概要

exec-defaults.yaml の parent_validations で test-unit に related を付け、lint-mermaid・lint-d2 に paths を付けて、コードを変えた run の親の検証を短くする

## 2. 入力

- 2026-12-02 の実測で、コードを変えた run の親の検証は約 230 秒（test-integration 140・test-unit 47・lint-ts 13・lint-mermaid 11・typecheck 8 秒）。文書だけの run は 12〜15 秒
- test-integration は related で 62 ファイル中 37 ファイルに絞れている。test-unit は related を付けていない（runner は test-unit の related に対応済み）
- lint-mermaid・lint-d2 は既定で `docs/**/*.md` を見るが、paths が無いのでコードだけの run でも流れる
- 2026-12-02 に利用者が推奨の案（A・D）で進めることを決めた。exec-defaults.yaml は保護された設定のため、オーケストレーターが feature ブランチで案を示し、承認を得て反映する

## 3. 完了条件

- `.specdojo/exec-defaults.yaml` の `parent_validations` で、test-unit に `related: true` を付ける。
- lint-mermaid と lint-d2 に、Markdown の文書・lint の道具・docs-site の図の処理を変えたときだけ流れる `paths` を付ける。
- 変更は利用者の承認のもとで feature ブランチに commit し、develop へ取り込む。
- 取り込んだ後に、コードを変える run（`exec smoke` など）を 1 回流し、test-unit が related で絞られることと、lint-mermaid・lint-d2 が流れないことを、親の検証の記録で確かめる。前後の秒数を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
