---
specdojo:
  id: prj-0001:pjr-g6y7-prerequisites-per-os
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T22:26:05Z"
  due_on: "2026-12-17"
---

# PJR-G6Y7 入門ガイドに OS ごとの前提の節を作り、Node.js の版の食い違いを直す

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 利用者の問い（2026-12-04）: Dev Container を使わず Windows や macOS で動かすときに要る事前のインストール（Claude Code の CLI など）がどこかにまとまっているか
- オーケストレーターの調べ: 前提は入門ガイドの「ワークスペースの準備と導入」の前提・「使う環境のパターン」・「Windows と Git Bash で使う」と README に分かれ、OS ごとに 1 か所で見られない。agent の CLI の入れ方とログイン、Git の名前とメールの設定、macOS と tmux の入れ方は書かれていない（doctor の案内だけ）
- オーケストレーターの調べ: package.json の engines と doctor の判定は Node.js 22.17 以上だが、README.ja.md と入門ガイドの Windows の節は 22.13 以上と書いている
- 利用者の判断（2026-12-04）: 推奨どおり起票してすぐ流す。担当 DEV、期限 2026-12-17

## 3. 完了条件

- 入門ガイド（日本語）の冒頭の近くに「前提」の節を 1 つ作り、OS ごと（macOS・Windows の Git Bash・Linux と WSL・Dev Container）に、入れておくもの・入れ方の例・確かめ方を表にする。入れておくものは、Node.js 22.17 以上と npm、Git と Git の名前とメールの設定、オーケストレーターと executor に使う agent の CLI（少なくとも 1 つ）、使う場合の tmux・Docker・Dev Container CLI とする。確かめ方は `npx specdojo doctor`（パターンに応じた指定）とする。
- agent の CLI ごと（Claude Code・Codex・OpenCode）に、導入とログインの手順を短く書き、各 CLI の公式の手順へ autolink で案内する。導入のコマンドは doctor の案内（`src/commands/doctor.ts` の hint）とそろえる。版や手順を書くときは公式の情報で確かめ、確かめられない値は書かない。
- 入門ガイドのほかの箇所（「ワークスペースの準備と導入」の前提、「使う環境のパターン」、「Windows と Git Bash で使う」）は、重ねて書かずに新しい節を参照する。Windows 固有の設定（長いパス・改行・cmd.exe）の説明は今の場所に残す。
- README.ja.md・README.md と、入門ガイドの英語版で、Node.js の版を 22.17 以上にそろえ、前提の節を参照する。英語版の入門ガイドにも同じ節を訳して足し、`translated_from` の情報を更新する。
- CLI の動き・doctor の判定・設定は変えない。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
