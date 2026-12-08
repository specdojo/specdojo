---
specdojo:
  id: prj-0001:pjr-4kje-draft-audit-results
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: note
  item_status: open
  priority: medium
  registered_at: "2026-12-07T22:34:20Z"
  derived_from:
    - PJR-S3PZ
---

# PJR-4KJE 移す前の下書きの監査（作業 27）の結果

## 1. メモ

### 1.1. 2 つが一致した重い指摘

| No  | 指摘                                                                                                                                                                                              | F              | S              | 重さ   | 直す場所                                                    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | -------------- | ------ | ----------------------------------------------------------- |
| 1   | `specdojo-specdojo` の `package.json` が手元の tarball（`file:/workspaces/.../staging7/*.tgz`）に依存し、clone した人と CI の `npm ci` が通らない。新しいサブコマンドを使うため、未公開の版が要る | AUD-01         | AUD-01         | 高     | 依存の方式を決める（公開を先にするか、隣の clone を使うか） |
| 2   | Job が旧前提。grade の 2 つの Job が project に無い `npm run build` を呼ぶ。夜の統合テストの Job に `--repo cli` が無い                                                                           | AUD-03         | AUD-02・03     | 高     | 作業 22 を今の develop で直す                               |
| 3   | devcontainer と cron が旧パス（`/workspaces/specdojo-workspace/specdojo`）固定。cron は project の無い cli で `routine run --due` を呼ぶ                                                          | AUD-04         | AUD-04・05     | 高     | 作業 22。devcontainer の置き場を決める                      |
| 4   | リリースの道具（`tools/release/publish.mjs`）が `project/prj-0001/develop` 固定。最初の main・タグ・`site/next` の順番が未定                                                                      | AUD-06         | AUD-06         | 高     | 作業 23 を今の develop で直す                               |
| 5   | URL が旧リポジトリのまま（package の repository・homepage・bugs、文書サイトの base、README）。拡張に repository が無い                                                                            | AUD-07         | AUD-08・14     | 高     | 作業 20                                                     |
| 6   | 戻し方が書かれていない。新しい側は履歴が別で merge で戻せず、パスの書き換えの逆の手段も無い                                                                                                       | AUD-15         | AUD-10         | 高     | 作業 12 を push の前に済ませ、手元で 1 回試す               |
| 7   | agent の設定・運用メモ・release skill・push の範囲に旧前提（`node dist/specdojo.js`・`npm start`・`project/prj-0001/develop`）が残る                                                              | AUD-12         | AUD-07         | 中〜高 | 作業 6・10                                                  |
| 8   | README・CONTRIBUTING・拡張の README・文書の編集ガイドが、分けた後の導入の手順になっていない                                                                                                       | AUD-05・08・09 | AUD-11・12・13 | 中     | 今の develop と下書きの両方                                 |
| 9   | 全件を流す CI が無い。拡張に CI も dependabot も無く、親の検証に `repo: vscode` が無い                                                                                                            | AUD-08・14     | AUD-15         | 中     | 作業 21・19                                                 |
| 10  | dependabot の `directories` に拡張が残る（下書きのスクリプトが `directory` だけを見ていた）                                                                                                       | AUD-14         | AUD-16         | 低     | 下書きのスクリプト                                          |
| 11  | docs-lint・docs-site に個別の CHANGELOG が無い                                                                                                                                                    | AUD-17         | AUD-17         | 低     | 移した後                                                    |

### 1.2. 片方だけの指摘

