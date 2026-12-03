---
specdojo:
  id: prj-0001:pjr-ecy2-guides-audit-intro
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  registered_at: "2026-11-29T02:59:24Z"
  completed_at: "2026-11-29T21:23:02Z"
  conclusion: 入門と考え方のガイドの古い記述を洗い出し、直す todo に分けた
---

# PJR-ECY2 ガイドの古い記述を洗い出す（入門と考え方）

## 1. 概要

入門と考え方 のガイドを今の CLI・リファレンス・運用ガイドと照らし、直す点を個票の対応結果に表で書く（調査だけで、ガイドは変えない）

## 2. 入力

- indie の指摘（2026-11-29）: specdojo の各種ガイドの一部の記述が古くなっている。直す点を洗い出して todo にまとめてほしい
- 対象のガイド（docs/ja/specdojo/guides/ の下）: quick-start-guide・civic-tech-starter-guide・kata-guide・waza-guide・ryu-guide・practice-system-composition-guide・use-case-guide・orchestrator-operation-guide
- 「実践の型」の言い方は PJR-SV58 で決めるため、この調査では拾わない。specdojo-overview-guide は PJR-R6XC で見直したため対象外
- 担当・期限は未定

## 3. 完了条件

- 対象のガイド（入力に挙げたもの）を 1 本ずつ読み、今の仕組みと違う記述を洗い出す。今の仕組みは、`npx specdojo <command> --help` の出力、コマンドリファレンス、設定リファレンス、ほかの運用ガイドの今の版で確かめ、必要ならコードを読む。
- 洗い出した点を、個票の対応結果にガイドごとの表で書く。列は、No・章・古い記述の要約・今の仕組み・根拠（確かめたコマンドの出力、または文書の名前と章）・直し方の案・直す量（小・中・大）とする。
- 確かめられなかった点は「未確認」と書き、推測で古いと判定しない。直す点がなかったガイドも、確かめたことを書く。
- ガイドどうしの食い違いと重複、存在しない id を指す wikilink も拾い、同じ表に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は拾わない（用語は別の decision で決める）。
- 直す点を、修正の todo に分ける案（まとまりごとの対象のガイドと、直す量の見込み）として個票の対応結果に書く。
- ガイドとほかの文書は変えない。変えるのはこの個票だけとする。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                 | 担当         | 状態 | メモ                                             |
| --- | ---------------------------------------------------- | ------------ | ---- | ------------------------------------------------ |
| 1   | 対象のガイドを今の仕組みと照らし、直す点を表に書く   | BA           | done | 対応結果の「ガイドごとの調査結果」に記載した。   |
| 2   | 修正の todo に分ける案を書く                         | BA           | done | 対応結果の「修正の todo に分ける案」に記載した。 |
| 3   | `lint:md`・`validate:history-links` と親の検証を通す | BA           | open | executor は実行せず、親 runner が実行する。      |
| 4   | 結果から修正の todo を起票し、indie に見せる         | orchestrator | open | orchestrator の作業のため executor は行わない。  |

## 5. 対応結果

### 5.1. 調べ方

- 対象 8 本を全文読み、`npx specdojo <command> --help`、コマンドリファレンス、設定リファレンス、ディレクトリレイアウトリファレンス、登録簿運用ガイドの今の版、`package.json`、`src/commands/init.ts` と照らした。
- 本文中の wikilink 全件（ガイド 21 本、rulebook・standard・philosophy・reference など）が実在する id を指すことを、frontmatter の `id` との突き合わせで確かめた。存在しない id を指すものはなかった。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は拾っていない。
- 直す量は、小（数行）・中（1 節の書き直し）・大（複数節）とする。

### 5.2. ガイドごとの調査結果

#### 5.2.1. quick-start-guide

