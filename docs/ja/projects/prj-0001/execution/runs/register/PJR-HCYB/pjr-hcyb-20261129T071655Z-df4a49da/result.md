---
specdojo:
  id: prj-0001:xer-pjr-hcyb-20261129t071655z-df4a49da
  type: exec-result
  task_id: PJR-HCYB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HCYB/pjr-hcyb-20261129T071655Z-df4a49da/plan.md
  started_at: "2026-11-29T07:17:01.085Z"
  completed_at: "2026-11-29T07:21:56.978Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-HCYB の個票の対応結果に、skill `specdojo-exec-recover` と `specdojo-close-check` の正本・Claude Code の入口の全文の案、本文の「止まったときの対処」「close の前の確かめ方」の置き換えの案、配る skill を挙げた文書の文案、CHANGELOG に書く事項を書いた。保護された設定は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 反映の手順: 個票の対応結果の 5.1〜5.3 の全文の案（`.agents/skills/specdojo-exec-recover/SKILL.md`、`.claude/skills/specdojo-exec-recover/SKILL.md`、`.agents/skills/specdojo-close-check/SKILL.md`、`.claude/skills/specdojo-close-check/SKILL.md`、本文の正本 `.agents/specdojo-orchestrator.agent.md` の 2 つの節）を、indie の承認のもと feature ブランチで skill `specdojo-exec-in-session` の手順で反映する。その後 `npm run orchestrator:sync` と `npm run lint:orchestrator-sync` を通す。作業内容の 4 は担当をオーケストレーターにして `open` のまま残した。
- 反映の順番: PJR-DRD0 の本文の冒頭の文の案（本文が名前とパスを挙げた skill は読む）の後に反映するか、同じ feature ブランチで反映する。今の冒頭の文（同じ名前の `SKILL.md` を別に探して読まない）のままだと、新しい 2 つの呼び出しと食い違う。
- 作業内容の 5: `exec-config-guide` と `command-reference` で配る skill を挙げた文の文案を、個票の対応結果の 5.4 に書いた。反映の前に直すと配っていない skill を書くことになるため、4 と同じ feature ブランチで直す。
- 決めた点: 本文の 2 つの節の見出しは残し、中身を呼び出しの一文と要点の 1 行に置き換える。運用メモとその rulebook・template・sample が節の名前で参照しているため。運用メモの「止まったときの再開の使い分け」と「executor の報告に頼らないこと」の参照先は直していない。skill を直接指すように直すのは反映の後に行う。
- 決めた点: skill の中身は本文の今の記述を言い換えずに移し、足したのは入口の手順（原因の読み方、承認、close のコマンド）だけにした。本文の「タスク実行」の waiting の案内の 1 段落は、置き換えの対象の外のため残した。skill の `##` には、既存の skill に合わせて番号を付けていない。
- CHANGELOG に書く事項（個票の 5.6）: 区分は Changed。行の文案: 配るオーケストレーターの本文から、run が止まったときの対処と close の前の確かめ方を skill `specdojo-exec-recover`・`specdojo-close-check` に切り出しました。本文には呼び出しの一文と守る要点だけを残し、2 つの skill は `init`・`config scaffold` で `.agents/skills/` と `.claude/skills/` へ配ります。
- 個票の完了条件の 33〜35 行目は文字が壊れている（`一�` など）。executor は完了条件を変えないため、そのままにした。オーケストレーターが統合先の版を確かめて直すかを決める。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
