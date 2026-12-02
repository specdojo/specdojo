---
specdojo:
  id: prj-0001:pjr-xcxw-scope-ignore-branch-and-code-words
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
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

- `src/exec/run/change-scope.ts` の本文からの範囲の推定で、バッククォートの中の語が git の ref（ローカルのブランチ・remote の追跡ブランチ・タグ）の名前に一致するときは、範囲に入れない。ref の確かめが git の失敗で使えないときは、これまでどおり範囲に入れる。
- ルートの `名前.拡張子` の形（`/` を含まない語）は、ファイルが実在するか、拡張子が既知のもの（よく使うソース・文書・設定の拡張子。一覧は実装で決め、理由を個票の対応結果に書く）のときだけ範囲に入れる。`it.fails`・`vi.mock` のようなコードの語は範囲に入れない。
- `targets`・`target_path` から求める範囲と、glob・`/` を含むパスの扱いは変えない。
- 単体テストで、ブランチ名・タグ名・`it.fails` が範囲に入らないこと、実在するルートのファイルと既知の拡張子のファイルが入ること、ref の確かめが使えないときに今までどおり入ることを確かめる。
- exec 運用ガイドの「変更範囲が重なる項目の順番待ち」の範囲の推定の説明を、振る舞いに合わせて直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
