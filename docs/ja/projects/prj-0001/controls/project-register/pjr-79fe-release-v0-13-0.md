---
specdojo:
  id: prj-0001:pjr-79fe-release-v0-13-0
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
  registered_at: "2026-12-05T04:58:56Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T09:56:51Z"
  conclusion: "v0.13.0 を公開した（specdojo 0.13.0・@specdojo/docs-site 0.9.0・@specdojo/docs-lint 0.6.0。PR #50 を main に merge し 214a645629 にタグ）"
  depends_on:
    - PJR-QX7H
    - PJR-6ZXW
    - PJR-SS31
    - PJR-QTTK
    - PJR-3D3D
    - PJR-BPYT
---

# PJR-79FE v0.13.0 をリリースする

## 1. 概要

v0.12.0 の後に close した項目の CHANGELOG の事項を 0.13.0 の節にまとめて版を上げ、検査と配布物の試しを通し、main への PR の本文を用意する。別の Windows の端末での複数人の開発の試験の前に出す

## 2. 入力

- 利用者の判断（2026-12-05）: 別の Windows の端末での複数人の開発の試験の前に v0.13.0 をリリースする。PJR-SS31 と PJR-BEQ7 の実装（PJR-QTTK・PJR-3D3D）も含める。担当は DEV、期限は 12/17
- 含める主な項目: PJR-QX7H（手元の設定を worktree ごとに）、PJR-6ZXW（2 つの clone の統合テスト）、PJR-SS31（外部の project への --batch）、PJR-QTTK・PJR-3D3D（古くなった文書に気づく仕組み）、PJR-KGZY（リポジトリと doc id の共通の解決）、PJR-JSSA（fifo の順など）、PJR-1SN2（語と見出しの置き換え）、PJR-B3BV、PJR-R8Q3（vitest 5・markdown-it 15・actions v7）、PJR-GEZE（agy の Windows のパス）など
- 前回の手順は PJR-0RMV（v0.12.0）。npm の公開・タグの push・main への merge は利用者が行う

## 3. 完了条件

- v0.12.0（2026-12-03）の後に close した項目の個票の「CHANGELOG に書く事項」を集め、`CHANGELOG.md` の `## [Unreleased]` の内容と合わせて `## [0.13.0] - <リリースの日>` の節にまとめる。項目の ID を行に付け、区分（追加・利用者から見て動きが変わる点・型と文書・非推奨・不具合修正・依存関係など）は既存の節に合わせる。漏れの確認のため、集めた項目の一覧を個票の対応結果に表で書く。
- specdojo の版を 0.13.0 に上げる。`@specdojo/docs-site`・`@specdojo/docs-lint` は、v0.12.0 の後に中身の変更があれば版を上げ（変更が無ければ据え置き）、判断を書く。`package.json` は保護された設定のため、版の変更の案を個票の対応結果と報告の `handoff` に書き、反映はオーケストレーターが行う。
- release の作業ツリーで `npm ci`・`npm run check:release`・`npm audit --omit=dev --audit-level=high`・`npm run docs:build` が通る（オーケストレーターが確かめる）。
- `npm pack` した tarball を空のリポジトリで確かめる手順と、確かめる項目（`init`・`register add`・`kata list`・`exec plan --register`・`config show` の手元の設定の表示など）を書く（オーケストレーターが確かめる）。
- main への PR の本文の案（主な変更・確かめたこと・引き継ぐこと）を書く。
- 先行の項目（PJR-QX7H・PJR-6ZXW・PJR-SS31・PJR-QTTK・PJR-3D3D）が close してから流す。

## 4. 作業内容

| No  | 作業                                                                                 | 担当                  | 状態 | メモ                                                                                   |
| --- | ------------------------------------------------------------------------------------ | --------------------- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 先行の項目（QX7H・6ZXW・SS31・QTTK・3D3D・BPYT）が close したことを確かめる          | DEV                   | done | 6 件とも `done`（最後は 3D3D の 2026-12-05T08:05:56Z）                                 |
| 2   | v0.12.0 の後に close した項目の「CHANGELOG に書く事項」を集め、0.13.0 の節にまとめる | DEV                   | done | 下の「集めた項目」の表。`CHANGELOG.md` の `## [0.13.0] - 2026-12-05`                   |
| 3   | 版の判断を書き、`package.json` の版の変更の案を書く                                  | DEV                   | done | 下の「版の変更の案」。反映はオーケストレーター                                         |
| 4   | 版の変更を反映する（`package.json`・`package-lock.json` と 2 つの package）          | specdojo-orchestrator | done | `feature/prj-0001/release-v0.13.0` の 3c963f1e37 を develop に取り込んだ（c666700cfb） |
| 5   | `npm ci`・`npm run check:release`・`npm audit`・`npm run docs:build` を確かめる      | specdojo-orchestrator | done | 下の「検査の結果」。すべて終了コード 0                                                 |
| 6   | `npm pack` の tarball を空のリポジトリで確かめる                                     | specdojo-orchestrator | done | 下の「配布物を確かめた結果」。WSL の導入確認は Windows の端末の試験で行う              |
| 7   | main への PR の本文の案を書く                                                        | DEV                   | done | 下の「main への PR の本文の案」                                                        |
| 8   | develop の push、PR の作成・merge、タグの push、npm の公開                           | indie                 | open | 利用者が行う（入力のとおり）                                                           |

