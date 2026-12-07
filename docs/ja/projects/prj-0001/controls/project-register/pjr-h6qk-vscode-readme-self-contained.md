---
specdojo:
  id: prj-0001:pjr-h6qk-vscode-readme-self-contained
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
  registered_at: "2026-12-07T22:47:13Z"
  due_on: "2026-12-09"
  derived_from:
    - PJR-4KJE
---

# PJR-H6QK 拡張の README を拡張のディレクトリの中で完結する手順にする

## 1. 概要

PJR-4KJE（移す前の下書きの監査）の No.8 の一部（Fable AUD-08・sol AUD-12）への対応。拡張の `packages/vscode-specdojo/README.md` の導入の手順が「リポジトリのルートから `npm --prefix packages/vscode-specdojo ci`」のままで、分けた後の `specdojo-vscode` では動かない。拡張のディレクトリの中で完結する手順にすれば、今のリポジトリでも分けた後でも正しい。

## 2. 入力

- 利用者が 2026-12-08 に、監査の指摘のうち今の develop で直すもの（A）として起票を承認した（担当 DEV・期限 12/9）

## 3. 完了条件

1. `packages/vscode-specdojo/README.md` の導入・開発・パッケージの手順を、拡張のディレクトリ（分けた後の `specdojo-vscode` のルート）で完結する形にする（`npm ci` → `npm run compile` → `npm test` → `npm run package` → VSIX の導入）。今のリポジトリで使う場合は「`packages/vscode-specdojo` に移ってから」と 1 行添える。
2. `npx vsce package` の記述を `npm run package` にそろえる。GitHub で読めない wikilink は、文書サイトの URL か本文の説明に替える（文書サイトの URL は `https://docs.specdojo.org/` とし、移す前は今の URL でも読めることを書く必要は無い）。
3. Node と VS Code の必要な版を書く（`package.json` の `engines` に合わせる）。
4. `packages/vscode-specdojo/package.json` の VSIX 名が `0.1.0` に決め打ちの scripts（`reinstall`・`rebuild`）は、版を読む形にする案を個票の対応結果と報告の `handoff` に書く（`packages/*/package.json` は executor が編集できないため、反映はオーケストレーターが行う）。
5. `docs/ja/specdojo/guides/docs-editing-guide.md` の拡張の導入の記述（47 行目付近）も、同じく拡張のディレクトリで完結する形にそろえる。
6. `npm run lint:md` が通る。拡張の `npm run format:check` が通る（流せなければ親の検証かオーケストレーターが確かめると書く）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
