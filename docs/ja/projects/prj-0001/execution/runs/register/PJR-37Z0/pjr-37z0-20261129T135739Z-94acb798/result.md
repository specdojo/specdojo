---
specdojo:
  id: prj-0001:xer-pjr-37z0-20261129t135739z-94acb798
  type: exec-result
  task_id: PJR-37Z0
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-37Z0/pjr-37z0-20261129T135739Z-94acb798/plan.md
  started_at: "2026-11-29T13:57:44.827Z"
  completed_at: "2026-11-29T14:33:33.911Z"
  agent: sol-executor
  block_reason: "executor validation failed or not run: npm run build"
---

# Edit Result

## 1. 実施内容

- 本体の checkout において `npx specdojo` を実行すると、現在の checkout ではなく別 checkout や npx キャッシュ内の複製が起動される問題に対し、`npm run build` 後の `npm start -- &lt;コマンド&gt;` を使用する起動手順を決定し、関連文書へ反映しました。

## 2. 変更ファイル

- `CONTRIBUTING.md`: 本体の checkout での開発時における正しい CLI 起動手順として `npm start -- &lt;コマンド&gt;` を使う旨を追記しました。
- `docs/ja/projects/prj-0001/030-project-management/pm-orchestrator-playbook.md`: 運用メモの 1.1 節に、本体の checkout では `npx specdojo` ではなく `npm start --` を使用する例外を明記しました。

## 3. 申し送り

- 決定: `package.json` は変更せず、既存の `start` script (`node dist/specdojo.js`) を活用します。自分自身への `bin` リンクは環境依存や別 checkout の誤起動を招く恐れがあるため採用しませんでした。
- 配布する本文の「提示するコマンドは `npx specdojo` で統一する」という方針は維持しつつ、本体での例外を運用メモに記載しました。本文へ反映する場合の文案として「SpecDojo を依存として導入した利用リポジトリでは `npx specdojo`、本体の checkout では `npm start --` を使う」ことを提案します。
- `src/specdojo.ts` に一時的に挿入していた識別文字列は削除済みです。ただし、削除後の再 build および `npm start -- --help` による動作確認は sandbox 環境の制約により未実施となっています。
- CHANGELOG への記載推奨事項: 区分 Documentation、「本体の checkout で `npx specdojo` が別 checkout を起動する問題に対し、`npm start -- &lt;コマンド&gt;` で起動する手順を `CONTRIBUTING.md` に追加した」。
- 決定: package.json は変えず、既存の start script（node dist/specdojo.js）を使う。自分自身への bin リンクは保護された設定や環境ごとの npm link を要し、別 checkout の誤起動を再発させ得るため採らなかった。
- 配布する本文の「提示するコマンドは npx specdojo で統一する」は変えていない。本体では npm start -- を使う例外を運用メモの 1.1 節に明記した。本文へ反映する場合の文案は「SpecDojo を依存として導入した利用リポジトリでは npx specdojo、本体の checkout では npm start -- を使う」。
- src/specdojo.ts に一時的に入れた識別文字列は戻した。戻した後の再 build と npm start -- --help での消失確認は executor の sandbox で実行できず、実施していない。
- CHANGELOG に書く事項: 区分は Documentation。行の文案は「本体の checkout で npx specdojo が別 checkout を起動する問題に対し、npm start -- &lt;コマンド&gt; で起動する手順を CONTRIBUTING.md に追加した」。
- 対象 `src/specdojo.ts` は未変更: 前回の試行で入れた起動先確認用の一時的な識別文字列を戻した。本変更に src の変更は不要で、HEAD との差分はない。
- 適用外の検証: `npm run validate:history-links`（変更した個票は docs/ja/projects/prj-0001/controls/project-register/pjr-37z0-npx-specdojo-in-own-checkout.md で、追記は wikilink を使わず Markdown リンクも含まない。）

## 4. 進め方

本体 checkout における `npx` の挙動（別ディレクトリのバイナリを優先する）を回避するため、`package.json` の `start` スクリプト経由で直接 `dist/specdojo.js` を起動する方法を採用しました。この手順を開発者向けガイド（`CONTRIBUTING.md`）およびオーケストレーター運用メモに明文化することで対応しました。
