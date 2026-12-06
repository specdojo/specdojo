---
specdojo:
  id: prj-0001:pjr-9kf7-contracts-inventory
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T06:41:36Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T08:19:32Z"
  conclusion: 約束ごと 11 種の一覧（schema・移行の道・区分の案）、互換の名前 11 件、英語の文書の構造の 3 案（推奨は日本語を正本とし docs/en を同じ id・同じ相対パスの翻訳にする案 A、v0.20.0 の範囲は入口・設定とコマンドのリファレンス・kata のガイド・standards の要点まで）を個票の対応結果にまとめた。PJR-XFVY の材料にする
  derived_from:
    - PJR-XFVY
---

# PJR-9KF7 約束ごとの一覧・互換の名前・英語の文書の構造の案を洗い出す

## 1. 概要

PJR-XFVY の材料として、利用する側が頼る約束ごとごとの schema・移行の道・安定か試しかの案、互換の名前、英語の文書の構造の案（2〜3 案）を個票の対応結果にまとめる

## 2. 入力

- 結果は文書にせず、PJR-XFVY の検討した選択肢の材料として個票の対応結果に残す（2026-12-06、利用者）
- 英語版の文書は v0.20.0 で構造を確定するための範囲を作る意向（2026-12-06、利用者）

## 3. 完了条件

- 利用する側のリポジトリが頼る約束ごとの一覧を、個票の対応結果に表で書く。少なくとも設定（`specdojo.config.json`・`specdojo.local.config.json`）、文書の frontmatter、登録簿の個票と event、実行記録の置き場、CLI のコマンドとオプション、`.specdojo/doc-index.json`、型（kata）の ID と eject の形を含める。
- 約束ごとごとに、形を機械で確かめる手段（schema・検査のコマンド）の有無とその場所、変えたときの移行の道（移行のお知らせ・`specdojo update`・移行のスクリプト）の有無を、ファイルのパスかコマンドで示す。
- 約束ごとごとに、安定（stable）か試し（experimental）かの区分の案と理由を書く。
- `src` と設定の schema に残る互換の名前・非推奨の扱い（`register_sync` など）を洗い出し、外す案・残す案と、外したときの移行の道を書く。
- 英語の文書の構造の案を 2〜3 案、利点と欠点をつけて書く。正本の言語、`docs/en` と `docs/ja` の対応の取り方、翻訳の差分の追い方、v0.20.0 で英語を用意する範囲を含め、推奨とその理由を添える。今の `docs/en` と `docs/ja/specdojo` のファイルの数と対応の状態を示す。
- 文書・設定・`src` は変更しない。結果は PJR-XFVY の「検討した選択肢」の材料として個票の対応結果にだけ書く。

## 4. 作業内容

| No  | 作業                                                               | 担当 | 状態 | メモ               |
| --- | ------------------------------------------------------------------ | ---- | ---- | ------------------ |
| 1   | 約束ごとの一覧・schema・移行の道・安定か試しかの案を調べて表にする | DEV  | done | 対応結果 5.1.      |
| 2   | `src` と設定 schema の互換の名前を洗い出し、外す案・残す案を書く   | DEV  | done | 対応結果 5.2.      |
| 3   | 英語の文書の構造の案（3 案）と現状の数・対応の状態を書く           | DEV  | done | 対応結果 5.3.      |
| 4   | 文書・設定・`src` を変えていないことを確かめる                     | DEV  | done | 変更は本個票だけ。 |

## 5. 対応結果

結果は PJR-XFVY の「検討した選択肢」の材料である。文書・設定・`src` は変更していない。

### 5.1. 利用する側が頼る約束ごとの一覧

形の確認と移行の道は、確認できたファイルのパスかコマンドで示す。移行の道の「なし」は、専用の移行の仕組みが見つからないという意味である。

