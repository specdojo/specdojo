---
specdojo:
  id: prj-0001:xer-pjr-0e58-20261206t130041z-d5163fef
  type: exec-result
  task_id: PJR-0E58
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0E58/20261206T130041Z-d5163fef/plan.md
  started_at: "2026-12-06T13:00:53.995Z"
  completed_at: "2026-12-06T13:15:07.010Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 記録の移行の 1 つの入口 src/migrations/migrate-records.ts（5 段を順番に流す・--dry-run・stage まで・失敗した段で止まる）を作り、migrate-record-layout に JBR- の状態のガードを足した。notice の条件 `dir_has_direct_files`・`files_match` と 0.15.0 のお知らせ records-migration-0-15 を作り、run-records-relocation をまとめた。統合テスト・notice のテスト・ガイド・CLI リファレンス・個票を更新した。prj-0001 での確かめと npm test 相当は完了条件どおり統合の後・親の検証に残る。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+50 / -43 行
- `docs/ja/specdojo/guides/record-event-versioning-guide.md`: 変更、+10 / -9 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+29 / -29 行
- `docs/specdojo/schemas/v1/notice.schema.yaml`: 変更、+9 / -0 行
- `src/migrations/migrate-record-layout.ts`: 変更、+9 / -0 行
- `src/notice/notice.ts`: 変更、+75 / -2 行
- `templates/notices/run-records-relocation.yaml`: 削除、+0 / -27 行
- `tests/src/notice/notice.integration.test.ts`: 変更、+11 / -11 行
- `tests/src/notice/notice.test.ts`: 変更、+61 / -9 行
- `src/migrations/migrate-records.ts`: 追加、+377 / -0 行
- `templates/notices/records-migration-0-15.yaml`: 追加、+46 / -0 行
- `tests/src/migrations/migrate-records.integration.test.ts`: 追加、+241 / -0 行

## 3. 申し送り

- prj-0001 で `node dist/migrations/migrate-records.js --project prj-0001 --dry-run` を流すのは、統合の後にオーケストレーターが行う（完了条件）。この worktree の prj-0001 には 0.14 の形の記録（exec/events の直下の event、jobs/runs、exec/stops の直下、昔の名前の reports と routines の failures、watch-events.jsonl、古い trials）が残っており、お知らせ `records-migration-0-15` が当てはまる。「移すものが無い」とはならず、移す作業が要る見込み。
- executor が `git rm` で templates/notices/run-records-relocation.yaml の削除を index に stage した。取り消し（git restore --staged）は権限がなく実行できなかった。削除は意図したもの（お知らせ records-migration-0-15 にまとめた）なので、commit に含めてよいかを runner で確かめる。
- CHANGELOG（0.15.0）に書く事項を個票の対応結果に書いた: 入口 migrate-records.js の追加、notice の条件 `dir_has_direct_files`・`files_match` の追加、お知らせ records-migration-0-15 の追加と run-records-relocation の統合、migrate-record-layout が JBR- の状態を skipped にする変更、全員の CLI の版をそろえる移行の注意。
- `_ASSUMPTION_:` --dry-run は各段を今の作業ツリーで見積もる（前の段の結果は反映しない。その旨を段の notes に出す）。前の段の結果を前提にした正確な見積もりが要るなら、作業ツリーの写しで流す仕組みが別に必要。
- `_ASSUMPTION_:` お知らせの register の条件は `pjr-*Z-????????` と `pjr-*Z-????????-review` に絞った。`...-post-review` の run は run-dirs 段が移さず残すため、`pjr-*` だと移し終えた project にも当てはまり続ける。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