| No   | 章                           | 古い記述の要約                                                                                                 | 今の仕組み                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 根拠                                                                                                              | 直し方の案                                                                                       | 直す量 |
| ---- | ---------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------ |
| QS-1 | 1.1 導入と起動コマンド       | `init` の対話例が、`Project name` の次に `Create a project register?` を聞く流れで、言語と Slidev の質問がない | project 名の後に `Kata language (ja / en) [ja]:` を聞き、Git hook の後に `Set up Slidev for kata?` を聞く                                                                                                                                                                                                                                                                                                                                                                                                | `src/commands/init.ts` の 293 行・353 行、コマンドリファレンス「init / config / project」の `init` の説明         | 例に 2 つの質問行を足す。`npx specdojo init --help` の `--kata-locale`・`--slidev` も案内する    | 小     |
| QS-2 | 3.4 その他の種別と運用ガイド | 種別表で `note` の完了時の状態を `open`（蓄積）としている                                                      | `register close` の遷移後は `done` で、`note` は `conclusion` が必須                                                                                                                                                                                                                                                                                                                                                                                                                                     | `npx specdojo register close --help`（`done or decided`）、登録簿運用ガイド「状態遷移とコマンド」の表             | `note` を `done`（`conclusion` を残す）に直し、蓄積の説明は登録簿運用ガイドへ寄せる              | 小     |
| QS-3 | 全体                         | 食い違いの有無の確認                                                                                           | 次を確かめ、今の仕組みと一致した: `register add`・`register close`・`exec run --register --worktree`・`exec scheduler`・`exec claim`・`exec complete`・`exec refresh`・`schedule strategy generate`・`build --only schedule --track --force`・`routine validate`・`routine list`・`routine run --id`・`--due`・`config scaffold --workspace`・`doctor` の各コマンドとオプション、`orch:*` スクリプト名、Node.js 22.17 以上、`generated/pjr-index.md`・`pm-issue-log.md`・`pm-decision-log.md` の置き場所 | 各コマンドの `--help`、`package.json` の `engines`、`ls` による実ファイル確認、ディレクトリレイアウトリファレンス | なし                                                                                             | -      |
| QS-4 | 5.3                          | `exec scheduler` は `npx specdojo exec --help` の一覧に出ない                                                  | `exec scheduler --help` は動き、コマンドリファレンスにも載っている                                                                                                                                                                                                                                                                                                                                                                                                                                       | `npx specdojo exec scheduler --help`                                                                              | 未確認: 一覧から隠している意図か、漏れかは確かめていない。ガイドは変えず、CLI 側の扱いを確認する | 未確認 |

#### 5.2.2. civic-tech-starter-guide

| No   | 章   | 古い記述の要約 | 今の仕組み                                                                                                                                                                                                                                 | 根拠                                                                                                                                      | 直し方の案 | 直す量 |
| ---- | ---- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------ |
| CT-1 | 全体 | 直す点なし     | 次を確かめ、一致した: 用語表と 2 章・3 章の rulebook 15 件の wikilink、決定記録（`dec`）の型が非推奨という説明、`track の仕事を epic と子 todo で管理する` の節、`exec run`・`register add` の説明先、`_ASSUMPTION_`・`_UNDECIDED_` の扱い | `docs/ja/specdojo/rulebooks/dec-rulebook.md` の `status: deprecated`、登録簿運用ガイドの 1.4 の見出し、各 rulebook の frontmatter の `id` | なし       | -      |

#### 5.2.3. kata-guide

| No   | 章                   | 古い記述の要約                                                             | 今の仕組み                                                                                                                                                                                          | 根拠                                                                                                             | 直し方の案                                                                                                             | 直す量 |
| ---- | -------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------ |
| KG-1 | 2 実践の型を作る条件 | kata の配置を `docs/ja/specdojo/...` だけで説明している                    | `kata_locale` で選んだ言語の `docs/<locale>/specdojo/<種類>s/` を先に探し、無ければ `ja` に戻る                                                                                                     | コマンドリファレンス「kata」、設定リファレンスの `kata_locale`                                                   | 配置の説明に言語の variant を 1 文足し、設定リファレンスへ誘導する                                                     | 小     |
| KG-2 | 2、5                 | 「0.4.4 のあいだは旧 `docs/ja/kata/` も読む」と書いている。今の版は 0.10.0 | 設定リファレンスとコマンドリファレンスも同じ文言で、旧配置の定数は `src/kata/authoring.ts` に残る。旧配置を今も読むかは未確認                                                                       | `package.json` の `version`（0.10.0）、`CHANGELOG.md` の 0.4.4、`src/kata/authoring.ts` の 16 行                 | 未確認: 読み取りの有無を実装で確かめたうえで、3 文書（kata-guide・設定リファレンス・コマンドリファレンス）を同時に直す | 未確認 |
| KG-3 | 全体                 | 食い違いの有無の確認                                                       | 次を確かめ、一致した: 4 章の `config scaffold --slidev`・`init` の既定、6.4 の agent 名（`sol-executor`・`opus-executor`）、6.1 の用語集のパス、`kata eject`・`kata install --all` の挙動、wikilink | `.specdojo/agent-members.yaml`、`docs/ja/product/010-business-specs/060-glossary/`、コマンドリファレンス「kata」 | なし                                                                                                                   | -      |

