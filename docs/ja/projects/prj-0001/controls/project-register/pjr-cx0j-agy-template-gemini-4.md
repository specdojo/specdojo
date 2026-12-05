---
specdojo:
  id: prj-0001:pjr-cx0j-agy-template-gemini-4
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-05T10:36:42Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T11:35:06Z"
  conclusion: 配る雛形・init の名簿・exec-defaults の例・設計書を Gemini 4（neon・carbon・hydrogen）にし、scaffold の scripts を orch:agy（gemini-pro-orchestrator）・orch:agy-neon に替えた。旧い flash-* の alias は残さない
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

### 解決内容

- `templates/antigravity/agent-members-snippet.yaml` の Antigravity member を prj-0001 の `.specdojo/agent-members.yaml` と同じ Gemini 4（`hydrogen-executor`・`neon-executor`・`carbon-executor`・`neon-review-executor`・`carbon-review-executor`・`hydrogen-reporter`）および Claude 5.5（`agy-sonnet-executor`・`agy-opus-executor`・`agy-opus-review-executor`）へ統一し、model を `gemini-4-neon-*`・`gemini-4-carbon-*`・`gemini-4-hydrogen-*`・`claude-*-5-5-*` に変更した。`agy models` に無い `gemini-3.8-flash-*` と `gpt-oss-120b-medium`（`agy-gpt-oss-executor`）を削除した。
- `templates/init-agent-members.yaml` の Antigravity member も同様に `neon-executor`・`neon-review-executor`・`hydrogen-reporter`・`carbon-executor`・`carbon-review-executor` へ更新し、`agy-*` と `agy-expert-*` の別名（`aliases`）を実体へ向けた。
- 旧 `flash-*` の alias 採否と理由: `flash-*` は旧 model 系統（Gemini 3.8 Flash）の実体名であり、provider 共通の安定した別名（`agy-*`）とは役割が異なるため、`init` の既定名簿とスニペットの基本 `aliases` には含めない方針とした。0.13.0 の名簿で `flash-*` を直接参照していた既存利用者については、移行期間中の一時対応として `aliases` へ `flash-executor` → `neon-executor` 等を追加し、参照元を `agy-*` または Gemini 4 の実体名へ切り替え後に削除する案内をスニペットのコメントへ記した。
- `templates/antigravity/exec-defaults-snippet.yaml` と `templates/init-exec-defaults.yaml` のコメントにある model の例を Gemini 4（`gemini-4-neon-medium`・`gemini-4-carbon-high` 等）へ更新した。
- `src/shared/provider-scaffold.ts` の `ORCHESTRATOR_NPM_SCRIPTS.antigravity` を、`orch:flash`（`gemini-3.8-flash-high`）・`orch:argon`（`gemini-4-argon-medium`）から prj-0001 の `package.json` と同じ `orch:agy`（`gemini-pro-orchestrator`）・`orch:agy-neon`（`gemini-pro-orchestrator-neon`）へ変更し、`src/commands/init.ts` の案内も `orch:agy` へ合わせた。
- script 改名の互換の扱い: `config scaffold --provider antigravity` は既存の `package.json` スクリプトを上書き・削除しないため、旧 `orch:flash`・`orch:argon` はそのまま残る。利用者は `config scaffold --provider antigravity` を再実行して `orch:agy`・`orch:agy-neon` を追加し、起動を確認してから旧スクリプトを手動で削除する。この手順を `templates/antigravity/README.md` と [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]] に反映し、`README.md`・`README.ja.md`・[[specdojo:exec-config-guide|exec設定ガイド]] の旧表記も更新した。
- 再開時の `grep` で見つかった設計書 [[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]] の `command_params.by_proficiency`・member とモデルの表・対話型オーケストレーターの記述も、Gemini 4（`gemini-4-neon-medium`・`gemini-4-carbon-*`・`gemini-4-hydrogen-medium`）と `orch:agy`・`orch:agy-neon` へ直し、`agy-gpt-executor`（`gpt-oss-120b-medium`）の行を削除した。
- `tests/src/commands/init.test.ts` と `tests/src/shared/provider-scaffold.test.ts` を更新・追加し、`init --provider antigravity --exec` と `config scaffold --provider antigravity` が生成する名簿・`routing`・npm scripts と、スニペット内の model が Gemini 4 / Claude 5.5 であり旧 model を含まないことを検証するテストを用意した。
- 統合テスト `tests/src/commands/init-agent-roster.integration.test.ts` は、`init` の名簿に増えた `agy-expert-executor`・`agy-expert-review-executor` を期待の alias 一覧へ足した。名簿側は直さない。Gemini 4 の carbon を expert に当てるのは意図どおりで、prj-0001 の名簿（`carbon-executor`・`carbon-review-executor`）と、claude・codex の `*-expert-executor`・`*-expert-review-executor` と同じ二段の構成にそろえるためである。

