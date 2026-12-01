---
specdojo:
  id: prj-0001:pjr-4rg8-windows-git-bash
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T15:07:10Z"
  due_on: "2026-12-10"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
