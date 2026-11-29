---
specdojo:
  id: prj-0001:xer-pjr-qqa0-20261129t082614z-f7bfbf4c
  type: exec-result
  task_id: PJR-QQA0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QQA0/pjr-qqa0-20261129T082614Z-f7bfbf4c/plan.md
  started_at: "2026-11-29T08:26:20.066Z"
  completed_at: "2026-11-29T08:32:26.945Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 20 ガイドで docs 配下の文書への Markdown リンクを wikilink に置き換えた。exec-templates 配下 29 件（id なし）と見出し付き 1 件は Markdown リンクのまま残した。個票の作業内容・対応結果・CHANGELOG 小節（なし）を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更、+5 / -5 行
- `docs/ja/specdojo/guides/docs-editing-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+11 / -11 行
- `docs/ja/specdojo/guides/exec-config-guide.md`: 変更、+6 / -6 行
- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+16 / -16 行
- `docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更、+3 / -3 行
- `docs/ja/specdojo/guides/kata-guide.md`: 変更、+16 / -16 行
- `docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更、+5 / -5 行
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+4 / -4 行
- `docs/ja/specdojo/guides/practice-system-composition-guide.md`: 変更、+8 / -8 行
- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+13 / -13 行
- `docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更、+3 / -3 行
- `docs/ja/specdojo/guides/review-guide.md`: 変更、+3 / -3 行
- `docs/ja/specdojo/guides/routine-operation-guide.md`: 変更、+5 / -5 行
- `docs/ja/specdojo/guides/ryu-guide.md`: 変更、+15 / -15 行
- `docs/ja/specdojo/guides/schedule-design-guide.md`: 変更、+6 / -6 行
- `docs/ja/specdojo/guides/schedule-operation-guide.md`: 変更、+6 / -6 行
- `docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更、+51 / -51 行
- `docs/ja/specdojo/guides/track-design-guide.md`: 変更、+6 / -6 行
- `docs/ja/specdojo/guides/waza-guide.md`: 変更、+7 / -7 行

## 3. 申し送り

- 決定: `ryu-guide` の `exec-templates` 配下 29 件は frontmatter の `id` がなく wikilink にできないため Markdown リンクのまま残した。次のアクション: テンプレートへ `id` を持たせるか、リンクを外すかを決める。
- 決定: `routine-operation-guide` の `command-reference.md#81-...` は見出しの移動を保つため置き換えなかった。次のアクション: 見出し付き wikilink 記法の扱いを確かめてからそろえる。
- ガイドごとの置き換え件数は置き換え時の一覧からの集計で、1 件程度のずれがありうる（個票の対応結果に記載）。
- CHANGELOG に書く事項: なし。
- 適用外の検証: `npm run lint:md`（親 runner が実行する許可リスト済みの検査のため、executor では実行しない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
