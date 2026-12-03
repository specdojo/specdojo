---
specdojo:
  id: prj-0001:xer-pjr-2qbj-20261202t224041z-a03298c0
  type: exec-result
  task_id: PJR-2QBJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2QBJ/20261202T224041Z-a03298c0/plan.md
  started_at: "2026-12-02T22:40:47.976Z"
  completed_at: "2026-12-02T22:53:25.053Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- test-integration の失敗の原因はテストの期待値だった。hook が commit を拒むと、grade は設計どおり再試行 state（`execution/grade/pipeline/*.json`）を作業ツリーに残すが、前のテストは未追跡で残るファイルを criteria と結果の 2 つと決め打ちしていた。integration テストの期待値を criteria・pipeline state・結果の 3 つに直し、pipeline state の中身と、再開して commit されるのが criteria と結果の 2 つだけでそのとき pipeline state が消えることを確かめるようにした。tests/src/grade/commit.integration.test.ts は 5 件、tests/src/grade/commit.test.ts は 2 件とも通る。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+3 / -1 行
- `src/grade/commit.ts`: 変更、+1 / -1 行
- `tests/src/grade/commit.integration.test.ts`: 変更、+55 / -15 行
- `tests/src/grade/commit.test.ts`: 追加、+40 / -0 行

## 3. 申し送り

- test-integration の失敗の原因: hook（pre-commit / commit-msg）が commit を拒むと、grade は設計どおり再試行 state の execution/grade/pipeline/&lt;doc&gt;.json を作業ツリーに残す。前のテストは、拒まれた後に未追跡で残るファイルを criteria と結果の 2 つと決め打ちしていたため、実際の 3 つと合わずに落ちた。実装は直さず、テストの期待値を直した。
- テストの直し方: 拒まれた後に残る未追跡ファイルを criteria・pipeline state・結果の 3 つと期待するようにした。pipeline state の中身（document、`last_run_id`、`stage_failed`、`consecutive_failures`）を確かめ、同じ run ID で再開したときに commit されるのが criteria と結果の 2 つだけで、そのとき pipeline state が消えることも確かめる。
- grade の commit の件名を `chore(grade): record &lt;run-id&gt;` にした（commitlint の標準設定に通る）。command-reference.md に、hook などで commit が失敗した場合の扱いと件名を書いた。
- 個票は統合先の版のままにし、書き換えていない（再開の指示に従った）。登録簿へ移した記録の後に、この handoff の内容を続けて書く必要がある。
- 対象 `docs/ja/projects/prj-0001/controls/project-register/pjr-2qbj-grade-run-concurrent-integration.md` は未変更: 再開の指示で、個票は統合先の版に戻して書き換えず、記録は handoff に書くと決められているため
- 適用外の検証: `npm run validate:history-links`（今回の worktree の差分で、自分で変えた履歴ファイル（個票・plan・result）がない。個票は統合先の版に戻してあり、plan.md は runner が更新した）
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-02T22:51:09.460Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
