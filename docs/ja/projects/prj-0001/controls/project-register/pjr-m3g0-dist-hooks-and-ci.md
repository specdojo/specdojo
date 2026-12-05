---
specdojo:
  id: prj-0001:pjr-m3g0-dist-hooks-and-ci
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T22:51:34Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-30T01:15:41Z"
  conclusion: 配る lefthook に認証情報の検査・登録簿の専用ブランチの確かめ・pre-push の検査を足し、--protect-main と --github-actions で選んで生成できるようにした
---

# PJR-M3G0 配る lefthook に認証情報と登録簿の検査と pre-push を足し、GitHub Actions の workflow を選んで生成できるようにする

## 1. 概要

利用者のリポジトリに配る lefthook は pre-commit の一部だけで、実行記録の認証情報の検査・登録簿の専用ブランチの確かめ・pre-push の検査を配っていない。GitHub Actions の workflow も配っていない。これらを配る範囲に入れる

## 2. 入力

- indie の提起（2026-11-30）: git の workflow や lefthook.yaml は配布するものに入っていたか。入れた方がいいのでは
- オーケストレーターの確認（2026-11-30）: 配っているのは pre-commit の git-lock-warning・prettier・markdownlint・register-build（catalog があれば catalog-validate）と入口のスクリプトだけ。evidence-secret-scan・register-branch-guard・pre-push・GitHub Actions は配っていない
- オーケストレーターの推奨と indie の承認: lefthook には足し、main への push の拒否は選べる形にする。GitHub Actions は選んだ人だけに生成する。担当 DEV・期限 2026-12-10 は indie の指定

## 3. 完了条件

- `init --lefthook` と `config scaffold --lefthook` が生成する `lefthook.yml` の pre-commit に、実行記録の認証情報の検査（このリポジトリの `evidence-secret-scan` と同じもの）と、登録簿の専用ブランチに登録簿以外を入れない確かめ（このリポジトリの `register-branch-guard` と同じもの）を足す。
- 同じ `lefthook.yml` に pre-push を足し、実行記録の配置の検査と、登録簿の専用ブランチへの push の検査を流す。main への push を拒む検査は、既定では入れず、選んだときだけ入れる形にする。選び方（オプション名など）は executor が決める。
- 入口は依存なしで動く plain JS とし、配る pre-commit の入口（`specdojo-pre-commit.mjs`）の決まり（主の作業ツリーの道具を使う、判定できないときは流す）に合わせる。`sync` を使わない project では、専用ブランチの検査は何もしない。
- GitHub Actions の workflow は、選んだ人だけに生成する。生成の入口（例: `config scaffold --github-actions`）と中身（実行記録の配置の検査と認証情報の検査）を決めて実装する。登録簿の専用ブランチの push では動かさず、統合ブランチと PR で動かす（2026-11-30 の prj-0001 の判断と同じ）。既にある workflow は `--force` なしでは上書きしない。
- 単体テストまたは統合テストで、生成される `lefthook.yml` と workflow の中身、専用ブランチと通常のブランチでの hook の動き、既存のファイルを上書きしないことを確かめる。
- `npm pack` を空のリポジトリに入れて生成し、hook が動くことを確かめた手順と結果を個票の対応結果に書く。
- 設定ガイドとコマンドリファレンスの `init`・`config scaffold` の記述を直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・このリポジトリの `lefthook.yml`・`.github/workflows/` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                            | 担当 | 状態 | メモ                                                           |
| --- | ------------------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------- |
| 1   | 配る pre-commit に認証情報の検査と登録簿の専用ブランチの確かめを足す            | DEV  | done | `evidence-secret-scan`・`register-branch-guard`                |
| 2   | 配る pre-push を足し、main への push の拒否を `--protect-main` で選べる形にする | DEV  | done | `tools/specdojo-pre-push.mjs`                                  |
| 3   | GitHub Actions の workflow を `--github-actions` で選んだ人だけに生成する       | DEV  | done | `.github/workflows/specdojo-checks.yml`                        |
| 4   | 単体テスト・統合テストを足す                                                    | DEV  | done | 生成の中身・hook の動き・上書きしないこと                      |
| 5   | `npm pack` を空のリポジトリに入れて hook の動きを確かめる                       | DEV  | done | 手順と結果は対応結果に記載                                     |
| 6   | コマンドリファレンスと設定のガイドを直す                                        | DEV  | done | command-reference・quick-start-guide・register-operation-guide |

