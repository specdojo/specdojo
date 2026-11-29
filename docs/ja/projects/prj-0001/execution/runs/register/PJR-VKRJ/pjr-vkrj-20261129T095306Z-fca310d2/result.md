---
specdojo:
  id: prj-0001:xer-pjr-vkrj-20261129t095306z-fca310d2
  type: exec-result
  task_id: PJR-VKRJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VKRJ/pjr-vkrj-20261129T095306Z-fca310d2/plan.md
  started_at: "2026-11-29T09:53:15.812Z"
  completed_at: "2026-11-29T09:55:50.899Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 移行ガイドを deprecated にして冒頭に正本の案内を書き、構成ガイドに版ごとの移行ガイドを作らない方針を 1 文追記した。個票の作業内容・対応結果（CHANGELOG に書く事項: なし）を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/guides/release-v0-3-0-migration-guide.md`: 変更、+3 / -1 行

## 3. 申し送り

- 判断: 方針の記載先は docs-structure-guide の「ディレクトリ・ファイルの命名ルール」末尾にした。本文は直さない指定のため、実装との突き合わせで見つかる食い違いはなく、記録はなし。
- CHANGELOG に書く事項: なし（利用者の操作に影響しない文書の状態変更のため）。
- 適用外の検証: `npm run lint:md`（親 runner が実行する検査のため executor では実行しない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
