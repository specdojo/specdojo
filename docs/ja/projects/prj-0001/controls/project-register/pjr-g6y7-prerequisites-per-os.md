---
specdojo:
  id: prj-0001:pjr-g6y7-prerequisites-per-os
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T22:26:05Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-03T22:50:24Z"
  conclusion: 入門ガイド（日本語・英語）の冒頭に前提の節を作り、OS ごとの準備、Git の名前とメール、agent の CLI（Claude Code・Codex・OpenCode）の導入とログインをまとめた。ほかの箇所は前提の節を参照する。README と英語版の Node.js の版を 22.17 にそろえ、README の wikilink を文書サイトの URL に直した。公式の手順の URL が実在することを確かめた
---

# PJR-G6Y7 入門ガイドに OS ごとの前提の節を作り、Node.js の版の食い違いを直す

## 1. 概要

Dev Container を使わない場合も導入準備を 1 か所で確認できるよう、入門ガイドに OS ごとの前提をまとめる。README と日英の入門ガイドの Node.js 最低版を、実装の 22.17 以上にそろえる。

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
- 2 回目の実行（2026-12-04）: README.ja.md と README.md は GitHub と npm の上で表示され、wikilink が解決しない。README の中の wikilink（今回足した入門ガイドの「前提」への参照と、前からある `orchestrator-operation-guide` への参照）を、README のほかの箇所と同じく文書サイトの URL（`https://specdojo.github.io/specdojo/ja/...` / `.../en/...` の `.html`）への Markdown リンクに置き換える。見出しへのリンクは、文書サイトの見出しの anchor が確かめられる場合だけ付ける。OpenCode の公式手順の URL は、版の付かない `https://opencode.ai/docs/` を使う。ほかの内容は変えない。

## 4. 作業内容

| No  | 作業                                      | 担当   | 状態 | メモ                                                                                                                        |
| --- | ----------------------------------------- | ------ | ---- | --------------------------------------------------------------------------------------------------------------------------- |
| 1   | 日英の入門ガイドに OS 別の前提を集約      | DEV    | done | 4 環境の導入例・doctor の指定、Git の設定、3 CLI の導入・ログインを追加。既存の重複は参照へ置換し、Windows 固有の説明は維持 |
| 2   | README と翻訳情報を更新                   | DEV    | done | README 2 言語の Node.js 最低版を 22.17 以上へ修正し、前提の節へ案内。英語ガイドの `translated_from` を更新                  |
| 3   | 公式情報と実装との整合を確認              | DEV    | done | 2026-12-04 に公式手順を確認。`package.json` の `engines`、doctor の hint、Dev Container の生成処理と照合                    |
| 4   | executor の整形・カタログ・履歴リンク検査 | DEV    | done | Prettier で整形。カタログ・履歴リンク検査は終了コード 0。カタログには既存の参照先・再エクスポートの警告あり                 |
| 5   | Markdown lint と親の検証                  | runner | open | pipeline 指示により executor での実行は禁止。`npm run lint:md` を含む指定検査を executor 終了後に親 runner が実行する       |
| 6   | 2 回目のリンク修正                        | DEV    | done | README の wikilink を文書サイトの URL に置換。日英ガイドの OpenCode URL を版なしに変更し、翻訳元ハッシュを更新              |

## 5. 対応結果

### 実施内容と成果物

- 日本語・英語の入門ガイドの冒頭に「前提」を追加。macOS、Windows ＋ Git Bash、Linux・WSL、Dev Container の道具・導入例・doctor の確認コマンドを表にし、Git の名前とメール、Claude Code・Codex・OpenCode の導入とログインを集約した。
- CLI の公式手順は autolink で記載。Claude Code と Codex の npm 導入例を doctor の hint とそろえ、OpenCode は生成処理で採用する `opencode-ai` の公式 V1 手順を参照した。doctor は認証状態を確認しないことも明示した。
- 「ワークスペースの準備と導入」「使う環境のパターン」「Windows と Git Bash で使う」は新設の節への参照へ整理。Windows 固有の長いパス・改行・`cmd.exe` の説明は残した。
- `README.ja.md`・`README.md` の最低版を Node.js 22.17 以上に修正して前提へ案内し、英語ガイドへ同じ内容を反映した。`translated_from.source_hash` は整形後の日本語正本全体の SHA-256、日付は 2026-12-04 とした。
- CLI の動作・doctor の判定・設定・`CHANGELOG.md` は変更していない。

### 2 回目の実行（2026-12-04）

- README.ja.md の入門ガイド・オーケストレーター運用ガイドと README.md の入門ガイドへの wikilink を、既存の記載と同じ文書サイトの `.html` URL への Markdown リンクに置き換えた。README.md のオーケストレーター運用ガイドへの参照はすでに通常リンクだったため維持した。見出し anchor は付けていない。
- 日英の入門ガイドの OpenCode 公式手順を <https://opencode.ai/docs/> に変更し、英語ガイドの `translated_from.source_hash` を整形後の日本語正本全体の SHA-256 に更新した。本文の手順・コマンドは完了条件の指定どおり維持した。
- 版なしの OpenCode 公式ページが開けることを確認した。同ページの現行の npm 導入例は `@opencode/cli` だが、本タスクの 2 回目の範囲は URL の修正のみのため、既存の `opencode-ai` の導入例は変更していない。実装側と合わせた導入例の更新が必要なら別途判断する。

### 検証と申し送り

- executor の検査は作業内容の No. 4 のとおり。Markdown だけの変更のため、ファイル単位の YAML schema 検査は適用外。
- 個票の完了条件にある Markdown lint は、pipeline 指示に従い親 runner の `npm run lint:md` に委ねる。その他の指定済み親検証も executor 終了後の結果を確認すること。executor は result を編集せず、本節の内容と検証結果を reporter・runner へ引き継ぐ。
- 2 回目も、変更した Markdown 5 ファイルを Prettier で整形した。カタログ・履歴リンク検査、`node --import tsx src/specdojo.ts register build --project prj-0001`、`git diff --check` は終了コード 0。README の wikilink が残っていないこと、Node.js 最低版、日英の OpenCode URL、翻訳元ハッシュの一致も確認した。カタログの警告は No. 4 と同種の既存参照に関するもの。指定された親検証は runner に委ねる。

### CHANGELOG に書く事項

- 区分: 不具合修正（Fixed）
- 行の文案: 入門ガイドの日英版に OS ごとの前提と agent CLI の導入・ログイン手順を集約し、README と入門ガイドの Node.js 最低版を 22.17 以上に統一した。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide|Quick Start ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]（doctor の確認項目）
- [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]]（Dev Container の構成）