#### 5.2.4. waza-guide

| No   | 章                     | 古い記述の要約                                                                                                                                            | 今の仕組み                                                                                                                                                                                                              | 根拠                                                                                                                                                 | 直し方の案                                                                                                                                                               | 直す量 |
| ---- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ |
| WG-1 | 1 CLI の役割           | `where` の種類を 6 つ（`exec`・`catalog`・`schedule`・`timeline`・`job`・`routine`）とし、「旧 `<種類> where` は 1 版の移行期間後に削除する」と書いている | 種類は 7 つで `playbook` が加わった。旧 `catalog where` は消え、サブコマンドの一覧に出ない                                                                                                                              | `npx specdojo where --help`、`npx specdojo catalog where --help`（`where` なし）、コマンドリファレンス 1.1                                           | 種類に `playbook` を足し、移行期間の文を削る                                                                                                                             | 小     |
| WG-2 | 2 標準ディレクトリ構成 | `execution/` 配下を `exec/{events,plans,results,.locks}` と `generated/` だけで描いている                                                                 | 実行記録は `execution/runs/<origin>/<item>/<run>/` に `plan.md`・`result.md` を置く。この個票の実行もこの配置を使っている                                                                                               | この plan の `result` パス（`execution/runs/register/PJR-ECY2/...`）、`quick-start-guide` 5.4 の `runs/schedule/<task-id>/<run-id>/`                 | ツリーに `runs/` を足し、`exec/plans`・`exec/results` の扱いは実装で確かめてから決める。ディレクトリレイアウトリファレンスも `runs/<origin>/` を欠いているため同時に直す | 中     |
| WG-3 | 1.1 技の名前           | 「講評 = `review`」を CLI の機能の列に置いている                                                                                                          | `npx specdojo --help` の最上位コマンドに `review` はなく、`register review`（状態遷移）と `exec` の review mode がある                                                                                                  | `npx specdojo --help`、`npx specdojo register --help`                                                                                                | 未確認: 愛称の対応表の意図かもしれない。列の見出しを「対応する機能」に変えるかを PJR-SV58 の用語の決定と合わせて判断する                                                 | 未確認 |
| WG-4 | 全体                   | 食い違いの有無の確認                                                                                                                                      | 次を確かめ、一致した: 設定例のキー、プロジェクト解決順序、代表フローの `register scaffold`・`catalog scaffold`・`build --only schedule --track --force`・`exec refresh`・`exec run --auto --parallel`、`exec run --job` | `npx specdojo exec run --help`、`npx specdojo build --help`、`npx specdojo register --help`、設定リファレンスの `project_context`・`viewpoints_path` | なし                                                                                                                                                                     | -      |

#### 5.2.5. ryu-guide

| No   | 章       | 古い記述の要約                                                                                                                                | 今の仕組み                                                                                                                                                                                               | 根拠                                                                                                                                                  | 直し方の案                                                                                   | 直す量 |
| ---- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------ |
| RG-1 | 1.1、1.2 | approach の一覧に `catalog-planning`・`strategy-planning` がない                                                                              | `register add --approach` はこの 2 つも受け付け、`xep-catalog-planning-template.md`・`xep-strategy-planning-template.md` もある。ほかのガイドとコマンドリファレンスは説明している                        | `npx specdojo register add --help`、`docs/ja/specdojo/exec-templates/`、`schedule-design-guide`・`exec-operation-guide`・コマンドリファレンスでの言及 | 1.2 に「計画の作成」の小節を足し、目的の分岐図にも載せる。説明が重なる箇所は参照に置き換える | 中     |
| RG-2 | 1.2 の表 | `condense` の対応テンプレートが `xep-condense-template.md`・`xer-condense-template.md` とコード表記で、ほかの行のリンクと書き方が揃っていない | 両ファイルは実在する                                                                                                                                                                                     | `docs/ja/specdojo/exec-templates/`                                                                                                                    | 他の行と同じ形式（edit・result へのリンク）にそろえる                                        | 小     |
| RG-3 | 全体     | 食い違いの有無の確認                                                                                                                          | 次を確かめ、一致した: テンプレートのファイル名（`xep-*`・`xrp-*`・`xer-human-*`）、`improve-kata`・`bootstrap-kata-set` の意図名、`--target`・`--source`・`--target-path`・`--target-rulebook`、wikilink | `docs/ja/specdojo/exec-templates/`、`schedule-design-guide` の `TaskIntent` の節、`register add --help`                                               | なし                                                                                         | -      |