| 約束ごと                                                                                            | 形を確かめる手段                                                                                                                                                                                          | 移行の道                                                                                                                                    | 区分の案                                                                                                                                                                                                  | 理由                                                                                |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 設定 `specdojo.config.json`・`specdojo.local.config.json`                                           | `docs/specdojo/schemas/v1/specdojo-config.schema.yaml`、読み込み時の検証（`src/shared/specdojo-config.ts`）。参照は `docs/ja/specdojo/references/specdojo-config-reference.md`                            | `specdojo notice list` / `notice apply`（`src/notice/`）、`specdojo update`（`src/update/scaffold-drift.ts`）。互換のキーは読み込みで受ける | stable（`projects.<id>` の基本キー）。`sync`・`run`・`repos` の細部は experimental                                                                                                                        | 基本キーは全 project が書く。専用ブランチ・並列実行まわりは直近も形が動いている     |
| 文書の frontmatter（`specdojo:` 名前空間）                                                          | `deliverable-frontmatter.schema.yaml`、`common-frontmatter.schema.yaml`、種類別の `*-frontmatter.schema.yaml`。`npm run lint:fm`、`npm run validate:schema`                                               | `notice`。名前空間への移行時の専用スクリプトは見つからない（なし）                                                                          | stable（`id`・`type`・`status`・`part_of`）。種類別の追加キーは experimental                                                                                                                              | 文書の ID と wikilink が全て依存する。追加キーは rulebook ごとに増減する            |
| 登録簿の個票 frontmatter と本文の節                                                                 | `register-item-frontmatter.schema.yaml`、`pjr-rulebook.md`、`specdojo register build` の検査                                                                                                              | `notice`（個票の補正の起票）。個票の節は日本語見出しで固定                                                                                  | stable（frontmatter の主要キー）。節の見出しは experimental                                                                                                                                               | 見出しの日本語固定は英語化の制約になる（5.3. 参照）                                 |
| 登録簿の event                                                                                      | `register-events.schema.yaml`、`routine-run.schema.yaml`、`job-run.schema.yaml`                                                                                                                           | なし（過去 event の読み替えは `src/exec/events.ts` の互換分岐のみ）                                                                         | experimental                                                                                                                                                                                              | 旧 `cancel` の状態依存など互換分岐が残る                                            |
| 実行記録の置き場（`execution/runs/<origin>/<item>/<run>/`、plan・result・evidence・pipeline-state） | `exec-plan-frontmatter.schema.yaml`、`exec-result-frontmatter.schema.yaml`、`exec-evidence.schema.yaml`、`pipeline-state.schema.yaml`。`npm run validate:schema:pipeline-state`、`specdojo exec validate` | `src/migrations/migrate-run-records.ts`（旧 `exec/plans`・`results`・`evidence` を `runs/` へ `git mv`）                                    | 置き場は stable、record の中身（evidence・pipeline-state）は experimental                                                                                                                                 | 置き場は移行の仕組みまで揃う。evidence の細部は改訂が続いている                     |
| CLI のコマンドとオプション                                                                          | `specdojo --help`、`docs/ja/specdojo/references/command-reference.md`。`tests/` のコマンド表の確認                                                                                                        | `specdojo update`、`notice`。非推奨の案内は `exec scaffold` の WARN（`src/exec/commands.ts`）のみ                                           | 利用者が日常で使う `init`・`update`・`build`・`register`・`exec run`・`catalog validate`・`kata` は stable、`orchestrator`・`night-orchestrator`・`grade`・`schedule`・`job`・`dashboard` は experimental | 前者は文書・hook・CI が頼る。後者は運用の形が動いている                             |
| `.specdojo/doc-index.json`                                                                          | 形の schema はなし（`version: 1` と `entries`、生成は `src/docs/doc-index.ts`）                                                                                                                           | `specdojo index build` で再生成できる（移行は不要）                                                                                         | experimental                                                                                                                                                                                              | 生成物で利用側が直接書かない。形を約束にするなら schema が先に要る                  |
| `.specdojo/exec-defaults.yaml`・`agent-members.yaml`                                                | `exec-defaults.schema.yaml`、`agent-members.schema.yaml`                                                                                                                                                  | 旧置き場の読み替え（`src/exec/agent-config.ts` の旧設定の経路）、`notice`                                                                   | experimental                                                                                                                                                                                              | agent の選び方・失敗処理が動いている                                                |
| 型（kata）の ID と eject の形                                                                       | `rulebook-frontmatter.schema.yaml`、`recipe-frontmatter.schema.yaml` ほか、`npm run validate:schema:rulebook-enums`。`specdojo kata status`                                                               | `specdojo kata eject --id <id>`（同梱をコピー）、`kata status`（package と比較）、`update`                                                  | ID と eject の同じ相対パスへのコピーは stable。rulebook 本文・章構成は experimental                                                                                                                       | 利用側の eject と参照（`[[id]]`）は ID と相対パスに依存する。本文は型の改訂で変わる |
| 設定の `kata_locale` による言語 variant の解決                                                      | `specdojo-config.schema.yaml`                                                                                                                                                                             | `init --kata-locale`、変更後は `kata status`                                                                                                | experimental                                                                                                                                                                                              | 英語の置き場の確定（5.3.）まで動く                                                  |
| schema の置き場 `docs/specdojo/schemas/v1/`                                                         | `npm run validate:schema`                                                                                                                                                                                 | `v1` の区切り（互換を壊すとき `v2` を作る運用は文書化されていない）                                                                         | stable（`v1` の名前）                                                                                                                                                                                     | ディレクトリ名に版を持つ                                                            |

