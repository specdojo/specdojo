---
specdojo:
  id: prj-0001:pjr-4rg8-windows-git-bash
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T15:07:10Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T12:01:01Z"
  conclusion: Windows と Git Bash で導入できるようにした。windows-latest の CI ジョブで導入・init・起票・実行記録の検査まで通った。単体テストの残りは PJR-03EC で直す。実機の Windows での確認は任意として残す
---

# PJR-4RG8 Windows の Git Bash で動くようにする

## 1. 概要

Windows と Git Bash でも使えるように、.cmd の起動（EINVAL）、改行（.gitattributes）、cmd.exe で動く shell の書き方、update の symlink を直し、windows-latest の CI と案内を足す。

## 2. 入力

- 稼働環境は devcontainer・Linux・mac・Windows と WSL だが、WSL は導入の負担が大きいため、Windows と Git Bash で動かしたい（2026-12-02 の利用者の方針）。
- コードの確認で、npm.cmd などを shell: false で起動する箇所、.gitattributes が無いこと、shell: true が Windows では cmd.exe になること、update の symlink が見つかった（2026-12-02 の調べ）。v0.12.0 に入れる（2026-12-02 の利用者の判断）。

## 3. 完了条件

- Windows の Git Bash（Git for Windows）でも SpecDojo が動くようにする。稼働環境は devcontainer・Linux・mac・Windows と WSL に、Windows と Git Bash を加える。
- `.cmd` の起動を直す。Windows で `npm.cmd`・`specdojo.cmd`・`markdownlint.cmd` などを `shell: false` で起動している箇所（exec の worktree の `npm ci`、dist の作り直し、外部の project の起動など）は、Node 18.20.2・20.12.2 以降で `EINVAL` になる。shell を介すか、実体（`npm-cli.js` など）を `node` で起動するかを executor が決め、すべての箇所を同じやり方にそろえる。
- 改行をそろえる。リポジトリと、`init`・`config scaffold` で配る雛形に `.gitattributes`（例 `* text=auto eol=lf`、必要なら Windows 用のスクリプトだけ例外）を加える。`content_hash` などの中身のハッシュが、CRLF でも LF でも同じになるかを確かめ、ずれる場合は改行をそろえてからハッシュする。
- `shell: true` で起動するもの（agent の `command_template`、job と routine の段）が、Windows では `cmd.exe` で動くことを踏まえ、配る `command_template` のうち POSIX の shell の書き方に頼るもの（copilot の `"$(cat)"` など）を洗い出す。Windows で動く書き方に直すか、Windows では使えないと案内するかを executor が決める。job と routine の段の書き方の注意をガイドに書く。
- `update` の一時の置き場の symlink は、Windows では junction を使う。
- GitHub Actions に `windows-latest` で動くジョブを足す。単体テストと、空のリポジトリでの `init --yes --no-tmux`・`register add`・`exec validate` を流す。`.github/workflows` が保護された設定に当たって変えられない場合は、ジョブの案を個票の対応結果と報告の `handoff` に書く。
- 入門ガイドと導入の手順に、Windows と Git Bash で使うときの手順と注意（`init --no-tmux`、`core.longpaths`、改行、agent の sandbox は実機で確かめること）を書く。
- 実機の Windows でしか確かめられないこと（Claude Code と codex の sandbox の効き方、agent を 1 回流す `exec run --register`）は、利用者が確かめる手順を個票の対応結果に書く。
- 単体テストで、Windows のときの起動の組み立て（`process.platform` を差し替えて）と、改行の違う中身のハッシュを確かめる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                           | 担当  | 状態 | メモ                                                                                                           |
| --- | ------------------------------------------------------------------------------ | ----- | ---- | -------------------------------------------------------------------------------------------------------------- |
| 1   | `.cmd` の起動を `src/shared/platform-spawn.ts` にまとめ、全箇所をそろえる      | DEV   | done | cmd.exe を介す方式。対象の箇所は「対応結果」                                                                   |
| 2   | `.gitattributes` をリポジトリと `init`・`config init` の雛形に足す             | DEV   | done | `config scaffold` には足さない（理由は「決めたこと」）                                                         |
| 3   | `content_hash` と翻訳の正本のハッシュの前に改行をそろえる                      | DEV   | done | LF の中身のハッシュは変わらない                                                                                |
| 4   | `command_template`・job と routine の段の Windows での扱いを決め、ガイドに書く | DEV   | done | copilot は Windows で使えないと案内。job の段の cmd.exe 起動の引用符の崩れも直した                             |
| 5   | `update` の一時の置き場の link を Windows では junction にする                 | DEV   | done | `directoryLinkType()`                                                                                          |
| 6   | `windows-latest` の CI ジョブ                                                  | DEV   | done | オーケストレーターが承認のもとで足し（248c207274・0fab81ab93）、push 636e48077e の CI で導入の確かめまで通った |
| 7   | 入門ガイドと導入の手順に Windows と Git Bash の手順と注意を書く                | DEV   | done | Quick Start ガイド・README.ja.md・README.md                                                                    |
| 8   | 単体テスト（`process.platform` の差し替え、改行の違うハッシュ）                | DEV   | done | 関連する単体テストを手元で流して通った                                                                         |
| 9   | 実機の Windows での確認（sandbox の効き方、`exec run --register` を 1 回）     | Owner | done | 任意とし、close では求めない（2026-12-02 の利用者の判断）。手順は「実機の Windows で確かめる」                 |
| 10  | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証         | DEV   | done | 親の検証は通った。Windows の単体テストの残りは PJR-03EC で扱う                                                 |