## 5. 対応結果

### 5.1. 集めた項目

v0.12.0 の版の commit（`3f365aef06`）の後に close した項目と、v0.12.0 の前に close したが CHANGELOG に入れなかった項目を、個票の `completed_at` で洗い出した。`decided` の項目（決定だけ）は CHANGELOG の事項を持たない。

| 項目     | 状態    | 0.13.0 での区分                                | メモ                                                          |
| -------- | ------- | ---------------------------------------------- | ------------------------------------------------------------- |
| PJR-QTTK | done    | 追加                                           | `trace stale`・`trace confirm`                                |
| PJR-3D3D | done    | 追加                                           | `trace touched`                                               |
| PJR-QX7H | done    | 追加・型と文書                                 | worktree ごとの手元の設定                                     |
| PJR-KGZY | done    | 追加（2 行）・利用者から見て動きが変わる点     | `<repo>:<path>`・doc id の解決、文書サイトの曖昧な id         |
| PJR-BPYT | done    | 追加・不具合修正                               | `--all-projects` は個票の対応結果から足した                   |
| PJR-C67R | done    | 追加・非推奨                                   | `config scaffold --viewpoints`、`exec scaffold` の非推奨      |
| PJR-X0TD | done    | 追加・不具合修正                               | agy の provider を戻した                                      |
| PJR-ZPT3 | done    | 追加                                           | MD062                                                         |
| PJR-JSSA | done    | 利用者から見て動きが変わる点・不具合修正       | fifo の順、`--strategy` の検証                                |
| PJR-1SN2 | done    | 利用者から見て動きが変わる点・型と文書・非推奨 | 語と見出しの置き換え                                          |
| PJR-1J3X | done    | 利用者から見て動きが変わる点・非推奨           | `--global` を外す、`kata` の `--dry-run`                      |
| PJR-917V | done    | セキュリティ                                   | 個票の区分 Security                                           |
| PJR-V6SP | done    | 型と文書                                       | -                                                             |
| PJR-5BPK | done    | 型と文書                                       | QX7H の改めと同じ行にまとめた                                 |
| PJR-C19H | done    | 型と文書                                       | 個票の区分 Changed。ガイドの追加のため型と文書へ              |
| PJR-G6Y7 | done    | 型と文書                                       | 個票の区分 不具合修正。ガイドと README の直しのため型と文書へ |
| PJR-41MS | done    | 非推奨                                         | 外す版は未定と書いた                                          |
| PJR-8R22 | done    | 非推奨                                         | -                                                             |
| PJR-53TK | done    | 非推奨                                         | -                                                             |
| PJR-B0TV | done    | 不具合修正                                     | -                                                             |
| PJR-XQHG | done    | 不具合修正                                     | 文案を要点に縮めた                                            |
| PJR-T8EP | done    | 不具合修正                                     | 2026-12-03 に close、v0.12.0 には入れず次回に回していた       |
| PJR-SS31 | done    | 不具合修正                                     | -                                                             |
| PJR-B3BV | done    | 不具合修正                                     | -                                                             |
| PJR-GEZE | done    | 不具合修正                                     | -                                                             |
| PJR-R8Q3 | done    | 依存関係                                       | `[Unreleased]` の行を移した。vitest・actions は書かない       |
| PJR-6ZXW | done    | なし                                           | テストだけ                                                    |
| PJR-TZB4 | done    | なし                                           | テストだけ                                                    |
| PJR-1EZX | done    | なし                                           | プロダクトの文書だけ                                          |
| PJR-5G05 | done    | なし                                           | プロダクトの文書だけ                                          |
| PJR-AK5V | done    | なし                                           | 照合だけ                                                      |
| PJR-GYAW | done    | なし                                           | 案だけ                                                        |
| PJR-PEZN | done    | なし                                           | 調査だけ                                                      |
| PJR-RB0E | done    | なし                                           | プロダクトの文書だけ                                          |
| PJR-RHY2 | done    | なし                                           | プロダクトの文書だけ                                          |
| PJR-SGPK | done    | なし                                           | 調査だけ                                                      |
| PJR-V875 | done    | なし                                           | プロダクトの文書だけ                                          |
| PJR-VZPF | done    | なし                                           | プロダクトの文書だけ                                          |
| PJR-BEQ7 | decided | なし                                           | 決定だけ（実装は QTTK・3D3D）                                 |
| PJR-SV58 | decided | なし                                           | 決定だけ（実装は V6SP・1SN2）                                 |
| PJR-6JE3 | decided | なし                                           | 決定だけ                                                      |
| PJR-CJNV | decided | なし                                           | 決定だけ                                                      |
| PJR-DEF1 | decided | なし                                           | 決定だけ                                                      |
| PJR-FQZ5 | decided | なし                                           | 決定だけ                                                      |
| PJR-HB6X | decided | なし                                           | 決定だけ（実装は X0TD）                                       |
| PJR-HPC0 | decided | なし                                           | 決定だけ                                                      |
| PJR-NYHF | decided | なし                                           | 決定だけ                                                      |
| PJR-SMMN | decided | なし                                           | 決定だけ                                                      |
| PJR-Y7FF | decided | なし                                           | 決定だけ（ガイドは C19H）                                     |

