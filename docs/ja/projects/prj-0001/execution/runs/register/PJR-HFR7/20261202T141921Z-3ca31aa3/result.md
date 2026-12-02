---
specdojo:
  id: prj-0001:xer-pjr-hfr7-20261202t141921z-3ca31aa3
  type: exec-result
  task_id: PJR-HFR7
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HFR7/20261202T141921Z-3ca31aa3/plan.md
  started_at: "2026-12-02T14:19:27.728Z"
  completed_at: "2026-12-02T14:38:36.758Z"
  agent: opus-executor
  block_reason: "parent validation failed: test-docs"
---

# Edit Result

## 1. 実施内容

- CDFD の 3 つの型の色と線をそろえました（正本は `cdfd-d2-rulebook` の「色と線の決まり」）。
- プロセスグループ別をシーケンス図にし、ユースケース別の色をそろえ、全体概要を配置を変えずに色分けしました。
- template と recipe も合わせ、縦のレーンの比較版 3 つを削除しました。
- 図ごとの重なりの数と、正本の置き場とその理由は個票に記載しています。

## 2. 変更ファイル

- `docs/ja/specdojo/recipes/cdfd-overview-recipe.md`: CDFD 全体概要のレシピを更新しました。
- `docs/ja/specdojo/recipes/cdfd-recipe.md`: CDFD のレシピを更新しました。
- `docs/ja/specdojo/recipes/cdfd-uc-recipe.md`: CDFD ユースケース別レシピを更新しました。
- `docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md`: D2 用の rulebook を更新しました。
- `docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`: D2 シーケンス図用の rulebook を更新しました。
- `docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md`: Mermaid 用の rulebook を更新しました。
- `docs/ja/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`: Mermaid シーケンス図用の rulebook を更新しました。
- `docs/ja/specdojo/rulebooks/cdfd-overview-rulebook.md`: CDFD 全体概要の rulebook を更新しました。
- `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`: CDFD の rulebook を更新しました。
- `docs/ja/specdojo/rulebooks/cdfd-uc-rulebook.md`: CDFD ユースケース別 rulebook を更新しました。
- `docs/ja/specdojo/samples/cdfd-lanes-sample.md`: 削除、+0 / -434 行
- `docs/ja/specdojo/samples/cdfd-overview-lanes-sample.md`: 削除、+0 / -329 行
- `docs/ja/specdojo/samples/cdfd-overview-sample.md`: CDFD 全体概要のサンプルを更新しました。
- `docs/ja/specdojo/samples/cdfd-sample.md`: CDFD のサンプルを更新しました。
- `docs/ja/specdojo/samples/cdfd-uc-lanes-sample.md`: 削除、+0 / -251 行
- `docs/ja/specdojo/samples/cdfd-uc-sample.md`: CDFD ユースケース別サンプルを更新しました。
- `docs/ja/specdojo/templates/cdfd-overview-template.md`: CDFD 全体概要のテンプレートを更新しました。
- `docs/ja/specdojo/templates/cdfd-template.md`: CDFD のテンプレートを更新しました。
- `docs/ja/specdojo/templates/cdfd-uc-template.md`: CDFD ユースケース別テンプレートを更新しました。

## 3. 申し送り

- 型の変更のため、全体概要・プロセスグループ別・ユースケース別の rulebook と sample の組の grade が要る。この項目では流していない。統合の後にオーケストレーターが流す。
- `_ASSUMPTION_`: ユースケース別の開始・終了の六角形を、橙（`#fff3e0` / `#fb8c00`）から黄（`#fffde7` / `#f9a825`）に変えた。入力の色で仕入グループが橙になり、色相が重なるため。違う色にする場合は `cdfd-d2-rulebook` の「色と線の決まり」と 3 つの sample・template を直す。
- `_ASSUMPTION_`: 入荷検品の図で、中間のイベント「仕入記録が確定された」へ入っていた「13. 確定結果」は、先に書く経路の売場補充（P-02-04）への線にした。分かれる前の番号が 1〜13 であることは図直後の注記に書いた。
- SpecDojo 自身のプロダクトの CDFD（`docs/ja/product/010-business-specs/010-data-flow/cdfd-*.md`）は、前の色と縦のレーンのまま。型に合わせる場合は別の登録簿項目で直す。
- `cdfd-lanes-sample.md`・`cdfd-overview-lanes-sample.md`・`cdfd-uc-lanes-sample.md` の削除は `git rm` で index に stage された状態（stage を戻す操作は承認が要るため残した）。commit は親の runner に任せる。
- `CHANGELOG.md` は変えていない。区分「型と文書」に足す 3 行の文案を個票の「CHANGELOG に書く事項」に書いた。
- `_ASSUMPTION_:` ユースケース別の開始・終了の六角形を、橙（#fff3e0 / #fb8c00）から黄（#fffde7 / #f9a825）に変えた。入力の色で仕入グループが橙になり、色相が重なるため。違う色にする場合は cdfd-d2-rulebook の「色と線の決まり」と 3 つの sample・template を直す。
- `_ASSUMPTION_:` 入荷検品の図で、中間のイベント「仕入記録が確定された」へ入っていた「13. 確定結果」は、先に書く経路の売場補充（P-02-04）への線にした。分かれる前の番号が 1〜13 であることは図直後の注記に書いた。
- SpecDojo 自身のプロダクトの CDFD（`docs/ja/product/010-business-specs/010-data-flow/cdfd-*.md`）は、前の色と縦のレーンのまま。型に合わせる場合は別の登録簿項目で直す。
- cdfd-lanes-sample.md・cdfd-overview-lanes-sample.md・cdfd-uc-lanes-sample.md の削除は git rm で index に stage された状態（stage を戻す操作は承認が要るため残した）。commit は親の runner に任せる。
- CHANGELOG.md は変えていない。区分「型と文書」に足す 3 行の文案を個票の「CHANGELOG に書く事項」に書いた。

## 4. 進め方

CDFD の図の型（全体概要、プロセスグループ別、ユースケース別）における色と線の定義を統一するため、`cdfd-d2-rulebook` を正本として各テンプレート、レシピ、サンプル、および rulebook を一括で更新しました。プロセスグループ別の図はシーケンス図形式に変更し、ユuseケース別についても色を合わせました。また、不要となった縦のレーン比較用サンプルを削除しました。