#### 5.2.6. practice-system-composition-guide

| No   | 章           | 古い記述の要約                                                                                                                                             | 今の仕組み                                                                                                             | 根拠                                                           | 直し方の案                                                                                           | 直す量 |
| ---- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------ |
| PC-1 | 1 型とは     | 配置を `docs/ja/specdojo/<種類>s/...` だけで説明している                                                                                                   | `kata_locale` により `docs/<locale>/specdojo/` の variant を先に探す                                                   | 設定リファレンスの `kata_locale`、コマンドリファレンス「kata」 | KG-1 と同じ 1 文を足す。重複させず設定リファレンスへ誘導する                                         | 小     |
| PC-2 | 1.1          | 「0.4.4 では移行互換として旧配置も読む」と書いている                                                                                                       | KG-2 と同じ（未確認）                                                                                                  | KG-2                                                           | KG-2 と同時に直す                                                                                    | 未確認 |
| PC-3 | 本文全体と 5 | 文書へのリンクが `[ ](ryu-guide.md)` 形式の Markdown リンクで、wikilink と混在する。kata-guide・ryu-guide・waza-guide・orchestrator-operation-guide も同じ | 同じ guides 配下でも quick-start-guide・use-case-guide・civic-tech-starter-guide は wikilink                           | 各ガイドの本文                                                 | 履歴蓄積ファイルではないため必須ではない。1 つの修正 todo で wikilink に統一するか、現状維持を決める | 中     |
| PC-4 | 全体         | 食い違いの有無の確認                                                                                                                                       | 8 種別の数と表、成果物との紐付け、`deliverable scaffold` の template 解決は、コマンドリファレンス 3 章の説明と一致した | コマンドリファレンス「catalog / deliverable」                  | なし                                                                                                 | -      |

#### 5.2.7. use-case-guide

| No   | 章                | 古い記述の要約                                                                                                                                     | 今の仕組み                                                                                                                                                                                                                                                                       | 根拠                                                                               | 直し方の案                                                                                                           | 直す量 |
| ---- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------ |
| UC-1 | 1.2 の折りたたみ  | `npx specdojo schedule build --project prj-0001 --track lp [--dry-run]` を実行する手順になっている。本文の「`schedule build` で…計画します」も同じ | `schedule` のサブコマンドは `strategy` だけで、track の生成は `build --only schedule --track <track>`                                                                                                                                                                            | `npx specdojo schedule --help`、`npx specdojo build --help`、quick-start-guide 5.3 | 手順を `npx specdojo build --only schedule --project prj-0001 --track lp [--dry-run]` に直す。本文の言い方も合わせる | 小     |
| UC-2 | 1.1               | 「Quick Start ガイドの『準備』とプロダクト接続の手順を使う」と書いている                                                                           | quick-start-guide に「準備」という見出しはない。導入は「導入とオーケストレーターの起動」、接続は「管理対象リポジトリと Git flow の設定」                                                                                                                                         | quick-start-guide の見出し                                                         | 参照先を実際の見出しの名前に直す                                                                                     | 小     |
| UC-3 | 2.2 〜 4.6        | 起票の例は `--by specdojo-orchestrator --commit` を使う。decision の完了は「状態を進める」とだけ書き、コマンドを示さない                           | `register close --status decided --conclusion` が現行。quick-start-guide 3.3 は示している                                                                                                                                                                                        | `npx specdojo register close --help`、quick-start-guide 3.3                        | 2.6 の説明に `register close --status decided` を 1 行足すか、quick-start-guide 3.3 を参照する                       | 小     |
| UC-4 | 2.2 〜 4.2 の対話 | 先頭の話者が「利用者」で、quick-start-guide などの chat は「あなた」                                                                               | Markdown 記述ルールの対話ブロックは「あなた」「利用者」「ユーザー」のどれも右側として扱う                                                                                                                                                                                        | `.github/instructions/markdown.instructions.md` の 6.1                             | 食い違いは描画に影響しない。直さないか、「あなた」に統一するかを修正 todo で決める                                   | 小     |
| UC-5 | 全体              | 食い違いの有無の確認                                                                                                                               | 次を確かめ、一致した: `exec status --state todo`、`exec refresh`、`exec run --task --worktree`、`exec run --register --worktree`、`repos` の設定キー、`branch-only`、`routine run --due`、成果物 id（`prj-scope`・`prj-charter`・`ccd`・`cdsd`・`prj-overview`）の実在、wikilink | 各コマンドの `--help`、設定リファレンス、`docs/ja/specdojo/rulebooks/`             | なし                                                                                                                 | -      |

