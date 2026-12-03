---
specdojo:
  id: prj-0001:pjr-31bq-guides-fix-run-records-layout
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
  registered_at: "2026-11-29T05:11:51Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:10:45Z"
  conclusion: waza-guide・docs-structure-guide・directory-layout-reference の実行記録の置き場の記述を今の実装に合わせた
  derived_from:
    - PJR-ECY2
---

# PJR-31BQ 実行記録の置き場（runs/）の記述を、ガイドとリファレンスでそろえる

## 1. 概要

waza-guide・docs-structure-guide・ディレクトリレイアウトリファレンスの実行記録の置き場の記述をそろえる

## 2. 入力

- indie の承認（2026-11-29）: PJR-ECY2 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-ECY2 の対応結果の WG-1・WG-2（X-2）と、PJR-X250 の対応結果の S1〜S5 を、`waza-guide`・`docs-structure-guide`・`directory-layout-reference` で直す。
- ガイドとリファレンスのどちらが正しいかは、今の実装で確かめて決め、理由を個票の対応結果に書く。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                                          | 担当 | 状態 | メモ                                                   |
| --- | ------------------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------ |
| 1   | 根拠の確認（`where --help`、設定リファレンス、`src/exec/validate-records.ts`、`plan-result-lifecycle-guide`） | BA   | done | 洗い出しと実装は一致                                   |
| 2   | `waza-guide`・`docs-structure-guide`・`directory-layout-reference` の修正                                     | BA   | done | WG-1・WG-2・X-2・S1〜S5                                |
| 3   | 検証                                                                                                          | BA   | done | `lint:md`・`validate:history-links` は親 runner が実行 |

## 5. 対応結果

### 5.1. 実施内容

- `waza-guide`: WG-1 `where` の種類を 7 つ（`playbook` を追加）にし、移行期間の文を削除。WG-2 標準ツリーの `execution/` を `runs/<出どころ>/<項目 ID>/<run ID>/` と `exec/{events,.locks}` に直した。リファレンスへのリンクは wikilink にした。
- `directory-layout-reference`: X-2・S2 `execution/` のツリーを `runs/`（`plan.md`・`result.md`・`evidence.json`・`pipeline-state.json`・ログ）、`conventions/`、`exec/{events,.locks}` に直した。`exec/plans`・`exec/results` は削除した。
- `docs-structure-guide`: S1 概観の木の注記を `runs / exec/events / grade / jobs / generated` に直した。S3 `integration_strategy` に `ff` を足した。S4 番号付きリストのコードブロックをリスト内に入れ、番号を 4 にした。S5 prj-0001 の個票への参照を外し、設計の説明に置き換えた。リファレンスへのリンクは wikilink にした。

### 5.2. 判断の理由

- ガイドとリファレンスのどちらが正しいか: 配置は `runs/` が正本。`plan-result-lifecycle-guide` が `exec/plans/`・`results/` を旧配置とし、`src/exec/validate-records.ts` も旧配置として扱うため、リファレンスを直した。
- `where` の種類は `npx specdojo where --help` で 7 つ（`playbook` を含む）、`catalog where` は存在しないことを確かめた。`ff` は設定リファレンスの `integration_strategy` の行にある。
- 洗い出しの判定と実装が食い違う点: なし。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えていない。英語版・`CHANGELOG.md` も変えていない。

### 5.3. CHANGELOG に書く事項

なし（文書の記述の修正だけで、挙動・CLI・設定は変わらない）。

### 5.4. 残課題

- なし。

## 6. 関連ドキュメント

- [[specdojo:waza-guide]]
- [[specdojo:docs-structure-guide]]
- [[specdojo:directory-layout-reference]]
- [[specdojo:plan-result-lifecycle-guide]]
