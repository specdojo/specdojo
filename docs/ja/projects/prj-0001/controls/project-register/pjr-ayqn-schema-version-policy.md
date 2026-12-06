---
specdojo:
  id: prj-0001:pjr-ayqn-schema-version-policy
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-06T09:35:59Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-06T10:06:27Z"
  conclusion: schema の版を上げる規則を標準 specdojo:schema-versioning-standard（draft）に定め、検査が版で schema を選ぶかを確かめ、v2 を足すときに足りない処理の todo 案 3 件を個票に残した
  derived_from:
    - PJR-XFVY
    - PJR-9KF7
---

# PJR-AYQN schema を v2 に上げるときの規則を定める

## 1. 概要

PJR-XFVY の材料（PJR-9KF7）で見つかった v0.20.0 の前に足りない約束ごと: schema を v2 に上げるときの規則を定める

## 2. 入力

- PJR-9KF7 の約束ごとの一覧で、形を確かめる手段か移行の道が足りないと分かった（2026-12-06）

## 3. 完了条件

- schema を `v1` から `v2` に上げるときの規則を、標準またはガイドに書く。上げる条件（互換を壊す変更の例）、`v1` を残す期間と読み方、文書と YAML の `$schema` の参照の書き替え、移行のお知らせ（`templates/notices/`）と `specdojo update` の扱いを含める。
- 互換を壊さない変更（キーの追加など）は `v1` のまま行う規則と、その判断の例を書く。
- 検査（`validate:schema`・`exec validate`・frontmatter の検査）が `$schema` の版で schema を選ぶか、今の実装を確かめて個票の対応結果に書き、`v2` を足したときに足りない処理があれば、その todo の案を書く。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                      | 担当 | 状態 | メモ                                               |
| --- | --------------------------------------------------------- | ---- | ---- | -------------------------------------------------- |
| 1   | 版を上げる規則の標準を書く                                | DEV  | done | `specdojo:schema-versioning-standard` を新設       |
| 2   | 互換を保つ変更と壊す変更の判断の例を書く                  | DEV  | done | 標準の「`v1` のまま行う変更」「`v2` に上げる変更」 |
| 3   | 検査が `$schema` の版で schema を選ぶかを実装で確かめる   | DEV  | done | 対応結果に記載。足りない処理の todo 案も記載       |
| 4   | `npm test` 相当（test-unit・test-integration・typecheck） | DEV  | open | executor は流さない。親の検証で確かめる            |
| 5   | CHANGELOG に書く事項を決める                              | DEV  | done | 対応結果に記載（CHANGELOG 本体の編集は範囲外）     |

## 5. 対応結果

### 5.1. 成果物

- `docs/ja/specdojo/standards/schema-versioning-standard.md`（`specdojo:schema-versioning-standard`、`draft`）を新設した。上げる条件、`v1` を残す期間と読み方、`$schema` の書き替え、移行のお知らせと `specdojo update` の扱い、互換を保つ変更を `v1` のまま行う規則と判断の表を含む。

### 5.2. 検査が版で schema を選ぶかの確認結果

- YAML データファイル（`validate:schema:yaml`）: 先頭の `yaml-language-server: $schema=` modeline のパスをそのまま使う。版を解釈せず、`v2` のパスを書けばそのまま検査される。足りない処理はない。
- Markdown frontmatter（`lint:fm`）: 文書内に `$schema` はなく、`.remarkrc.yaml` の `schemaRules`（glob と `v1` のパスの固定の対応）で選ぶ。`v1` と `v2` の併存は glob の付け替えで書けるが、文書側の宣言で選ぶ処理はない。
- コード内の固定参照: `src/schedule/schedule.ts`・`src/schedule/strategy-generate.ts`・`src/grade/result.ts`・`src/grade/core.ts`・`src/catalog/plan.ts`・`src/register/events.ts`・`src/devcontainer/scaffold.ts`・`package.json` の `validate:schema:*` が `schemas/v1/` を直書きしている。`exec validate` の plan・result 検査も `.remarkrc.yaml` の対応に依り、版で選ぶ処理はない。
- 実行時 JSON は `schema_version: 1` を直書きで確かめる。これは別の版管理である。

### 5.3. `v2` を足すときに足りない処理の todo 案

- todo 案 1: schema の置き場の版を 1 か所（定数）にまとめ、コード内の `schemas/v1/` 直書きを解消する。
- todo 案 2: 検査が `v1`・`v2` を併存して選べるよう、frontmatter の版の宣言（例: `specdojo.schema_version`）と検査側の選択処理を設計する。今の標準は、宣言のない文書を `v1` で検査する規則にとどめている。
- todo 案 3: `doctor` に、`v1` を参照する modeline・`schemaRules` の残りを報告する検出を足せるか確かめる。

### 5.4. CHANGELOG に書く事項

- 追加: schema の版を上げる条件と、`v1` を残す期間・`$schema` の書き替え・移行のお知らせの規則を定める標準 `specdojo:schema-versioning-standard` を追加した（PJR-AYQN）。

### 5.5. 残課題

- 状態が `open` の行 4 は、親の検証で確かめる。

## 6. 関連ドキュメント

- [[specdojo:schema-versioning-standard]]
- [[specdojo:document-metadata-standard]]
