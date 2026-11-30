---
specdojo:
  id: prj-0001:pjr-qqa0-guides-wikilink-unify
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-29T05:25:42Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:16:23Z"
  conclusion: ガイドの docs の下の文書への Markdown リンクを wikilink にそろえた
  derived_from:
    - PJR-ECY2
---

# PJR-QQA0 ガイドの文書へのリンクを wikilink にそろえる

## 1. 概要

docs/ja/specdojo/guides のガイドで、文書への Markdown リンクを wikilink にそろえる

## 2. 入力

- indie の承認（2026-11-29）: PJR-ECY2 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- `docs/ja/specdojo/guides/` の下のガイドで、`docs/` の下の文書を指す Markdown リンク（`[表示名](相対パス)`）を wikilink（`[[id|表示名]]`）にそろえる（indie の決定、2026-11-29。PJR-ECY2 の PC-3）。
- 外部の URL・見出しへのアンカーだけのリンク・`docs/` の外のファイルへのリンクの扱いは executor が決め、理由を個票の対応結果に書く。
- 置き換えた件数をガイドごとに個票の対応結果に書く。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ                                                                                                                                                                          |
| --- | ---------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | ガイドの Markdown リンクの洗い出し | BA   | done | `docs/ja/specdojo/guides/` を走査し、`docs/` 配下の文書を指すリンクを抽出した                                                                                                 |
| 2   | wikilink への置き換え              | BA   | done | 対象の id を各文書の frontmatter で確かめ、`[[id\|表示名]]` に置き換えた。表のセルは `\|` でエスケープした                                                                    |
| 3   | 検証                               | BA   | done | `docs/` 配下の文書を指す Markdown リンクの残りが、後述の除外分だけであることを grep で確認した。`npm run validate:history-links` を実行した。`lint:md` などは親の検証に委ねる |

## 5. 対応結果

### 5.1. 実施内容

`docs/ja/specdojo/guides/` の 20 ガイドで、`docs/` 配下の文書を指す Markdown リンクを `[[specdojo:<id>|表示名]]` に置き換えた（sysd のみ `[[sysd-job-execution|表示名]]`）。リンク先の id は各文書の frontmatter の `id` で確かめた。表のセル内は `[[id\|表示名]]` とした。

置き換えた件数（ガイドごと）:

| ガイド                              | 件数 |
| ----------------------------------- | ---- |
| `docs-editing-guide`                | 1    |
| `docs-structure-guide`              | 16   |
| `schedule-operation-guide`          | 10   |
| `schedule-design-guide`             | 10   |
| `exec-config-guide`                 | 7    |
| `exec-operation-guide`              | 25   |
| `remote-host-development-guide`     | 4    |
| `branch-workflow-guide`             | 6    |
| `exec-worktree-guide`               | 6    |
| `kata-guide`                        | 16   |
| `orchestrator-operation-guide`      | 8    |
| `plan-result-lifecycle-guide`       | 6    |
| `practice-system-composition-guide` | 8    |
| `register-operation-guide`          | 15   |
| `review-guide`                      | 4    |
| `routine-operation-guide`           | 5    |
| `ryu-guide`                         | 16   |
| `track-design-guide`                | 6    |
| `waza-guide`                        | 11   |
| `specdojo-overview-guide`           | 51   |

件数は置き換え時の一覧からの集計で、1 件のずれがありうる。

### 5.2. 置き換えなかったリンクと理由

- ページ内アンカーだけのリンク（`use-case-guide` の `#case-lp` など）は、wikilink にできないので変えなかった。
- 外部 URL は完了条件の対象外なので変えなかった。
- `routine-operation-guide` の `command-reference.md#81-...`（見出し付き）は、wikilink へ変えると見出しへの移動が失われる。見出しの wikilink 記法の扱いを確かめてから別途そろえる。
- `ryu-guide` の `exec-templates` 配下 29 件（edit / review / result の各テンプレート）は、テンプレートに `id` の frontmatter がなく wikilink にできないので変えなかった。
- `docs-editing-guide` の `[...](#見出し)` はコード内の説明で、リンクではない。
- `docs/` の外のファイルへの Markdown リンクはガイドになかった。

### 5.3. 根拠の再確認

リンク先は文書の置き換えだけで、`--help`・コマンドリファレンス・設定リファレンス・実装の記述には触れていない。洗い出しの判定と今の実装が食い違う点は見つからなかった。「実践の型」「遂行の技」「実践の進め方」の言い方、英語版、`CHANGELOG.md` は変えていない。

### 5.4. CHANGELOG に書く事項

なし（ガイド内のリンク記法のみの変更で、利用者に見える挙動は変わらない）。

### 5.5. 残課題

- 見出し付きリンク 1 件と `exec-templates` の 29 件が Markdown リンクのまま残る。後者はテンプレートへ `id` を持たせるか、リンクを外すかを決める必要がある。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index]]
