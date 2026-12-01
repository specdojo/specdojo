---
specdojo:
  id: prj-0001:pjr-n4r1-parent-validation-integration-speed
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
  registered_at: "2026-12-01T21:37:31Z"
  due_on: "2026-12-10"
  commit_type: perf
  commit_scope: exec
---

# PJR-N4R1 親の検証の test-integration を短くする（関係するテストの選び方と遅いテストの調査）

## 1. 概要

related で 62 ファイル中 37 ファイルが選ばれ 140 秒かかる test-integration について、選ばれる理由と遅いテストを調べ、危険の小さい直しを入れる

## 2. 入力

- 2026-12-02 の実測で、コードを変えた run の test-integration は約 140 秒。related の選び方で 62 ファイル中 37 ファイル（3Z3D の run）が選ばれていた
- 共通のモジュールを多くのテストが import しているため、選び方が広くなっているとみられる（確かめていない）
- 2026-12-02 に利用者が推奨の案（B を調査の todo として流す）で進めることを決めた

## 3. 完了条件

- 統合テストのファイルごとの所要時間を測り、遅い順の上位を個票の対応結果に表で書く（ファイル・秒・遅い理由の見立て）。
- 関係するテストの選び方（`src/exec/related-tests.ts`）で、変えたファイルからどの経路で多くのテストが選ばれるかを、代表の変更（runner の 1 ファイル、`src/shared` の 1 ファイル）で調べて書く。
- 調べた結果から、危険の小さい直しを入れる。例: 型だけの import を依存として数えない、遅いテストの準備（git のリポジトリの作成など）を共有する。テストを消したり、確かめる範囲を狭めたりはしない。どれを入れたか、入れなかった案とその理由を個票の対応結果に書く。
- 直しの前後で、代表の変更での選ばれるファイルの数と、test-integration の秒数を個票の対応結果に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
