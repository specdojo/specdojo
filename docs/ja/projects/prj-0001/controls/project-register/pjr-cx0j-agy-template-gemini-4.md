---
specdojo:
  id: prj-0001:pjr-cx0j-agy-template-gemini-4
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-12-05T10:36:42Z"
---

# PJR-CX0J 配布の雛形の agy の member が、agy で使えない Gemini 3.8 の model を指す

## 1. 課題内容

`templates/antigravity/agent-members-snippet.yaml` の flash 系の member が `gemini-3.8-flash-*` を指し、agy 1.5.9 では `invalid model selection` で起動に失敗する。prj-0001 の名簿と同じく Gemini 4（neon・carbon・hydrogen）に替える必要がある

## 2. 入力

- 利用側（coderdojo-lessons-specdojo）で 0.13.0 に上げた後、雛形どおりの `flash-executor` で `exec run --register` を流すと、agy が `error: invalid model selection (--model "gemini-3.8-flash-medium")` で終わった（2026-12-05）。
- `agy models`（1.5.9）が返すのは `gemini-4-neon-*`・`gemini-4-carbon-*`・`gemini-4-hydrogen-*`・Claude の model で、`gemini-3.8-flash-*` は無い。
- 本家の prj-0001 の `.specdojo/agent-members.yaml` は `neon-executor`・`carbon-executor`・`hydrogen-reporter` などに替わっているが、配布の雛形と init が作る名簿は旧いまま。利用側は名簿を Gemini 4 の member に替え、旧い `flash-*` を alias で残して回避した。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