補足:

- 約束ごとの「安定」は、v0.20.0 以降は互換を壊す変更に移行の道（`notice` か移行のコマンド）を付ける、という意味の案である。
- 個票の節見出し・event・doc-index は、形を確かめる手段か移行の道の不足が目立つ。PJR-XFVY で、schema を足すか、experimental のまま公表するかを決める。

### 5.2. 互換の名前・非推奨の扱い

| 名前                                                                     | 場所                                                                                                                                                                                                            | 今の扱い                                                                        | 外す案                                             | 残す案                                           | 外したときの移行の道                                                                                                                           |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `register_sync`                                                          | `src/shared/specdojo-config.ts`、`src/shared/register-branch.ts`（`kind: legacy`）、`docs/specdojo/schemas/v1/specdojo-config.schema.yaml`、`specdojo-config-reference.md` の「`register_sync` のキー（互換）」 | `sync` と同時指定はエラー。schema に「Kept for compatibility; migrate to sync」 | v0.20.0 で読み込みを拒否し、案内付きのエラーにする | 利用側が残っている間は読むだけにして、警告を出す | `register-operation-guide.md` の移し替え手順、`notice` で設定の書き換えを起票。専用 worktree の旧置き場（`specdojo/register/...`）の扱いも併記 |
| 旧設定の経路（`legacyAgentConfigPath`・`loadLegacyRateLimitPolicy`）     | `src/exec/agent-config.ts`                                                                                                                                                                                      | 旧の置き場に `exec-defaults` があれば読む                                       | 外す                                               | 残す                                             | `exec-defaults.yaml` へ移す案内（`notice`）                                                                                                    |
| 非推奨の `exec scaffold`                                                 | `src/exec/commands.ts`                                                                                                                                                                                          | WARN で設定の scaffold に誘導                                                   | コマンドごと外す                                   | 残す（WARN のみ）                                | 置換先のオプションを案内するエラー                                                                                                             |
| 旧 result 見出し `## 4. 進め方と実践の型の適用`                          | `src/exec/results.ts`（`LEGACY_APPROACH_SECTION_HEADING`）、`src/exec/run/change-scope.ts`                                                                                                                      | 書き出さず、読むだけ                                                            | 外す（既存 result の読み取りが失敗する）           | 残す                                             | 既存 result の見出しの一括置換スクリプト、または読み取り専用の互換を残す                                                                       |
| 旧レビュー用語（`approve` / `revise` / `reject`、`verdict_definitions`） | `src/exec/reporter-output.ts`                                                                                                                                                                                   | review で旧語彙はエラー                                                         | そのまま                                           | -                                                | 既にエラーで拒否済み                                                                                                                           |
| 旧 run 記録の置き場（`exec/plans`・`results`・`evidence`）               | `src/migrations/migrate-run-records.ts`、`src/exec/worktree-ops-commit.ts`                                                                                                                                      | 移行コマンドあり。commit では黙って捨てない                                     | 移行後の互換の読みを外す                           | 残す                                             | `migrate-run-records` を案内                                                                                                                   |
| 旧 `cancel` の状態依存                                                   | `src/exec/events.ts`                                                                                                                                                                                            | 過去 event の後方互換                                                           | event の schema を固定してから外す                 | 残す                                             | event の読み替え。過去ログがあるので外す前に件数確認が要る                                                                                     |
| 旧 task ID `T-<TRACK>-...`                                               | `src/exec/strategy.ts`                                                                                                                                                                                          | 保存済み ID と並べて確認                                                        | 外す                                               | 残す                                             | strategy の ID を保存し直す                                                                                                                    |
| 旧 run 名 `pjr-…-<UTC>-<rand>`                                           | `src/exec/watch-scan.ts`                                                                                                                                                                                        | 新しい短い名と並べて順序付け                                                    | 外す                                               | 残す                                             | run の名の付け替え（`shorten-run-dirs`）                                                                                                       |
| 旧完了条件の書式 `（PJR-XXXX）のうち`                                    | `src/exec/smoke.ts`                                                                                                                                                                                             | 旧個票も通す                                                                    | 外す                                               | 残す                                             | 個票の書式の直し                                                                                                                               |
| 旧 `node_modules` のリンク                                               | `src/exec/worktree.ts`（`removeLegacyNodeModulesLink`）                                                                                                                                                         | 取り除くのみ                                                                    | 外す                                               | 残す                                             | 不要（掃除のみ）                                                                                                                               |

方針の案: v0.20.0 までに、設定の互換（`register_sync`・旧設定の経路）は「外す＋案内付きエラー」にする。読み込みの互換（旧 result 見出し・旧 event・旧 run 名）は、利用側に過去の記録が残るため、外さず読むだけで残す。外す前に `notice` の項目を用意する。