## 5. 対応結果

### 5.1. 実施内容

- `.cmd` の起動: `src/shared/platform-spawn.ts` の `platformSpawn` に通し、Windows の shim（`.cmd`・`.bat`、拡張子なしの `npm`・`npx`・`specdojo`・agent の CLI など）は `cmd.exe /d /s /c "<コマンド行>"` と `windowsVerbatimArguments` で起動する。引数の escape は cross-spawn と同じ規則（`^` で特殊文字を逃がし、shim の `%*` の分を二重にする）。POSIX では何も変えない。
  - 直した箇所: 親の検証（`src/exec/parent-validation.ts`）、worktree の `npm ci` と `specdojo build`（`src/exec/worktree-process.ts`・`src/exec/worktree.ts`）、dist の作り直し（`src/shared/dist-freshness.ts`）、result の markdownlint（`src/exec/worktree-ops-commit.ts`）、外部の project の起動（`src/register/external-project.ts`）、夜間の integration テスト（`src/commands/nightly-integration-tests.ts`）、`update` の npm と package manager（`src/update/system.ts`、以前の `shell: true` もそろえた）、`doctor`、自分自身の再起動（`selfRunArgs` の呼び出し元すべて。`npx` の予備経路が shim のため）。
  - Windows の `node_modules/.bin/tsx` は sh のスクリプトで `node` では読めないため、Windows では `node_modules/tsx/dist/cli.mjs` を使う（`tsxCliPath`）。
  - Git Bash の GNU tar は `-f C:\...` の `C:` を remote の host と読むため、`update` の tar は tarball の置き場を cwd にしてファイル名だけを渡す。
- 改行: リポジトリの根に `.gitattributes`（`* text=auto eol=lf`、`*.cmd`・`*.bat`・`*.ps1` は CRLF）を足した。現状の追跡ファイルはすべて LF で、renormalize の差分は出ない。`init` と `config init` は `src/shared/specdojo-gitattributes.ts` で同じ行を足す（同じパターンの既存の規則は上書きしない）。
- ハッシュ: `gradeContentHash`（grade の `content_hash` と型の正本のハッシュ）と翻訳の正本のハッシュは、CRLF と CR を LF にそろえてからハッシュする。LF の中身の値は以前と同じなので、記録済みの `content_hash` は変わらない。
- shell: job の段は Windows で `cmd.exe` に渡すとき Node が `"` を `\"` に書き換え、引用符を含む段（配布の `job-sequence.yaml` も含む）が崩れていた。`shellCommandSpawn` で verbatim に渡すよう直した。`{{specdojo}}` は Windows では二重引用符で囲む（`quoteShellWord`）。
- `update` の一時の置き場の `node_modules` の link は、Windows では junction にした（`directoryLinkType`）。
- 文書: Quick Start ガイドに「Windows と Git Bash で使う」を足し、環境のパターンの表に Windows と Git Bash を加えた。ジョブシーケンスガイドに「Windows での段の書き方」を足した。README.ja.md と README.md の導入の手順に Windows の案内と `.gitattributes` を足した。copilot の `command_template` の雛形に Windows で使えない旨の注記を足した。
- 単体テスト: `tests/src/shared/platform-spawn.test.ts`（`process.platform` を差し替えて Windows と POSIX の組み立て、escape、改行の拒否、junction）、`tests/src/shared/specdojo-gitattributes.test.ts`、`tests/src/grade/result.test.ts` と `tests/src/docs/translation-staleness.test.ts`（CRLF・CR でも同じハッシュ）、`tests/src/shared/spawn-self.test.ts`（Windows の引用符、tsx の入口）。

### 5.2. 決めたこと

- `.cmd` の起動は「shell（cmd.exe）を介す」にそろえた。実体を `node` で起動する方式は、`npm-cli.js` の置き場が導入方法（公式 installer・nvm-windows・volta など）で変わり、shim ごとに実体を探す処理が要るため採らなかった。cmd.exe はコマンド行の改行を渡せないので、改行を含む引数は黙って切らずにエラーにする（複数行は `--section-file` などのファイルで渡す）。
- copilot の `command_template` は Windows で動く書き方へ直さず、Windows では使えないと案内した。`-p "$(cat)"` の代わりに標準入力を引数へ移す仕組みが cmd.exe に無く、一重引用符の許可リストもすべて書き換えになるため。claude・codex・opencode の `command_template` は POSIX の書き方に頼らないので、そのまま動く想定（実機の確認は Owner の手順に含めた）。
- `.gitattributes` は `.gitignore` を配る `init` と `config init` で配る。`config scaffold` は provider・workspace・hook などを選んで配るコマンドで、共通の土台を置く場所でないため足さなかった。
- 翻訳の正本のハッシュも、`content_hash` と同じく改行をそろえた（`content_hash など` に当たると判断）。