#### 5.2.8. orchestrator-operation-guide

| No   | 章                 | 古い記述の要約                                                                                                                                             | 今の仕組み                                                                                                                                                                                                                                                                    | 根拠                                                                                          | 直し方の案                                                                                             | 直す量 |
| ---- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------ |
| OG-1 | 3.1 の対比表       | 登録簿の状態遷移を `open` → `in-progress` → `resolved` / `closed` 等としている                                                                             | 状態は `open`・`in-progress`・`waiting`・`review`・`decided`・`done`・`deferred`・`rejected`。`resolved`・`closed` はない                                                                                                                                                     | `npx specdojo register add --help`（`--status`）、登録簿運用ガイド「状態遷移とコマンド」      | 実在の状態に直し、詳細は登録簿運用ガイドへ誘導する                                                     | 小     |
| OG-2 | 3.1 の対比表       | 個票の命名を `pjr-XXXX-<topic>.md` とし、一覧を `pjr-index.md` と書く                                                                                      | 個票は `pjr-<id>-<topic>.md`（例: `pjr-ecy2-guides-audit-intro.md`）、一覧は `controls/project-register/generated/pjr-index.md`                                                                                                                                               | `ls docs/ja/projects/prj-0001/controls/project-register/`、ディレクトリレイアウトリファレンス | 表記を `pjr-<id>-<topic>.md` と `generated/pjr-index.md` に直す。`PJR-XXXX` の表記は他の箇所に合わせる | 小     |
| OG-3 | 全体（1 章、2 章） | `specdojo orchestrator` のサブコマンド `night`・`handoff`・`integration-tests`・`watch-scan`・`watch-pause`・`watch-resume`・`watch-status` に触れていない | 今のコマンドはこれらを持ち、登録簿運用ガイド・exec 運用ガイド・コマンドリファレンスが説明している                                                                                                                                                                             | `npx specdojo orchestrator --help`                                                            | 「次に読む文書」に、夜間・見張りの説明先（登録簿運用ガイド 3 章、コマンドリファレンス）を 1 行足す     | 小     |
| OG-4 | 2.2 Codex 拡張     | 「VS Code 拡張で名前付き agent を選べるかは、2026-10 時点で未確認」                                                                                        | 今回は公式文書を確かめていない                                                                                                                                                                                                                                                | -                                                                                             | 未確認: 次の見直しの際に公式文書で確かめ、結果に応じて書き直す                                         | 未確認 |
| OG-5 | 2.3 agy            | `agy --settings … -i …` の引数の説明                                                                                                                       | agy は未導入で `agy --help` を実行できない                                                                                                                                                                                                                                    | -                                                                                             | 未確認: 引数は 2026-11-28 に確認済みと本文に記載がある。再確認は agy を使える環境で行う                | 未確認 |
| OG-6 | 全体               | 食い違いの有無の確認                                                                                                                                       | 次を確かめ、一致した: 2 章の `orch:*` スクリプト 14 件（`package.json`）、`tools/worktree/open-agent-worktree.sh`、5 章の SSOT とラッパーのパス、`npm run orchestrator:sync`・`lint:orchestrator-sync`、`exec release --force`・`--reset-worktree`・`--all-blocked`、wikilink | `package.json`、`ls`、`npx specdojo exec release --help`                                      | なし                                                                                                   | -      |

#### 5.2.9. ガイドどうしの食い違いと重複

