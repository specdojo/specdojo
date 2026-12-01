---
specdojo:
  id: prj-0001:xer-pjr-zxc8-20261201t031527z-5f48ee45
  type: exec-result
  task_id: PJR-ZXC8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZXC8/20261201T031527Z-5f48ee45/plan.md
  started_at: "2026-12-01T03:15:36.015Z"
  completed_at: "2026-12-01T03:26:23.113Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の実行の直す点を実装した。専用ブランチを有効にした project では exec のイベントを書き換えず、古い置き場への参照を読むときに新しい置き場へ読み替える（resolveRunRecordRef）。空の run のディレクトリは移さず件数を示し、書き換えずに残す専用ブランチのファイルの件数を --dry-run に出す。専用ブランチ有効の repo で移し替えから commit までが register-branch-guard を通る統合テストと単体テスト 3 件を足し、ガイド・コマンドリファレンス・個票を更新した。prj-0001 の --dry-run（修正後）では 362 件のイベントを残し、空の run は 0 件。prj-0001 の実際の移し替えは流していない。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+15 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+24 / -24 行
- `src/exec/pipeline-state.ts`: 変更、+3 / -2 行
- `src/exec/shorten-run-dirs.ts`: 変更、+32 / -3 行
- `src/exec/watch-scan.ts`: 変更、+4 / -1 行
- `src/shared/run-records.ts`: 変更、+25 / -0 行
- `tests/src/exec/pipeline-state.test.ts`: 変更、+34 / -0 行
- `tests/src/exec/shorten-run-dirs.test.ts`: 変更、+43 / -1 行
- `tests/src/exec/shorten-run-dirs.integration.test.ts`: 追加、+149 / -0 行

## 3. 申し送り

- prj-0001 の既存の記録の移し替え（個票の作業内容 No 5）は完了条件により executor では流していない。統合の後に、オーケストレーターが利用者の承認のもとで、個票の「移し替えの手順（prj-0001）」に従って流す。npx specdojo は古い dist を使うため、先に build してから流すこと。修正後のソースでの --dry-run は、1931 件移動・2 件スキップ（worktree が残る run）・参照の書き換え 7442 件・exec のイベント 362 件は書き換えない・空の run 0 件・最長のパス 263→195 文字。
- 決めたこと: exec のイベントは書き換えず、古い置き場を指す参照を読むときに新しい置き場へ読み替える方法（推奨の 1 つ目）にした。イベントは追記だけの記録で、書き換えると専用ブランチと統合先の両方で commit と register branch-merge を合わせる必要があるため。専用ブランチを使わない project では、これまでどおりイベントも書き換える。
- 空の run のディレクトリはコマンドでは消さず、件数だけを出す。exec validate --records-only は空のディレクトリを誤りにするため、ガイドには中身を確かめて手で消してから検査すると書いた。
- CHANGELOG の文案（移行の注意に、専用ブランチ・git 管理外のファイル・空の run の扱いを追記した）は個票の「CHANGELOG に書く事項」にある。CHANGELOG.md は変えていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
