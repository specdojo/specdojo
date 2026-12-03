---
specdojo:
  id: prj-0001:pjr-rczk-document-history-command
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
  registered_at: "2026-12-01T13:53:10Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T16:12:55Z"
  conclusion: doc id から文書の変更の履歴を出す index history を足した。記帳の commit は既定で除き、名前の変更をたどる。
---

# PJR-RCZK 文書ごとの変更の履歴を出すコマンドを足す

## 1. 概要

記帳の commit に埋もれる文書の改変の履歴を、doc id から取り出せるようにする。commit の文の Refs から登録簿の項目へたどれるようにし、文書サイトでの表示も検討する。

## 2. 入力

- プロジェクトドキュメントをプロジェクトリポジトリへ分けると prj-overview などの改変の履歴が記帳に埋もれるため、文書ごとの履歴を出すコマンドで解く（2026-12-01 の利用者の判断）。

## 3. 完了条件

- doc id を渡すと、その文書の変更の履歴を出すコマンドを足す（例 `specdojo index history <doc-id>`）。commit の日付、subject、commit の文の `Refs:` にある登録簿の項目 ID、ファイルの名前の変更をたどった結果を出す。登録簿の記帳の commit（専用ブランチからの merge を含む）は既定で除く。
- 文書サイトの各ページに、最終更新の日付と、変更の履歴（関係した登録簿の項目へのリンク付き）を出せるようにするかを executor が決め、出す場合は既定で有効にするかも決める。決めた内容と理由を個票の対応結果に書く。
- 文書の履歴は、リポジトリの履歴を書き換えないかぎり git から作る。生成物は git 管理に入れない。
- 単体テストまたは統合テストで、記帳の commit が除かれること、名前の変更をたどること、`Refs:` の項目 ID を拾うことを確かめる。
- コマンドリファレンスと、文書の運用を書いたガイドを直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                    |
| --- | ------------------------------------------------------- | ---- | ---- | --------------------------------------- |
| 1   | `index history` を実装する（`src/docs/doc-history.ts`） | DEV  | done | `git log --follow` で名前の変更をたどる |
| 2   | 統合テストを足す                                        | DEV  | done | 記帳の除外・名前の変更・`Refs:` を検証  |
| 3   | コマンドリファレンスと文書編集ガイドを直す              | DEV  | done | 文書編集ガイドに 6.5 を追加             |
| 4   | 文書サイトでの表示を判断する                            | DEV  | done | 組み込まない（対応結果に理由）          |

## 5. 対応結果

### 5.1. 実施内容

- `specdojo index history <doc-id>` を追加した。commit の日付・短縮 hash・subject・`Refs:` の項目 ID を新しい順に出し、名前を変えた commit は変更前のパスも出す。`--include-register`・`--limit`・`--json` を持つ。
- 登録簿の記帳の commit は subject で判定して既定で除く。対象は `start`・`review`・`close` などの状態遷移、`publish`、`chore(register)` の merge、`exec(register):` 。成果物を変える `exec(register PJR-XXXX): <項目名>` は除かない。
- 履歴は git から都度作り、生成物は保存しない。
- テスト: `tests/src/docs/doc-history.integration.test.ts`。記帳の除外、名前の変更、`Refs:` 抽出を確認した。
- 文書: コマンドリファレンスの `index` 章と `docs-editing-guide` の 6.5 を更新した。

### 5.2. 文書サイトの表示の判断

既定でも任意でも組み込まない。理由は、ビルドごとに文書数だけ git を呼ぶ負荷があること、浅い clone の CI では履歴が欠けて表示が不正確になること、コマンドで目的を満たせることである。要望が出た段階で、`index history --json` を使った生成（git 管理外）を別項目で検討する。

### 5.3. CHANGELOG に書く事項

- 区分: Added
- 文案: `specdojo index history <doc-id>` を追加。文書の変更の履歴を、名前の変更をたどり、登録簿の記帳の commit を除いて出す。

### 5.4. 残課題

- 記帳の commit の判定は subject の規則に依存する。規則が変われば `doc-history.ts` の正規表現を直す。
- 保護された設定の変更は不要だった。

## 6. 関連ドキュメント

- `docs/ja/specdojo/references/command-reference.md`
- `docs/ja/specdojo/guides/docs-editing-guide.md`