| No  | 章                                                                                    | 古い記述の要約                                     | 今の仕組み             | 根拠       | 直し方の案                                               | 直す量 |
| --- | ------------------------------------------------------------------------------------- | -------------------------------------------------- | ---------------------- | ---------- | -------------------------------------------------------- | ------ |
| X-1 | quick-start-guide 3.4 と登録簿運用ガイド                                              | `note` の完了時の状態が食い違う                    | QS-2 と同じ            | QS-2       | QS-2 で解消する                                          | 小     |
| X-2 | waza-guide 2 とディレクトリレイアウトリファレンス                                     | どちらも `execution/runs/<origin>/` を描いていない | WG-2 と同じ            | WG-2       | WG-2 で同時に解消する                                    | 中     |
| X-3 | kata-guide・practice-system-composition-guide・設定リファレンス・コマンドリファレンス | 「0.4.4 のあいだ」の文言が 4 文書に重複している    | KG-2 と同じ            | KG-2       | 実装を確かめたうえで、1 文書に正本を置いて他は参照にする | 中     |
| X-4 | 存在しない id を指す wikilink                                                         | なし                                               | 8 本すべてで解決できた | 5.1 の方法 | なし                                                     | -      |

### 5.3. 修正の todo に分ける案

| 案  | まとまり                             | 対象のガイド                                                                                                 | 含む指摘                      | 直す量の見込み                                        |
| --- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ----------------------------- | ----------------------------------------------------- |
| A   | 手順・コマンドの誤り                 | `use-case-guide`                                                                                             | UC-1・UC-2・UC-3              | 小                                                    |
| B   | 登録簿の状態・命名の記述             | `orchestrator-operation-guide`、`quick-start-guide`                                                          | OG-1・OG-2・OG-3、QS-2（X-1） | 小                                                    |
| C   | 初期設定の対話・`where` の最新化     | `quick-start-guide`、`waza-guide`                                                                            | QS-1、WG-1                    | 小                                                    |
| D   | 実行記録の配置の最新化（参照も含む） | `waza-guide`、ディレクトリレイアウトリファレンス                                                             | WG-2（X-2）                   | 中                                                    |
| E   | approach の一覧の補完                | `ryu-guide`                                                                                                  | RG-1・RG-2                    | 中                                                    |
| F   | kata の言語 variant と旧配置の記述   | `kata-guide`、`practice-system-composition-guide`（設定リファレンス・コマンドリファレンス）                  | KG-1・KG-2・PC-1・PC-2（X-3） | 中（KG-2 は先に実装の確認が要る）                     |
| G   | リンク記法の統一（任意）             | `practice-system-composition-guide`、`kata-guide`、`ryu-guide`、`waza-guide`、`orchestrator-operation-guide` | PC-3                          | 中。着手するかを先に決める                            |
| H   | 未確認の確認                         | `quick-start-guide`、`waza-guide`、`orchestrator-operation-guide`                                            | QS-4、WG-3、OG-4、OG-5        | 小。QS-4 は CLI 側の確認、WG-3 は PJR-SV58 の決定の後 |

- 案 A・B・C は同じ作業者が 1 度にまとめて進めてもよい。案 D・F は複数文書にまたがるため、ほかのガイドの修正と衝突しないよう単独の todo にする。
- 案 C と案 H の WG-3 は用語の決定（PJR-SV58）の後に着手する。civic-tech-starter-guide は修正なし。

### 5.4. CHANGELOG に書く事項

なし

### 5.5. 判断した点

- 案 E は、ryu-guide が `catalog-planning`・`strategy-planning` を説明していない点を、実装の欠落ではなく説明の不足として扱った（ほかのガイドには説明があるため）。
- 「0.4.4 のあいだ」は、実装で旧配置を今も読むかを確かめられなかったため、古いと判定せず「未確認」とした。
- 愛称の対応表（WG-3）は、用語の決定（PJR-SV58）の対象と重なるため、直し方を決めずに「未確認」とした。
- `lint:md`・`validate:history-links` と親の検証は、親 runner が実行するため、この個票では実行結果を書いていない。

## 6. 関連ドキュメント

- `specdojo:quick-start-guide`
- `specdojo:civic-tech-starter-guide`
- `specdojo:kata-guide`
- `specdojo:waza-guide`
- `specdojo:ryu-guide`
- `specdojo:practice-system-composition-guide`
- `specdojo:use-case-guide`
- `specdojo:orchestrator-operation-guide`
- `specdojo:command-reference`
- `specdojo:specdojo-config-reference`
- `specdojo:register-operation-guide`
