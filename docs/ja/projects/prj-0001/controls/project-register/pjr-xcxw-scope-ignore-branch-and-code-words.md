---
specdojo:
  id: prj-0001:pjr-xcxw-scope-ignore-branch-and-code-words
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:53:28Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T12:27:39Z"
  conclusion: バッククォートの中の git の ref の名前と、実在せず既知の拡張子でもないルートの 名前.拡張子 を範囲から外した。inferChangeScope で it.fails・vi.mock・既存のブランチ名が外れ、本物のパスが残ることを確かめ、新しい版の runner の PJR-FKAA の run で範囲の推定と順番待ちが正しく働くことを確かめた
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

| No  | 作業                                                                                                                                  | 担当 | 状態 | メモ                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------- |
| 1   | `src/exec/run/change-scope.ts` のバッククォート内の語から、Git の ref 名と、実在せず既知の拡張子でもないルートの `名前.拡張子` を除く | DEV  | done | ref を一覧できないときは従来どおり範囲に入れる                                |
| 2   | 単体テスト・統合テストを追加する                                                                                                      | DEV  | done | `tests/src/exec/run/change-scope.test.ts`・`change-scope.integration.test.ts` |
| 3   | exec 運用ガイドの「変更範囲が重なる項目の順番待ち」を直す                                                                             | DEV  | done | -                                                                             |
| 4   | 型検査・ESLint・単体テスト・Markdown の検査を通す                                                                                     | DEV  | done | 親の runner が実行する検証で確かめる                                          |

## 5. 対応結果

- `src/exec/run/change-scope.ts` に `listGitRefNames` を足した。`git for-each-ref` で `refs/heads`・`refs/remotes`・`refs/tags` の短い名前を求め、remote の追跡ブランチは `origin/feature/x` と remote 名を除いた `feature/x` の両方を一致の対象にする。バッククォート内の語が一致すると範囲に入れない。git が失敗したとき（repo でない場合を含む）は `undefined` を返し、これまでどおり範囲に入れる。ref の一覧は候補が出たときに 1 回だけ求める。
- `/` を含まないルートの `名前.拡張子` は、ファイルが実在するか、拡張子が `KNOWN_ROOT_FILE_EXTENSIONS` にあるときだけ範囲に入れる。一覧は、タスクがよく編集するソース（`ts`・`js`・`py`・`go` など）、文書（`md`・`txt`・`html` など）、設定・データ（`json`・`yaml`・`toml`・`lock` など）、図（`d2`・`mmd`・`puml`）、スクリプト（`sh`・`ps1`）、画像（`svg`・`png` など）の拡張子とした。`it.fails` の `fails`、`vi.mock` の `mock` のようにメソッド名になる語は含めない。`node.js` のように既知の拡張子と重なる語は範囲に入るが、範囲を広く取る安全側の誤りとして許す。
- `targets`・`target_path` からの範囲と、glob・`/` を含むパスの扱いは変えていない（ref の照合はバッククォート内の語だけに適用し、`/` を含むパスの判定はこれまでと同じ）。
- テストのために `inferChangeScope` に任意の引数 `gitRefNames` を足し、git の境界を差し替えられるようにした。単体テストで、ブランチ名・remote の追跡ブランチ・タグ名・`it.fails`・`vi.mock` が範囲に入らないこと、実在するルートのファイルと既知の拡張子のファイルが入ること、ref を一覧できないとき・repo の外のときに今までどおり入ることを確かめた。統合テストで、実際の git の repo のブランチとタグが除かれることを確かめた。
- [[specdojo:exec-operation-guide|exec運用ガイド]] の「変更範囲が重なる項目の順番待ち」の表と本文に、ref 名とコードの語を除く規則を書いた。

### 5.1. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `exec run` の変更範囲の推定が、バッククォート内のブランチ名・タグ名（Git の ref に一致する語）と `it.fails` のようなコードの語をパスとして予約しなくなり、関係のない項目が順番待ちにならなくなった（PJR-XCXW）。

## 6. 関連ドキュメント

- [[specdojo:exec-operation-guide|exec運用ガイド]]: 範囲の推定の説明の正本。
