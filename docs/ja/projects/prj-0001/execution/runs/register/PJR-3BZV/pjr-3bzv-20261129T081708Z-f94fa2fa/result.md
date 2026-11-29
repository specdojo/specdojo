---
specdojo:
  id: prj-0001:xer-pjr-3bzv-20261129t081708z-f94fa2fa
  type: exec-result
  task_id: PJR-3BZV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3BZV/pjr-3bzv-20261129T081708Z-f94fa2fa/plan.md
  started_at: "2026-11-29T08:17:13.202Z"
  completed_at: "2026-11-29T08:24:09.779Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- exec 系 4 本と docs 系のガイドで重複していた 7 種類の説明について正本を決め、ほかは wikilink の参照に置き換えた。対象は PJR-XE6W の No 5 と、PJR-X250 の T8（S6・B4・B6・G3）・T9（G4）。消す側にしかなかった事実（`runner_context` の 2 項目、merge の方式の表と squash の設定、承認節への書き戻し）は正本へ移した。除外の正本の表には、実装で確かめた `.specdojo/doc-index.json` を足した。T9（G4）は節を移さないと決めた。個票の作業内容と対応結果（正本と理由の表、食い違い、判断した点、CHANGELOG の文案）を更新した。変えたファイル: docs/ja/specdojo/guides/ の exec-operation-guide.md、exec-config-guide.md、exec-worktree-guide.md、plan-result-lifecycle-guide.md、docs-structure-guide.md、branch-workflow-guide.md、register-operation-guide.md、release-v0-3-0-migration-guide.md と、個票 pjr-3bzv-guides-dedupe-canonical.md。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更、+4 / -31 行
- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+10 / -0 行
- `docs/ja/specdojo/guides/exec-config-guide.md`: 変更、+10 / -13 行
- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+4 / -10 行
- `docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更、+10 / -9 行
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+3 / -17 行
- `docs/ja/specdojo/guides/register-operation-guide.md`: 変更、+2 / -2 行
- `docs/ja/specdojo/guides/release-v0-3-0-migration-guide.md`: 変更、+2 / -5 行

## 3. 申し送り

- T9（G4）: 登録簿運用ガイドの見張り・手当て・診断の節は移さないと決めた。設定は exec設定ガイド、動きと記録は登録簿運用ガイドに既に分かれていて重複がない。`guide-authoring-standard` に行数の上限がなく、移し先の exec運用ガイドも 1,000 行近い。新しいガイドを作るとこの項目の対象の外になる。長さが問題になれば、別の項目で分けるかを決める。
- 洗い出しと実装の食い違い: XE6W 5.4 No 1 の除外の表に `.specdojo/doc-index.json` がなかった（`src/exec/worktree-ops-commit.ts` の `isCommitTargetPath` は除く）。正本にした exec worktree運用ガイドの表に 1 行足した。
- 変えた箇所の文書へのリンクは wikilink で書いた。変えていない箇所の Markdown リンク（例: exec運用ガイドの「失敗理由の要約だけでは」の段落）はそのままにした。
- CHANGELOG に書く事項（個票の 5.5 と同じ）: 区分は「変更（文書）」。行の文案は「exec 系と文書・ブランチ・登録簿のガイドで重複していた説明（register の実行場所と post-review の既定、検証の判定規則、全件テストの時機、再実行の手順、commit から除くパス、`Refs:` の運用、承認方式）の正本を決め、ほかのガイドは参照に置き換えた（PJR-3BZV）。」

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