v0.12.0 の前に close した PJR-03EC・PJR-25TB・PJR-2QBJ・PJR-HFR7 は 0.12.0 の節に入っている。PJR-DWN5・PJR-GHVT・PJR-JH69 は「なし」。

節の日付は executor が書いた日（2026-12-05）にした。リリースの日が違う場合は、オーケストレーターが日付を直す。

### 5.2. 版の変更の案

v0.12.0 のタグから `HEAD` までの `packages/` の差分で判断した。

| package               | 今     | 案     | 判断                                                                                                                      |
| --------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------- |
| `specdojo`            | 0.12.0 | 0.13.0 | 完了条件のとおり                                                                                                          |
| `@specdojo/docs-site` | 0.8.0  | 0.9.0  | markdown-it 15（R8Q3）、曖昧な doc id の扱いの変更（KGZY）、worktree ごとの手元の設定（QX7H）、サイドバーの見出し（1SN2） |
| `@specdojo/docs-lint` | 0.5.2  | 0.6.0  | `markdownlint` に MD062 の規則を足した（ZPT3）。新しい規則で落ちる文書が出るため minor を上げる                           |

変える行（前回の `3f365aef06` と同じ 7 ファイルのうち `CHANGELOG.md` 以外）:

- `package.json` と `package-lock.json`（ルートの `version` と `packages[""].version`）: `0.12.0` → `0.13.0`
- `packages/docs-site/package.json` と `packages/docs-site/package-lock.json`: `0.8.0` → `0.9.0`
- `packages/docs-lint/package.json` と `packages/docs-lint/package-lock.json`: `0.5.2` → `0.6.0`

`npm version <ver> --no-git-tag-version`（docs-site・docs-lint は `--prefix` か各ディレクトリで）で、`package.json` と lock を一度に変えられる。

### 5.3. 検査（オーケストレーターが確かめる）

release の作業ツリーで、版を反映した後に次を流す。

```sh
npm ci
npm run check:release
npm audit --omit=dev --audit-level=high
npm run docs:build
```

検査の結果（2026-12-05、オーケストレーター、release の作業ツリー）:

- ルートと `packages/docs-lint`・`packages/docs-site`・`packages/vscode-specdojo` の `npm ci`: 終了コード 0。初回は `packages/*` の `npm ci` を流さずに `check:release` が型検査と mermaid の検査で落ちたため、skill `prj-0001-release` の手順どおり入れてから流し直した。
- `npm run check:release`: 終了コード 0（静的な検査 11 段と `npm test`、213 秒）。
- `npm audit --omit=dev --audit-level=high`: 終了コード 0。
- `npm run docs:build`: 終了コード 0。

### 5.4. 配布物を確かめる手順

```sh
npm pack --pack-destination tmp/pack
mkdir -p /tmp/sd-0.13.0 && cd /tmp/sd-0.13.0 && git init -b main
npm init -y && npm install <worktree>/tmp/pack/specdojo-0.13.0.tgz
npx specdojo --version
npx specdojo init --yes --project prj-0001 --name "Release check" --nickname indie --display-name indie --provider claude --exec
npx specdojo register add --project prj-0001 --type todo --title "導入の確かめ"
npx specdojo kata list
npx specdojo exec plan --register <起票した ID>
npx specdojo config show
mkdir -p .specdojo && printf '{"external_projects":{}}\n' > .specdojo/specdojo.local.config.json
npx specdojo config show
```