### 5.3. CI ジョブの案

`.github/workflows/` は保護された設定のため変えていない。`.github/workflows/onboarding.yml` の `jobs` に次のジョブを足す案とする。windows-latest の既定の shell は PowerShell のため、Git Bash（`shell: bash`）を指定する。

```yaml
windows-git-bash:
  runs-on: windows-latest
  defaults:
    run:
      shell: bash
  steps:
    - run: git config --global core.longpaths true
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: "22"
    - run: npm ci
    - run: npm run test:unit
    - name: Pack current source
      run: npm pack --pack-destination "$RUNNER_TEMP"
    - name: Initialize a clean project
      run: |
        mkdir -p "$RUNNER_TEMP/onboarding/project"
        cd "$RUNNER_TEMP/onboarding/project"
        git init
        git config --local user.name 'CI'
        git config --local user.email 'ci@example.invalid'
        npm init -y
        npm install --save-dev "$RUNNER_TEMP"/specdojo-*.tgz
        npx specdojo init --yes --no-tmux
        npx specdojo register add --project prj-0001 --type todo --title 'CI onboarding'
        find docs -name 'pjr-*.md' -exec grep -l 'CI onboarding' {} + | grep -q .
        npx specdojo exec validate --project prj-0001 --records-only
```

単体テストのうち POSIX の挙動（`/bin/sh`、process group、権限のビット）に頼るものは、初回の実行で Windows で落ちる可能性がある。落ちたものは `describe.skipIf(process.platform === "win32")` で外すか直す項目を起票する。

### 5.4. 実機の Windows で確かめる

Owner が Windows と Git Bash の実機で次を確かめる。

1. Git for Windows と Node.js 22.13 以上を入れ、Git Bash で `git config --global core.longpaths true` を設定する。
2. 浅い置き場（例 `C:\ws`）に空のリポジトリを作り、`npm install --save-dev specdojo` のあと `npx specdojo doctor` と `npx specdojo init --yes --no-tmux --provider claude` を流す（codex でも同じ手順を繰り返す）。
3. `git ls-files --eol` で追跡ファイルが `i/lf w/lf` になっていることを確かめる。
4. `npx specdojo register add --project prj-0001 --type todo --title 'Windows 確認'` で 1 件起票し、`npx specdojo exec run --project prj-0001 --register <id>` で agent に 1 回流す。worktree の `npm ci`、agent の起動、親の検証、統合まで終わることを確かめる。
5. sandbox の効き方: 同じ run で、agent が worktree の外（例 `C:\ws\outside.txt`）へ書けないこと、保護された設定（`.specdojo/` など）の変更で止まることを、Claude Code と codex の両方で確かめる。効かない場合は、Windows では agent の実行を Dev Container か WSL に寄せる案内を足す項目を起票する。

### 5.5. CHANGELOG に書く事項

- 区分 Added: 「Windows の Git Bash（Git for Windows）で使えるようにした。`init` と `config init` が改行を LF にそろえる `.gitattributes` を置く（PJR-4RG8）。」
- 区分 Fixed: 「Windows で `npm.cmd`・`specdojo.cmd`・`markdownlint.cmd` などを起動すると `EINVAL` で失敗していたのを、`cmd.exe` を介して起動するよう直した。job の段の引用符が Windows で崩れていたのも直した（PJR-4RG8）。」
- 区分 Changed: 「grade の `content_hash` と翻訳の正本のハッシュは、改行を LF にそろえてから求める。LF の文書の値は変わらない（PJR-4RG8）。」

### 5.6. 残課題

- CI ジョブ（「CI ジョブの案」）は、2026-12-02 に利用者の承認を受けてオーケストレーターが案のとおり `.github/workflows/onboarding.yml` に足した（feature/prj-0001/windows-ci、commit 248c207274）。develop の push の後に、Windows のジョブの結果を確かめる。
- 実機の Windows での確認（「実機の Windows で確かめる」）は Owner が行う。
- 配布の `docs/ja/specdojo/samples/job-sequence.yaml` は、`|` のブロックで 2 行の段（resume・auto-track）を持ち、Windows の cmd.exe では 1 行目しか動かない。`>-` と `&&` に書き換える項目を別に起票する。
- 英語版の Quick Start ガイド（`docs/en/specdojo/guides/quick-start-guide.md`）は、日本語版の変更で翻訳が古くなる。翻訳の更新は別に行う。
- 親の検証の時間切れで止めるとき、Windows では `cmd.exe` の子（npm とその子）まで止まらない可能性がある（process group を使わないため）。実機で問題になれば `taskkill /T` で止める項目を起票する。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide|Quick Start ガイド]]（「Windows と Git Bash で使う」を追加）
- [[specdojo:job-sequence-guide|順次実行 Job の例]]（「Windows での段の書き方」を追加）