## 5. 対応結果

### 5.1. 実施内容

- `init --lefthook` と `config scaffold --lefthook` が生成する `lefthook.yml` の pre-commit に、次の 2 つを足した。
  - `evidence-secret-scan`: `node tools/specdojo-evidence-scan.mjs --staged`。このリポジトリの `tools/check-evidence-secrets.mjs` と同じ規則で、staged の実行記録だけを調べる。実行記録の置き場は、このリポジトリのように `docs/ja/projects/*/execution/` に固定せず、設定の `base_path` と `execution_path`（既定 `execution`）から決める。規則が `src/shared/text.ts` と一致することは単体テストで確かめる。
  - `register-branch-guard`: `node tools/specdojo-pre-commit.mjs register-branch-guard`。`sync`（または `register_sync`）を使う project ごとに `specdojo register branch-guard --project <id> --staged` を流す。`sync` を使わない project では何もしない。
- 同じ `lefthook.yml` に pre-push を足した。`specdojo-checks` が `node tools/specdojo-pre-push.mjs` を `use_stdin: true` で流し、project ごとに push する各 commit の `exec validate --records-only --commit` と、専用ブランチへの push のときだけ `register branch-check` を流す。main への push の拒否は、生成するときに `--protect-main` を付けた場合だけ入れる。
- 入口はすべて Node 標準だけで動く plain JS にした。pre-push の入口は `specdojo-pre-commit.mjs` の部品（主の作業ツリーの道具を使う `toolRoot`、専用ブランチの名前）を import して共有する。specdojo の CLI が見つからない場合と設定を読めない場合は、1 行の案内を出して流す。
- `config scaffold --github-actions`（`init --github-actions` も同じ）で、`.github/workflows/specdojo-checks.yml` と `tools/specdojo-evidence-scan.mjs` を生成する。job は、依存を入れずに追跡中の実行記録を調べる `evidence-secret-scan` と、`npm ci` の後に project ごとに `exec validate --records-only` を流す `run-record-layout` の 2 つ。登録簿の専用ブランチ（`project/*/sync/**`・`project/*/register`・設定で名前を変えたブランチ）の push では動かさず、そのほかのブランチの push・PR・手での起動で動かす。既にある workflow は `--force` なしでは上書きしない。
- テストを足した。`tests/src/shared/lefthook-scaffold.test.ts`（生成の中身、`--protect-main`、参照する入口がすべて配られること）、`tests/src/shared/github-actions-scaffold.test.ts`（workflow の中身、上書きしないこと、`--force`、`--dry-run`）、`tests/templates/lefthook/tools/specdojo-evidence-scan.test.ts`（規則の一致）、`tests/templates/lefthook/tools/specdojo-hooks.integration.test.ts`（専用ブランチと通常のブランチでの pre-commit・pre-push の動き、main の拒否、削除の push、CLI がない場合、認証情報の検出と `execution_path`）、`tests/src/shared/workspace-scaffold.test.ts`（`--protect-main` に `--lefthook` が要ること）。
- コマンドリファレンス（`init` のオプション表、`config scaffold --lefthook`・`--github-actions`）、Quick Start ガイド（`init` の Git hook の説明）、登録簿運用ガイド（配る hook が branch-guard・branch-check を流すこと）を直した。

### 5.2. npm pack を空のリポジトリに入れて確かめた手順と結果

2026-11-30 に、この worktree で次を行った（作った `dist/` は確かめの後に消した）。

1. `npm pack --pack-destination <一時ディレクトリ>` で `specdojo-0.11.0.tgz` を作る。
2. 空のディレクトリに `package.json` を置き、`git init -b develop`、`npm install -D ../specdojo-0.11.0.tgz` を流す。
3. `npx --no-install specdojo init --yes --lefthook --protect-main --github-actions` を流す。`lefthook.yml`・`tools/` の 4 つの入口・`.github/workflows/specdojo-checks.yml` が生成された。`npm install` で `prepare` が流れ、`sync hooks: ✔️(pre-push, pre-commit)` と出た。
4. 生成物すべての初回の commit は通った。
5. 実行記録（`docs/ja/projects/prj-0001/execution/runs/register/X/r1/log.md`）に `sk-` で始まるトークンを入れた commit は、`evidence-secret-scan` が `"…/log.md":3: api-token` を出して止めた（値は出ない）。
6. bare のリモートへ `git push origin develop` は、pre-push が `OK: run record layout validation passed` を出して通った。`git push origin develop:main` は `--protect-main` の検査で止まった。
7. 設定に `sync: { enabled: true }` を足して commit したあと、develop で個票（`controls/project-register/pjr-zzzz-x.md`）を直接足した commit は、`register-branch-guard` が `Register files must be changed only on the register branch` を出して止めた。
8. `project/prj-0001/sync/register` を作り、範囲の外のファイル（`README-x.md`）を commit して push すると、pre-push の `register branch-check` が範囲の外のファイルを示して止めた。同じ push の実行記録の配置の検査は通った。