確かめる項目:

- `--version` が `0.13.0` を返す。
- `init` が設定・名簿・登録簿・`.gitattributes` を作り、誤りなく終わる。
- `register add` が個票と `pjr-index.md` の行を作る。
- `kata list` が配布物の kata を出す。
- `exec plan --register` が plan を作る。
- `config show` が、手元の設定が無いときと置いたときで、読んだファイルと各キーの出どころを示す（QX7H）。
- 試しに `trace stale --help`・`trace touched --help`・`config scaffold --viewpoints --dry-run` が動く（QTTK・3D3D・C67R）。

配布物を確かめた結果（2026-12-05、オーケストレーター、空の Git リポジトリに tarball を `npm install --save-dev`）:

- `npm pack` の tarball は 954 ファイル。導入で脆弱性は 0 件。
- `--version` は `0.13.0`。
- `init --yes --project prj-0001 ... --provider claude --exec`、`register add`（PJR-1JXK の個票とイベントを作成）、`kata list`（node_modules から解決）、`exec plan --register`（plan を作成）が終了コード 0 で終わった。
- `config show` は、手元の設定が無いとき `local-config: none`、置いたときそのファイルのパスを示した。
- `trace stale --help`・`trace touched --help`・`trace confirm --help`・`config scaffold --viewpoints --dry-run` が終了コード 0。`trace stale` は `catalog_path` の無い project で理由を示して終わる。
- WSL の導入確認は、この版で行う Windows の端末での複数人の試験（PJR-6ZXW の手順の表）で行う。

### 5.5. main への PR の本文の案

```markdown
## 主な変更

- 古くなった文書に気づく仕組み: `trace stale`・`trace confirm`・`trace touched`（PJR-QTTK・PJR-3D3D）
- 手元の設定（`.specdojo/specdojo.local.config.json`）を linked worktree ごとに持てるようにした（PJR-QX7H）
- リポジトリと doc id の共通の解決（`<repo>:<path>`・`<repo>:<id>`）（PJR-KGZY）
- 外部の project への `register add --batch` を直した（PJR-SS31）、`--all-projects` と prj-0001 の決め打ちの除去（PJR-BPYT）
- タスク選択の `fifo` の順と `--strategy` の検証（PJR-JSSA）、「型」「技」「流」の語と見出しの置き換え（PJR-1SN2・PJR-V6SP）
- Antigravity（agy）の provider を戻し、Windows のパスと書き換えのコマンドの deny を直した（PJR-X0TD・PJR-GEZE・PJR-917V）
- 互換の指定と働きの無いオプションの非推奨（PJR-41MS・PJR-1J3X・PJR-8R22・PJR-C67R・PJR-53TK）
- markdown-it 15・vitest 5・actions v7（PJR-R8Q3）、MD062（PJR-ZPT3）
- 版: specdojo 0.13.0、@specdojo/docs-site 0.9.0、@specdojo/docs-lint 0.6.0
- 詳細は CHANGELOG.md の 0.13.0 の節

## 確かめたこと

- `npm ci`・`npm run check:release`・`npm audit --omit=dev --audit-level=high`・`npm run docs:build`（結果を書く）
- `npm pack` の tarball を空のリポジトリに入れ、`init`・`register add`・`kata list`・`exec plan --register`・`config show` が動く（結果を書く）
- 複数人の開発を 2 つの clone で確かめる統合テストが通る（PJR-6ZXW）

## 引き継ぐこと

- 別の Windows の端末での複数人の開発の試験をこの版で行う
- 非推奨にした指定を外す版は未定（PJR-41MS・PJR-1SN2）
- npm の公開・タグ（v0.13.0・docs-site-v0.9.0・docs-lint-v0.6.0）の push・main への merge は利用者が行う
```

### 5.6. 残課題

- 作業内容の 4〜6（版の反映・検査・配布物の確かめ）はオーケストレーター、8 は利用者が行う。
- PR の本文の「確かめたこと」には、検査の結果を入れてから使う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-0rmv-release-v0-12-0|PJR-0RMV v0.12.0 をリリースする]]: 前回の手順。
- `CHANGELOG.md`: 0.13.0 の節を書いた。
- [[prj-0001:pjr-qx7h-local-config-per-worktree|PJR-QX7H]]・[[prj-0001:pjr-qttk-trace-stale-baseline|PJR-QTTK]]・[[prj-0001:pjr-3d3d-trace-stale-notify|PJR-3D3D]]: 先行の項目。
