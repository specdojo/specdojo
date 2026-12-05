---
specdojo:
  id: prj-0001:pjr-268c-update-review-hooks-workflows-devcontainer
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
  registered_at: "2026-12-01T11:35:43Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T12:04:54Z"
  conclusion: update が、provider の配布物に加えて lefthook.yml と hook の入口（tools/ の 4 つ）、GitHub の workflow、devcontainer のファイルを新しい版の原本と比べ、示して書き換えを尋ねるようにした。
---

# PJR-268C specdojo update が lefthook・workflow・devcontainer の配布物も見るようにする

## 1. 概要

update は agent の定義と skill しか新しい版と比べないため、配った lefthook.yml・GitHub の workflow・devcontainer のファイルの更新が既存の利用者に届かない。これらも比べて示し、書き換えを尋ねる。

## 2. 入力

- v0.12.0 では M3G0 で配る lefthook.yml と workflow が変わる。今の update は CHANGELOG の該当行を示すだけで、既存の利用者に新しい検査が入らない（2026-12-01 の確認）。
- v0.12.0 に入れる（2026-12-01 の利用者の判断）。

## 3. 完了条件

- `specdojo update` が、provider の配布物（agent の定義と skill）に加えて、`init` と `config scaffold` で配った `lefthook.yml`・GitHub の workflow・devcontainer のファイル（`devcontainer.json`・`post-create.sh` など）を、新しい版の原本と比べて示すようにする。
- 違うファイルは、provider の配布物と同じく、手で直していないもの（今の版の原本のまま）と手で直したものを分けて示し、書き換えるかを尋ねる。手で直したものは尋ねずに上書きしない。`--dry-run` と `--no-interactive` では一覧を示すだけにする。
- 原本が利用リポジトリの設定（project ID、provider、preset、`sync` の有無など）から生成されるファイルは、今の設定で原本を作ってから比べる。生成の条件が分からないものは比べずに、その旨を示す。
- 単体テストで、変わっていない・手で直していない・手で直した・無いの 4 つの場合を確かめる。空のリポジトリで前の版の配布物を置き、`update --dry-run` で一覧に出ることを確かめる。
- `update` の動きを書いたガイドとコマンドリファレンスを直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-01）: 1 回目は `lefthook.yml` だけを比べ、lefthook と一緒に配る hook の入口のファイル（`LEFTHOOK_TOOL_FILES` の `install-lefthook.mjs`・`specdojo-pre-commit.mjs`・`specdojo-pre-push.mjs`・`specdojo-evidence-scan.mjs`、置き場は `tools/`）を比べていなかった。これらも lefthook の配布物として比べ、示し、書き換えを尋ねる。手で直していない・手で直した・無いの区別は `lefthook.yml` と同じにする。単体テストで、hook の入口のファイルが古い版のときに一覧に出ることを確かめる。1 回目の変更は崩さない。

## 4. 作業内容

| No  | 作業                                                                                | 担当 | 状態 | メモ                                                                        |
| --- | ----------------------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------- |
| 1   | `devcontainer scaffold` の描画を `renderDevcontainerFiles` に分け、書き込みと分ける | DEV  | done | `src/devcontainer/scaffold.ts`                                              |
| 2   | `lefthook.yml`・workflow・`.devcontainer/` を新旧の版で生成して比べる処理を追加     | DEV  | done | `src/update/generated-drift.ts`、`src/update/run.ts`                        |
| 3   | 単体テスト（4 つの場合と dry-run の一覧）を追加                                     | DEV  | done | `tests/src/update/generated-drift.test.ts`、`tests/src/update/run.test.ts`  |
| 4   | ガイドとコマンドリファレンスを直す                                                  | DEV  | done | quick-start-guide、command-reference の update の章                         |
| 5   | `npm run typecheck`・`lint:ts`・`test:unit` を実行                                  | DEV  | done | すべて通過                                                                  |
| 6   | 2 回目: hook の入口のファイル（`tools/*.mjs` 4 本）を lefthook の配布物として比べる | DEV  | done | `src/update/generated-drift.ts`、`tests/src/update/generated-drift.test.ts` |

## 5. 対応結果

`specdojo update` が、provider の配布物に加えて `lefthook.yml`・`.github/workflows/specdojo-checks.yml`・`.devcontainer/` 配下（`devcontainer.json`・`post-create.sh`・`tmux.conf`・`emacs/init.el`・`vim/vimrc`・`remote-host/*.sample`）を比べるようにした。

- 原本が無く設定から生成されるため、`.specdojo/specdojo.config.json` と既存ファイルから条件（`--protect-main`、devcontainer の preset・provider・editor・tmux・cron・ollama・workspace 名）を読み取り、前の版と上げる先の版の両方で生成して比べる。前の版の生成は、更新で dist が置き換わる前に済ませる。
- 前の版の生成結果のままなら手で直していないもの、違えば手で直したものとして示す。`--dry-run`・`--no-interactive`・非 TTY は一覧と上書きコマンドの案内だけを出す。設定ファイルが無い、`devcontainer.json` を読めないなど条件が分からないものは比べず、理由付きで「比べなかった配布物」に示す。
- 新しい版の描画は、取り出したパッケージの `dist` の関数を使う（動いている版が古くても新しい生成結果で比べるため）。依存を引けるよう、一時の置き場へ利用リポジトリの `node_modules` を symlink する。`dist` が無い、または関数が無い版は、動いている版の関数で描画する。

2 回目（2026-12-01）: `lefthook.yml` があるリポジトリで、`LEFTHOOK_TOOL_FILES` の 4 本（置き場は `tools/`）も、前の版・上げる先の版のパッケージの `templates/lefthook/tools` を原本として比べる。分け方（手で直していない・手で直した・無い）は `lefthook.yml` と同じ。単体テストに、古い版のまま（stale）と手で直した（modified）場合を追加した。1 回目の変更は変えていない。

### 5.1. CHANGELOG に書く事項

- 区分: Changed
- 行の文案: `specdojo update` が、`init` と `config scaffold` で配った `lefthook.yml`・`.github/workflows/specdojo-checks.yml`・`.devcontainer/` 配下のファイルも新しい版と比べ、手で直していないものと手で直したものを分けて示し、書き換えを尋ねるようにしました。

### 5.2. 決めたこと

- `.vscode/extensions.json` は利用者の内容と混ぜて書くため比べない。
- `lefthook.yml`・workflow・`devcontainer.json` が無いリポジトリは、その配布物を使っていないとみなして比べない（新しく配るファイルの提案もしない）。
- 保護された設定と `CHANGELOG.md` は変更していない。

### 5.3. 残課題

- 実際の 0.11 から 0.12 への更新での実機確認は未実施。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]
