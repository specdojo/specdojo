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
  completed_at: "2026-11-29T21:06:15.569Z"
  agent: sol-executor
  block_reason: "executor validation failed or not run: npm run build"
---

# Edit Result

## 1. 実施内容

- 本体の checkout において `npx specdojo` が別 checkout の `dist` を起動してしまう問題に対し、`npm run build` 後に `npm start --` を使用する起動手順を定義し、文書化しました。

## 2. 変更ファイル

- `CONTRIBUTING.md`: 本体の checkout での起動方法として `npm run build` と `npm start --` を使う手順を追加しました。
- `docs/ja/projects/prj-0001/030-project-management/pm-orchestrator-playbook.md`: 運用メモの第 1.1 節に、本体向け起動方法の例外手順を追記しました。

## 3. 申し送り

- 決めた方法: 本体の checkout・worktree では `npm run build` の後に `npm start --` を使う。既存の `start` script (`node dist/specdojo.js`) で足りるため `package.json` は変更していない。
- 配布する本文の「提示するコマンドは `npx specdojo` で統一する」は変更せず、本体向けの例外を運用メモに記載した。
- npm run build の確認はオーケストレーターが 2026-11-30 にこの worktree で行い、通った。目印を入れた build 後の `npm start -- --help` では目印が出たが、PATH 上の `specdojo --help` では出なかったことを確認済み。
- CHANGELOG に書く事項: 区分 Documentation。本体の checkout で `npx specdojo` が別 checkout を起動する問題に対し、`npm start -- &lt;コマンド&gt;` で起動する手順を `CONTRIBUTING.md` に追加した旨を記載する。
- 決めた方法: 本体の checkout・worktree では npm run build の後に npm start -- を使う。既存の start script (node dist/specdojo.js) で足りるため package.json は変更していない。
- 配布する本文の「提示するコマンドは npx specdojo で統一する」は変更していない。本体向けの例外は運用メモの第 1.1 節に書いた。
- npm run build の確認はオーケストレーターが 2026-11-30 にこの worktree で行い、通った。目印は npm start -- --help にだけ出て、PATH の specdojo --help には出なかった。目印は戻して build し直した。
- CHANGELOG に書く事項: 区分は Documentation。行の文案は、本体の checkout で npx specdojo が別 checkout を起動する問題に対し、npm start -- &lt;コマンド&gt; で起動する手順を CONTRIBUTING.md に追加した、とする。
- 対象 `src/specdojo.ts` は未変更: 確認用の目印を一時的に入れた後、戻して build し直した。最終的な差分は残っていない。
- 適用外の検証: `npm run build`（executor の sandbox では流せない。オーケストレーターが 2026-11-30 にこの worktree で build と npm start -- --help の確認を行い、通った。）

## 4. 進め方

本体の checkout では `node_modules/.bin/specdojo` が存在せず、`npx specdojo` を実行すると別の checkout やキャッシュされた複製が起動するため、現在の checkout の `dist` を直接利用する `npm start --` による起動手順を決定し、`CONTRIBUTING.md` および運用メモに文書化した。
