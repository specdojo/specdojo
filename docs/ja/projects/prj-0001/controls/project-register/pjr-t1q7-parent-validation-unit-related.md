---
specdojo:
  id: prj-0001:pjr-t1q7-parent-validation-unit-related
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-01T21:37:29Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T10:21:34Z"
  conclusion: test-unit は related で絞り込み（47 秒→2 秒）、図の lint は図のある置き場だけに絞った。smoke の run で図の lint が飛ばされることを確かめた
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

| No  | 作業                                                            | 担当                  | 状態 | メモ                          |
| --- | --------------------------------------------------------------- | --------------------- | ---- | ----------------------------- |
| 1   | 親の検証の時間と変更の種類を調べ、`paths`・`related` の案を作る | specdojo-orchestrator | done | 対応結果の 5.1・5.2           |
| 2   | test-unit の `related` と図の lint の `paths` を反映する        | specdojo-orchestrator | done | f9517a1d3c・b811faf8f2        |
| 3   | 実際の run で効き目を確かめる                                   | specdojo-orchestrator | done | PJR-PCBA の run・smoke の run |

## 5. 対応結果

### 5.1. 反映（2026-12-02）

- `feature/prj-0001/parent-validation-speed` で `.specdojo/exec-defaults.yaml` を変え（commit f9517a1d3c）、develop へ `--no-ff` で取り込んだ。test-unit に `related: true`、lint-mermaid・lint-d2 に `paths`（`docs/**/*.md`・lint の道具・`packages/docs-site/**`）を付けた。

### 5.2. 効き目の確かめ

- test-unit: PJR-PCBA の run で「291 中 9 ファイル」に絞られ、47 秒から 2 秒になった。PJR-MR0N の run（テストのファイルだけを変えた）では、関係する単体テストが無く 46 秒の全件に戻った（判定できないときは全件という既定の動き）。
- lint-mermaid・lint-d2: 効いていない。register の run は必ず自分の個票（`docs/ja/projects/<project-id>/controls/project-register/` の Markdown）を変えるため、`docs/**/*.md` に当たり、コードだけの run でも流れる（MR0N の run で 11 秒・3 秒）。

### 5.3. 直す案（2026-12-02 に承認）

lint-mermaid・lint-d2 の `paths` の `docs/**/*.md` を、図を含む文書の置き場に絞る。

```yaml
paths:
  [
    "docs/*/specdojo/**/*.md",
    "docs/*/product/**/*.md",
    "docs/*/sample-gcs-product/**/*.md",
    "docs/*/projects/*/0*/**/*.md",
    "tools/lint-mermaid.mjs",
    "tools/glob-markdown-files.mjs",
    "packages/docs-site/**",
  ]
```

- 登録簿・実行の記録（`controls/`・`execution/` など）を外し、プロジェクトの成果物（`010-` などの番号の付いた置き場）は残す。

### 5.4. 2 回目の反映（2026-12-02）

- 利用者の承認を受け、`feature/prj-0001/mermaid-paths` で上の案のとおり `paths` を変え（commit b811faf8f2）、develop へ `--no-ff` で取り込んだ（d2bfb39edf）。
- runner の判定の関数 `matchesParentValidationPaths` で、登録簿の個票と実行の記録が当たらず、specdojo・product・番号の付いた置き場の文書が当たることを確かめた。
- 確かめ（2026-12-02）: smoke の run（PJR-JSEY、個票だけを変える）で、lint-mermaid・lint-d2 が `skipped by change type` と記録された。直す前の同じ run では 11 秒・3 秒流れていた。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
