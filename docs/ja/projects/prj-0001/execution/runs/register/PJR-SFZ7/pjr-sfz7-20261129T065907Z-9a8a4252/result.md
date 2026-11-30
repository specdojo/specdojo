---
specdojo:
  id: prj-0001:xer-pjr-sfz7-20261129t065907z-9a8a4252
  type: exec-result
  task_id: PJR-SFZ7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SFZ7/pjr-sfz7-20261129T065907Z-9a8a4252/plan.md
  started_at: "2026-11-29T06:59:12.916Z"
  completed_at: "2026-11-29T07:01:59.544Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 3ガイドのコマンドを build --only &lt;区分&gt; にそろえ、個票の作業内容・対応結果（CHANGELOG は「なし」）を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-editing-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/project-move-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+17 / -17 行

## 3. 申し送り

- G2 は注記で残す案ではなく build --only への全面置換を選んだ。内部互換の入口を残すと誤用につながるため。「登録簿の再生成」という言い換えは行わず、コマンド名だけ置き換えた。
- 洗い出しと今の実装の食い違いは見つからなかった。確認は npx specdojo build --help で行い、command-reference と設定リファレンスの読み直しはしていない。
- CHANGELOG に書く事項: なし。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
