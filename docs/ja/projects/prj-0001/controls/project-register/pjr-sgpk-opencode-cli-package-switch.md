---
specdojo:
  id: prj-0001:pjr-sgpk-opencode-cli-package-switch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-04T10:33:33Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-G6Y7
---

# PJR-SGPK OpenCode の npm のパッケージを @opencode/cli へ切り替えられるか調べる

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- G6Y7 の executor の報告（2026-12-04）: OpenCode の公式手順（<https://opencode.ai/docs/>）の npm の導入は npm install -g @opencode/cli を案内している
- オーケストレーターの調べ（2026-12-04）: npm の版は @opencode/cli が 2.4.4、opencode-ai が 1.19.6。このリポジトリは opencode-ai を使っている（src/devcontainer/scaffold.ts の Dev Container の雛形、.devcontainer/post-create.sh、tests/src/devcontainer/scaffold.test.ts、入門ガイドの前提の表、運用の手順書 opr-agent-cli-update）。雛形のコードには、本リポジトリで設定を確かめている opencode の npm パッケージとして opencode-ai を使う、とある
- 利用者の判断（2026-12-04）: 切り替えを調べる todo を起票する。担当 DEV、期限 2026-12-31

## 3. 完了条件

- `@opencode/cli`（2 系）と `opencode-ai`（1 系）の関係（同じ製品の名前の変更か、別のものか）と、2 系で変わった点を、公式の情報（npm のページ・リリースノート・公式手順）で確かめて個票の対応結果に書く。確かめられない点は `_UNDECIDED_` とする。
- 今の opencode の agent の設定（`.specdojo/agent-members.yaml` の opencode の member、`exec-defaults.yaml` の `command_template`、配る `templates/opencode/` の設定）が 2 系の CLI で動くかを、起動のオプション・設定のファイルの形・権限の指定の点で照らし、表にする。実際に CLI を入れて試せる場合は、作業ツリーの外を変えない形で `--version` と最小の起動を試す。
- 切り替えるかの案（切り替える・今は切り替えない）と理由、切り替える場合に一緒に直すファイル（Dev Container の雛形・テスト・入門ガイドの前提の表と英語版・運用の手順書・doctor の案内）を書く。
- この項目ではコード・文書・設定を変えない（調べて案を書くだけ）。切り替えは利用者が案を見て決めた後に別の項目で行う。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
