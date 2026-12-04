---
specdojo:
  id: prj-0001:pjr-x0td-restore-antigravity-provider
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-04T10:51:10Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: test-unit"
  derived_from:
    - PJR-HB6X
---

# PJR-X0TD Antigravity（agy）の対応を戻す

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 利用者の決定（2026-12-04、PJR-HB6X）: SpecDojo から改変していない agy を利用者自身のログインで起動する対応を戻し、prj-0001 の antigravity の agent の設定を再び有効にする
- 0.10.0 で agy の対応を外した commit は f1071c571d（PJR-N6FQ）、prj-0001 の名簿・設定・起動のスクリプトを消した commit は c811d4c742
- 外した後に、config scaffold と exec scaffold の --global は外した（PJR-1J3X）。--global は agy の user-level の設定のための指定だった

## 3. 完了条件

- f1071c571d（PJR-N6FQ）で外した agy の対応を、今のコードに合わせて戻す。対象は provider の実装（セッションの管理・limit の検出など）、`agent launch`・`orchestrator launch`・`init`・`config scaffold --provider antigravity`、配る雛形（`templates/antigravity/` と名簿・exec-defaults の雛形）、Dev Container の雛形、schema の enum、テスト、利用者向けの文書。外した後に変わったコード（C67R の `config scaffold`、1J3X の `--global` の扱い、ZXC8 の run のディレクトリ名など）に合わせ、古い形をそのまま戻さない。
- `--global`（user-level の設定の生成）は戻さない。agy もリポジトリの設定だけを作る。user-level の設定が要る場合の手動の手順を文書に書く。
- 名簿に provider が `antigravity` の member があるとエラーにする検査（`src/shared/specdojo-config.ts` の REMOVED_ANTIGRAVITY_PROVIDER）を外す。
- 文書と雛形の説明は、今の Antigravity の FAQ（<https://antigravity.google/docs/faq>）に合わせる。許されている使い方（改変していない `agy -p` を利用者自身のログインで使う、ほかの harness から tool や subagent として呼ぶ）と、禁じられている使い方（資格情報を第三者のソフトで直接使う、runtime の改変・迂回、共有・転売）を書く。README の 0.10.0 の agy の注意も今の扱いに直す。
- prj-0001 の名簿（`.specdojo/agent-members.yaml`）・`.specdojo/exec-defaults.yaml`・起動のスクリプト（c811d4c742 で消したもの）は保護された設定のため変えない。戻す変更の案（全文か差分）を個票の対応結果に書く（反映は利用者の承認のもとでオーケストレーターが行う）。
- 単体テストで、agy の起動の argv、雛形の生成、名簿の antigravity の member が受け付けられることを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md`・`npm run validate:schema` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
