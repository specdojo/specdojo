---
specdojo:
  id: prj-0001:xer-pjr-xdta-20261201t213854z-84f0f379
  type: exec-result
  task_id: PJR-XDTA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XDTA/20261201T213854Z-84f0f379/plan.md
  started_at: "2026-12-01T21:39:24.211Z"
  completed_at: "2026-12-01T22:37:00.905Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- docs:dev の起動を段ごとに測った。いちばん遅い段は生成物の再生成（docs:generate:fresh、21.6 秒）で、`external_projects` があると `--skip-fresh` が毎回 6 段すべてを作り直していた。`src/commands/build-freshness.ts` の判定から `external_projects` を外し、変更がない 2 回目の起動は 30.6 秒から 8.5 秒になった。Mermaid と D2 はもともと変わっていない図を作り直していなかったので、変えた図だけを作り直すことを確かめる単体テストを足した。一部の段を飛ばした生成と全段の生成は 383 ファイル中 382 が一致し、違いは dashboard の `generated_at` だけだった。コマンドリファレンスと個票を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+1 / -1 行
- `src/commands/build-freshness.ts`: 変更、+4 / -5 行
- `tests/packages/docs-site/d2.test.ts`: 変更、+18 / -0 行
- `tests/packages/docs-site/gen-mermaid-svg.test.ts`: 変更、+27 / -0 行
- `tests/src/commands/build-freshness.test.ts`: 変更、+14 / -0 行

## 3. 申し送り

- いちばん遅い段は Mermaid ではなく生成物の再生成（docs:generate:fresh）だった。完了条件の例（図の SVG）ではなく、測っていちばん遅かったこの段を直すと executor が決めた。Mermaid と D2 はすでに図ごとのハッシュと manifest で作り直しを避けていたため、コードは変えず単体テストだけを足した。
- `external_projects` を判定をあきらめる理由から外した理由: 既定の 6 段（exec refresh・catalog・register・yaml-pages・dashboard・index）のソースに `external_projects` の参照がない。参照するのは登録簿へ書く操作と orchestrator だけである。宣言は共通の鍵に入る `.specdojo/` にある。`repos` と repo の外を指すパスは、今までどおり作り直す側に倒す。
- docs:build は流していない。docs:build は `--skip-fresh` なしの docs:generate を通り、今回変えた判定を通らない。SVG の生成コードも変えていないので、SVG と HTML は直す前と同じになると判断した。代わりに、一部の段を飛ばした生成物と全段の生成物を内容のハッシュで比べ、一致を確かめた（違いは dashboard.md の `generated_at` だけ）。文書サイトのビルドはオーケストレーターが区切りでまとめて流す。
- 計測で docs:generate を流したため、Git 管理外の `.specdojo/doc-index.json` と `generated/` が作り直された。計測用のスクリプトは `tmp/xdta/` にある（commit 対象外）。
- 残課題の候補（別の項目にする）: VitePress の dev 起動時の検索索引の作成（約 6.4 秒）と、文書を変えた後の register build（約 6.7 秒）・dashboard build（約 7.3 秒）。
- CHANGELOG の文案（区分 Fixed）は個票の「CHANGELOG に書く事項」にある。
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-01T21:40:19.580Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