### 確認結果

- リポジトリ横断の `grep -rnE "gemini-3\.8-flash|gemini-4-argon|gpt-oss-120b|orch:flash|orch:argon|flash-(high-)?(review-)?(executor|reporter)"`（`node_modules`・`.git`・`dist`・`tmp` を除外）を実行し、CHANGELOG と過去の記録（`docs/ja/projects/*/execution/`・`controls/` 配下の plan・result・個票・evidence）を除いた残りを確かめた（2026-12-05）。
  - 雛形・コード・設計書・ガイドに旧 model（`gemini-3.8-flash-*`・`gemini-4-argon-*`・`gpt-oss-120b-*`）は残っていない。最初の `grep` で見つかった `sysd-antigravity-agent-settings.md` の残りは上記のとおり直した。
  - 残る一致は意図したものだけである。旧名を案内する移行の説明（`templates/antigravity/agent-members-snippet.yaml` のコメント、`templates/antigravity/README.md`・`orchestrator-operation-guide.md` の `orch:flash`・`orch:argon`）、旧名が無いことを確かめるテストの期待値（`tests/src/commands/init.test.ts`・`tests/src/shared/provider-scaffold.test.ts`）、model を持たない名簿検証の fixture の nickname（`tests/src/shared/specdojo-config.test.ts` の `flash-executor`）が該当する。
- 変更ファイルへ `npx prettier --write` を適用した（`sysd-antigravity-agent-settings.md` の表と `tests/src/commands/init.test.ts` を整形）。`npm run validate:catalog`（警告は既存の `based_on` 未作成のみ、終了コード 0）と `npm run validate:history-links`（違反なし）は通った。`typecheck`・`lint:ts`・`test:unit`・`lint:md` は親 runner の検証で確かめる。
- 再開後、期待を直した `tests/src/commands/init-agent-roster.integration.test.ts` を `npx vitest run --config vitest.integration.config.ts` で手元で流し、2 件とも通った（2026-12-05）。

### 再発防止策

- `tests/src/shared/provider-scaffold.test.ts` に Antigravity スニペットの model 一覧と廃止 model 禁止の単体テストを追加し、旧 model の混入をテストで検知できるようにした。

### CHANGELOG に書く事項

- 区分: `Fixed`
- 行の文案:
  - Antigravity（`agy`）の配布スニペット・`init` 既定名簿・オーケストレーター起動スクリプト（`orch:agy`・`orch:agy-neon`）の model を、廃止された `gemini-3.8-flash-*`・`gemini-4-argon-medium`・`gpt-oss-120b-medium` から現行の Gemini 4（`gemini-4-neon-*`・`gemini-4-carbon-*`・`gemini-4-hydrogen-*`）および `gemini-pro-orchestrator` 系へ更新した。既存の `orch:flash`・`orch:argon` は上書き・削除されないため、`config scaffold --provider antigravity` の再実行後に手動で移行する（PJR-CX0J）。

## 6. 関連ドキュメント

- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