### 5.3. 決めた点と理由

- main への push の拒否の選び方は、`init` と `config scaffold` の `--protect-main` にした。pre-push の入口では `--protect-main` の引数で切り替えるため、後から足す場合は `lefthook.yml` の `run` に引数を足すだけで済む。`--lefthook` なしの `--protect-main` はエラーにする。
- GitHub Actions は `config scaffold --github-actions` と `init --github-actions` で生成し、`init` の対話では質問しない。「選んだ人だけ」に合わせ、対話の質問の順を変えないため。
- 認証情報の検査の入口の名前は `specdojo-evidence-scan.mjs` にした。この作業環境の権限で、名前に `secret` を含むファイルを作れなかったため。lefthook の command 名は、このリポジトリに合わせて `evidence-secret-scan` にした。
- 認証情報の検査は、SpecDojo の設定を読めない場合は何もしない（実行記録の置き場が決まらないため）。git を読めない場合は、このリポジトリの検査と同じく止める。
- pre-commit の `register-branch-guard` は `sync` の有無にかかわらず生成する。入口が `sync` のない project で何もしないため、後から `sync` を有効にしても作り直しが要らない。
- pre-push の `register branch-check` は、push 先が設定の専用ブランチのときだけ CLI を起動する（CLI 側でも飛ばすが、push ごとの起動を減らすため）。
- workflow の `run-record-layout` は `npx --no-install specdojo` を使う。利用者の devDependencies の版で検査するため。`package-lock.json` が要ることは生成時の案内とコマンドリファレンスに書いた。
- 直接起動の判定は、`/tmp` のようなシンボリックリンク越しでも合うよう実パス（`realpathSync`）で比べる。

### 5.4. 残課題

- 保護された設定（このリポジトリの `lefthook.yml`・`.github/workflows/`・`package.json` など）は変えていない。変える必要もない。
- `src/shared/specdojo-config.ts` は以前から ESLint の `max-lines`（1,000 行）の warn が出ている。今回の変更で行が増えた。`config scaffold` の action を別のモジュールへ分けるのは別の項目で扱うのがよい。
- 以前の版で生成した `lefthook.yml` は `--force` なしでは上書きしないため、既存の利用者には pre-push と追加の検査が入らない。CHANGELOG とコマンドリファレンスで作り直しを案内する。

### 5.5. CHANGELOG に書く事項

- 区分 Added: `init --lefthook` と `config scaffold --lefthook` が生成する `lefthook.yml` に、実行記録の認証情報の検査（`evidence-secret-scan`）と、登録簿の専用ブランチの外で個票・イベントを直接変える commit を止める検査（`register-branch-guard`）を pre-commit に、実行記録の配置と専用ブランチへの push を調べる pre-push（`tools/specdojo-pre-push.mjs`）を足した。main への push を拒む検査は `--protect-main` を付けたときだけ入る。
- 区分 Added: `config scaffold --github-actions`（`init --github-actions`）で、実行記録の認証情報の検査と配置の検査を行う GitHub Actions の workflow（`.github/workflows/specdojo-checks.yml`）を生成できるようにした。登録簿の専用ブランチの push では動かず、既にある workflow は `--force` なしでは上書きしない。
- 区分 Changed（移行）: 以前の版で生成した `lefthook.yml` と `tools/` は上書きされない。新しい検査を使うには `npx specdojo config scaffold --lefthook --force` で作り直す。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]: `init` と `config scaffold` の記述を直した。
- [[specdojo:quick-start-guide|Quick Startガイド]]: `init` の Git hook と GitHub Actions の説明を足した。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 配る hook が `register branch-guard`・`register branch-check` を流すことを書いた。
