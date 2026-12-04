---
specdojo:
  id: prj-0001:pjr-1ezx-execution-business-data-dictionaries
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-04T23:52:01Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-NYHF
---

# PJR-1EZX 実行と定期実行の業務データ辞書 7 件を作る（cdsd-execution・stsd-routine-run の先行依存）

## 1. 概要

cdsd-execution が参照する業務データ辞書 7 件（bdd-exec-event・bdd-exec-state・bdd-exec-plan-result・bdd-exec-evidence・bdd-worktree-branch・bdd-routine-definition・bdd-job-run）を作り、stsd-routine-run の M-04 の先行依存を解く

## 2. 入力

- 利用者の判断（2026-12-05）: NYHF は案 B とし、辞書の作成が要るものを 1 件、判断の案が要るものを 1 件の todo にまとめる。担当は BA、期限は 12/17
- cdsd-execution（draft）は業務データ辞書 7 件の作成が残る。stsd-routine-run（draft）の M-04 は、未作成の bdd-routine-definition が先行依存であることが残る（M-01〜M-03 は PJR-5G05 で決定済み）
- 2026-12-05 時点で 7 件はどれも未作成。成果物カタログ dct-data-model-bdd.yaml に `local_id`・path（yaml）・rulebook（specdojo:bdd-rulebook）・`evidence_refs` が宣言済み

## 3. 完了条件

- 成果物カタログ `dct-data-model-bdd.yaml` の `bdd-exec-event`・`bdd-exec-state`・`bdd-exec-plan-result`・`bdd-exec-evidence`・`bdd-worktree-branch`・`bdd-routine-definition`・`bdd-job-run` の 7 件を、カタログの `path` と `rulebook`（`specdojo:bdd-rulebook`）に従って作る。frontmatter の `status` は `draft` とする。
- 各辞書のエンティティ・属性は、カタログの `evidence_refs` の実装（`src/`）と、正本の schema（`docs/specdojo/schemas/v1/`）の今の形から書き、根拠のファイルを辞書に書く。実装と schema が食い違う場合は合わせず、`_UNDECIDED_` として判断に要る点を書く。
- `cdsd-execution` と `stsd-routine-run` の、これらの辞書が未作成であることを述べた記述と M-04 を、作った辞書を参照する形に直す。M-04 は、辞書と本書を照合した結果で解けるものは解き、残るものは理由を書く。両文書の `status` は変えない。
- 作業を終える前に `npm run -s lint:md`・`npm run validate:schema` を通し、親の検証を通す。`target_format` が yaml の辞書は、schema があれば `npm run validate:schema:file` で確かめる。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
