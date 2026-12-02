---
specdojo:
  id: prj-0001:pjr-xcxw-scope-ignore-branch-and-code-words
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:53:28Z"
  due_on: "2026-12-10"
---

# PJR-XCXW 変更範囲の推定がブランチ名やコードの語をパスと読まないようにする

## 1. 概要

runner の変更範囲の推定（change-scope）は、個票のバッククォートの中のブランチ名（feature/prj-0001/foo）やコードの語（it.fails）をパスとして予約し、関係のない項目どうしを順番待ちにする。git の ref に一致する語と、実在せずよく使う拡張子でもないルートの名前.拡張子を範囲から外す

## 2. 入力

- 別のプロジェクト（v0.10.0）で、入力に書いたブランチ名と課題内容の it.fails により、関係のない項目が順番待ちになった（2026-12-02 の利用者の報告）
- 今の版でも同じく読まれることを、inferChangeScope に同じ文を渡して確かめた（バッククォートの中のブランチ名は project:feature/prj-0001/foo、it.fails は project:it.fails になる。バッククォート無しでは読まれない）

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