### 5.3. 英語の文書の構造の案

#### 5.3.1. 現状

| 項目                           | 数・状態                                                                                                                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `docs/ja/specdojo/` の md      | 443 件（ファイル全体 491 件）                                                                                                                                                                                |
| `docs/en/` のファイル          | 36 件（md 35 件、`.gitkeep` 1 件）                                                                                                                                                                           |
| `docs/en/` の内訳              | templates 20、rulebooks 5、samples 4、recipes 3、guides 2、`index.md` 1                                                                                                                                      |
| `docs/ja/specdojo/` の主な種類 | rulebooks 115、samples 115、templates 85、exec-templates 43、recipes 34、standards 15、guides 27、references 4                                                                                               |
| 対応の取り方                   | `kata_locale`（`ja` か `en`）。`docs/<locale>/specdojo/` の同じ id・同じ相対パスを先に探し、無ければ `ja` へ戻る（`src/shared/template-resolution.ts`）。`kata list` の `LOCALE` 列に `ja (fallback)` を出す |
| 範囲外                         | CLI の出力、オーケストレーター、`docs/ja/projects/`、登録簿 template は `ja` のまま                                                                                                                          |
| 英語の範囲                     | rulebook は 5/115、template は 20/85 程度（登録簿と project 概要の入口が中心）。standards・references・exec-templates は英語なし                                                                             |

#### 5.3.2. 案

| 案                                                                           | 内容                                                                                                                              | 利点                                                                                                    | 欠点                                                                                                                                           |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| A. 日本語を正本、`docs/en` を同じ id・同じ相対パスの翻訳（今の構造を続ける） | 翻訳は `docs/en/specdojo/<種類>/` に同名で置き、frontmatter に `translation_of`（元の id と元の版）を足す。無い文書は `ja` へ戻る | 今の解決の仕組みを変えずに足せる。`kata eject` と wikilink の ID が変わらない。範囲を段階的に広げられる | 元と翻訳の差分を追う仕組みがない。翻訳が古くなっても検知できない。同一 ID が 2 言語で並ぶため `doc-index` の扱い（言語の区別）を決める要がある |
| B. 英語を正本へ替え、日本語を翻訳にする                                      | `docs/en` を正本、`docs/ja` を翻訳へ。                                                                                            | 国外の利用者・agent に最も読まれやすい。名前と構造も英語に統一できる                                    | 既存の 443 件を全て移す大規模な作業。`docs/ja/projects/` の wikilink・個票の日本語見出しとの整合が崩れる。v0.20.0 には間に合わない             |
| C. 言語ごとに同じ ID を持たない別の文書にする（`en-` 接頭辞の別系統）        | `docs/en` は独立した文書群で、ID も別                                                                                             | 互いに影響しない。英語だけ自由に構成を変えられる                                                        | 二重管理で意味が乖離する。型の改訂が両方に要る。eject と解決の仕組みが使えない                                                                 |

差分の追い方の案（案 A に付ける）: 翻訳の frontmatter に元の文書の版（commit か `specdojo.revision`）を持たせ、`specdojo kata status --locale en` のような検査で「元が新しい翻訳」を一覧する。実装は PJR-XFVY で範囲を決めた後に別の項目とする。

#### 5.3.3. 推奨と v0.20.0 の範囲

推奨は案 A である。理由は次の 3 点である。

- すでに `kata_locale` と解決順・`ja (fallback)` 表示が実装されており、構造を変えずに範囲を足せる。
- ID・相対パス・eject の約束ごと（5.1.）を壊さない。
- 正本の言語を替える案 B の移行の負担は、v0.20.0 の安定化の範囲を超える。

v0.20.0 で英語を用意する範囲の案:

1. 最小: 入口の文書（`index.md`、`quick-start-guide`、`specdojo-overview-guide`）と、すでに英語のある 5 rulebook・20 template を最新の `ja` に合わせる。
2. 標準: 1. に `specdojo-config-reference`、`command-reference`、`kata-guide`、standards の要点を足す。利用側が最初に頼る文書を英語で読める範囲。
3. 拡張: rulebook・sample を全て英訳する。v0.20.0 には含めず、差分の追い方（上記）の後に進める。

推奨は 2. の標準である。「構造を確定する」目的には、`references` と `guides` が英語で置けること（種類をまたいだ対応）を示せば足りる。

## 6. 関連ドキュメント

- PJR-XFVY（この結果を使う検討の項目）
- `specdojo:specdojo-config-reference`
- `specdojo:register-operation-guide`
- `specdojo:kata-guide`
