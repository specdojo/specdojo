---
specdojo:
  id: prj-0001:xer-pjr-100s-20261129t141643z-c7ccd946
  type: exec-result
  task_id: PJR-100S
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-100S/pjr-100s-20261129T141643Z-c7ccd946/plan.md
  started_at: "2026-11-29T14:16:48.862Z"
  completed_at: "2026-11-29T14:26:13.942Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- guide・philosophy・standard・reference を書き方の標準を物差しにして grade できるようにした。`type` から `&lt;type&gt;-authoring-standard.md` を参考資料に加え、物差しとして使うよう plan で指示する。評価は `--target deliverable --path` で行う。単体テスト 3 件、コマンドリファレンス、個票の対応結果（調査結果・決めたこと・運用メモの文案・CHANGELOG の文案）を更新した。実際の grade の実行は流していない。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+3 / -2 行
- `src/grade/plan.ts`: 変更、+6 / -0 行
- `src/grade/targets.ts`: 変更、+23 / -1 行
- `tests/src/grade/grade.test.ts`: 変更、+43 / -1 行

## 3. 申し送り

- 実際の grade（個票の作業内容 6）は agent を起動して利用枠を使うため executor では流していない。オーケストレーターが `grade run --target deliverable --path &lt;document.md&gt;` で流す。
- 決めたこと: 新しい `--target` は足さず `--target deliverable --path` で評価する。target を足すと `grade_rubric.weights`・観点の `grade_targets`・schema の列挙・結果の `target` に影響が広く及ぶ。`kata` だと `vp-qe-kata-conformance` が guide にかかって合わない。種類ごとの重みや自動探索が要るようになったら別の todo にする。
- 決めたこと: 書き方の標準は利用リポジトリにあるときだけ参考資料に加える。plan の参考資料はリポジトリ内のパスに限られ（`resolveSafeRepositoryPath`）、package のパスを渡すと plan の生成が失敗するため。利用者は `kata eject` で標準を取り込む。
- 決めたこと: 書き方の標準の変更は `--changed-only` で検出しない（`comparison_sources` には足さない）。標準を直したときは、その種類の文書を `--path` で明示して流し直す。
- 運用メモ（`prj-0001:pm-orchestrator-playbook`）に足す小節「guide・philosophy・standard・reference の評価」の文案は個票の対応結果 5.4 にある。反映はオーケストレーターが行う。
- CHANGELOG の文案（区分 Changed）は個票の対応結果 5.5 にある。
- 保護された設定の変更は不要だった。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