| No  | 指摘                                                                                                                                        | 出した方         | 重さ | 見立て                                                                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ---- | ------------------------------------------------------------------------------------------------------ |
| 12  | 下書きに試しの `exec run` の commit が残る                                                                                                  | F AUD-02         | 高   | 試しの下書きのためで、本番の下書きは作り直す。照合の表に「最初の commit と設定の commit だけ」を入れる |
| 13  | `specdojo-specdojo` の `.gitignore` に、agent の認証・セッション・ロック・`.env.*` などの行が無い                                           | F AUD-10         | 中   | 採る。下書きのスクリプトで cli の行を写す                                                              |
| 14  | `specdojo-specdojo` に `.prettierignore` が無く、hook の prettier が実行記録を書き換えうる                                                  | F AUD-11         | 中   | 採る。下書きのスクリプトに足す                                                                         |
| 15  | `exec-defaults` の `lint-md`・`lint-fm` の `paths` が project で発火せず、project の文書の図が検査されない                                  | F AUD-13         | 低   | 採る。下書きのスクリプトで直す                                                                         |
| 16  | 伏せ字の形が作業表（`<メールアドレス>`）と違う（`user@example.invalid`）。`opencode.json`・`.codex/config.toml` の手元の model の設定も入る | F AUD-16         | 低   | 山括弧は文書の検査で落ちるため変えた。利用者に確かめる                                                 |
| 17  | 文書サイトの CI が隣の project を取得せず、手元と CI で外部リンクの解決が変わる                                                             | S AUD-09         | 中   | 採る。作業 20・21                                                                                      |
| 18  | `docs/` が 305 MB、`executor.log` が約 4,200 件                                                                                             | F AUD-17・S 確認 | 低   | 移した後（PJR-4FZY）                                                                                   |

### 1.3. 問題が無かったこと（2 つで一致）

- npm の 3 パッケージ（997・33・38 件）と VSIX の中身に、project の記録・テスト・生成物・source map の混入は無い。
- 個人のメールアドレスと手元のホームのパスは伏せ字になり、秘密の形の文字列はテストのダミーだけ。
- `specdojo-specdojo` の hook と workflow は、導入した `node_modules/specdojo` を使い、`dist/`・`src/` に頼らない。

## 2. 入力

- Fable は claude -p --model fable（読み取り専用の道具だけ）、sol は codex exec --sandbox read-only で、staging7 を cwd にして起動した。報告の原文は tmp/orchestrator/logs/staging7/audit-fable.md・audit-sol.md（git の管理外）

## 3. 背景・文脈

PJR-S3PZ 作業 27 の結果。2026-12-08 に、完成形の下書き（staging7、`tmp/orchestrator/draft/make_drafts.py` で作成、手元だけ）を Fable（claude、読み取り専用）と sol（codex、read-only の sandbox）で別々に監査した。観点は、初めて使う人・公開と配布・運用・戻し方・混入の 5 つ。2 つとも「今の下書きのままでは公開へ進めない」と結論した。指摘の突き合わせは次の表のとおり（F = Fable の AUD 番号、S = sol の AUD 番号）。

## 4. フォローアップ

2026-12-08 夜に、指摘を直した下書き（staging10）を同じ観点で Fable と sol に再監査させた（報告の原文は `tmp/orchestrator/logs/staging10/audit-*.md`、git の管理外）。

- 前回の 18 件のうち、No.2・10・12・13・14・15 は 2 つの監査とも「直った」と判定した。No.1・4・5 は移す日の手順（公開を先にする順番・URL）で扱う。No.3・7・8・9 は一部が残った。
- 新しい指摘のうち 2 つで一致したもの: devcontainer の `post-create.sh` が project で `npm run build` と `npm link` を流す、cli の `deploy.yml` が移した `.devcontainer/install-d2.sh` を呼ぶ、volume の準備に旧パスと拡張の漏れ（下書きのスクリプトの `zip` の切り捨て）、release の skill の作業の場所、戻し方の同期ブランチの増分と merge の差分、agent の指示の残り（copilot の英語の文・cli の `CLAUDE.md`・`AGENTS.md`）、拡張の親の検証が無い。
- 片方だけで採ったもの: translate の Job が新しい cli の履歴に `HEAD~1` が無く止まる（sol）、VSIX に `.github/` が入る（sol）、作業表の clone が公開より先にある（Fable）。
- 対応: 下書きのスクリプト（`tmp/orchestrator/draft/make_drafts.py`）と PJR-S3PZ の作業表・戻し方に入れた。release の skill の直しは移す日の設定の差分で示す。拡張の親の検証は PJR-4FZY（移した後）に回す。

## 5. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
