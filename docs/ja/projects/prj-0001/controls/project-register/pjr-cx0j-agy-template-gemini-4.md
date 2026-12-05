---
specdojo:
  id: prj-0001:pjr-cx0j-agy-template-gemini-4
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-05T10:36:42Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: Antigravity 配布雛形・init テンプレート・provider-scaffold・init コマンド・ガイド・README・単体テスト・個票を Gemini 4 と gemini-pro-orchestrator 系へ更新した。一方、sandbox 内で `run_command` が `connecting to sandb…"
---

# PJR-CX0J 配布の雛形の agy の member が、agy で使えない Gemini 3.8 の model を指す

## 1. 課題内容

`templates/antigravity/agent-members-snippet.yaml` の flash 系の member が `gemini-3.8-flash-*` を指し、agy 1.5.9 では `invalid model selection` で起動に失敗する。prj-0001 の名簿と同じく Gemini 4（neon・carbon・hydrogen）に替える必要がある

## 2. 入力

- 利用側（coderdojo-lessons-specdojo）で 0.13.0 に上げた後、雛形どおりの `flash-executor` で `exec run --register` を流すと、agy が `error: invalid model selection (--model "gemini-3.8-flash-medium")` で終わった（2026-12-05）。
- `agy models`（1.5.9）が返すのは `gemini-4-neon-*`・`gemini-4-carbon-*`・`gemini-4-hydrogen-*`・Claude の model で、`gemini-3.8-flash-*` は無い。
- 本家の prj-0001 の `.specdojo/agent-members.yaml` は `neon-executor`・`carbon-executor`・`hydrogen-reporter` などに替わっているが、配布の雛形と init が作る名簿は旧いまま。利用側は名簿を Gemini 4 の member に替え、旧い `flash-*` を alias で残して回避した。

## 3. 影響範囲

| 観点         | 影響                                                                                                                                                              |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `templates/antigravity/agent-members-snippet.yaml`・`exec-defaults-snippet.yaml`、`src/shared/provider-scaffold.ts` の `orch:argon`・`orch:flash`、関係するガイド |
| スケジュール | 期限 12/17。v0.13.1 に含める見込み                                                                                                                                |
| コスト       | 雛形の model と member の名前の置き換え、scripts の直し、テスト                                                                                                   |
| 品質         | `init` と `config scaffold --provider antigravity` が作る名簿・scripts で、agy がそのまま起動できる                                                               |
| 関係者       | DEV、利用側（coderdojo-lessons-specdojo）                                                                                                                         |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                        |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | PJR-HB6X で prj-0001 の名簿を Gemini 4 に替えたが、配る雛形と scaffold の scripts は旧い model（`gemini-3.8-flash-*`・`gemini-4-argon-medium`）のまま残った |
| 対応策   | 雛形の member を prj-0001 の名簿と同じ Gemini 4 の系統（neon・carbon・hydrogen）に替え、scripts の model を `agy models` にあるものへ直す                   |
| 依存事項 | なし                                                                                                                                                        |
| 完了条件 | 下の一覧                                                                                                                                                    |

完了条件:

- `templates/antigravity/agent-members-snippet.yaml` の member を、prj-0001 の `.specdojo/agent-members.yaml` の agy の member（`neon-executor`・`carbon-executor`・`hydrogen-reporter` など）に合わせ、model を `gemini-4-neon-*`・`gemini-4-carbon-*`・`gemini-4-hydrogen-*` にする。旧い `flash-*` の名前を名簿で使っている利用者のため、alias で残すかを決めて理由を書く。
- `templates/antigravity/exec-defaults-snippet.yaml` のコメントの model の例を Gemini 4 に直す。
- `src/shared/provider-scaffold.ts` の `orch:flash`（`gemini-3.8-flash-high`）と `orch:argon`（`gemini-4-argon-medium`）を、2026-12-05 の `agy models` にある model（オーケストレーター用の `gemini-pro-orchestrator`・`gemini-pro-orchestrator-neon`・`gemini-pro-orchestrator-argon` など）に直し、script の名前も合わせる。名前を変える場合は互換の扱いを書く。
- 雛形とコードの中に、`agy models` に無い model の名前が残っていないことを `grep` で確かめ、結果を対応結果に書く（CHANGELOG と過去の記録は除く）。
- `init` と `config scaffold --provider antigravity` の単体テスト（既存のものがあれば更新）で、作られる名簿と scripts の model が新しいものになることを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
