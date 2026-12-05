---
specdojo:
  id: prj-0001:xer-pjr-pcba-20261201t225722z-a38fbf62
  type: exec-result
  task_id: PJR-PCBA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PCBA/20261201T225722Z-a38fbf62/plan.md
  started_at: "2026-12-01T22:57:27.944Z"
  completed_at: "2026-12-01T23:03:12.871Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 成果物リファレンスの表に、rulebook の frontmatter から生成する「型」列（ru・sa・te・re）を追加した。生成は index build に組み込み、古さの検査は index kata-column --check で行う。単体テスト 7 件と typecheck・lint:ts・lint:md は通過した。

## 2. 変更ファイル

- `docs/ja/specdojo/references/deliverables-reference.md`: 変更、+164 / -163 行
- `src/docs/index-command.ts`: 変更、+38 / -0 行
- `src/docs/deliverables-reference-kata.ts`: 追加、+174 / -0 行
- `tests/src/docs/deliverables-reference-kata.test.ts`: 追加、+108 / -0 行

## 3. 申し送り

- `index kata-column --check` を `package.json` の script（案: `lint:kata-column`）や `lefthook.yml` に載せるかは、保護された設定のため人間の判断に残した。
- 英語版の成果物リファレンスは `docs/en` に存在しないため対応不要と判断した。
- 列幅を揃えた整形表が 1 つだけ `prettier-ignore` を持たなかったため、その表に `&lt;!-- prettier-ignore --&gt;` を足した。
- CHANGELOG に書く事項: 区分 Added。成果物リファレンスの表に、rulebook の frontmatter から生成する「型」列（ru・sa・te・re）を追加。`specdojo index kata-column [--check]` を追加し、`index build` で更新する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
