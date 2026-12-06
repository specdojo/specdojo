---
specdojo:
  id: prj-0001:xer-pjr-fdsh-20261206t095750z-43acc991
  type: exec-result
  task_id: PJR-FDSH
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FDSH/20261206T095750Z-43acc991/plan.md
  started_at: "2026-12-06T09:58:39.551Z"
  completed_at: "2026-12-06T10:11:22.735Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- exec のイベントの schema（exec-event.schema.yaml）と v1 の読み替え（cancel 10 件・4 桁の乱数 700 件など）を定め、exec validate --records-only（作業ツリー・--commit）が schema とファイル名の規則で検査するようにした。prj-0001 の 4,001 件の全件通過と読み替えの対象の列挙をテストで固定し、版を上げるときの移行の道と移す前後の照合を新しいガイドに書いた。コマンドリファレンス・exec 運用ガイド・全体概要ガイドを直し、個票の対応結果に CHANGELOG の事項を書いた。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更、+18 / -17 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+3 / -1 行
- `src/exec/commands.ts`: 変更、+18 / -4 行
- `src/exec/events.ts`: 変更、+2 / -1 行
- `src/exec/validate-records-commit.ts`: 変更、+33 / -0 行
- `src/exec/validate-records.ts`: 変更、+8 / -1 行
- `src/shared/package-paths.ts`: 変更、+6 / -0 行
- `tests/src/exec/validate-records-commit.integration.test.ts`: 変更、+35 / -1 行
- `tests/src/exec/validate-records.test.ts`: 変更、+58 / -0 行
- `docs/ja/specdojo/guides/record-event-versioning-guide.md`: 追加、+113 / -0 行
- `docs/specdojo/schemas/v1/exec-event.schema.yaml`: 追加、+236 / -0 行
- `src/exec/event-records.ts`: 追加、+143 / -0 行
- `tests/src/exec/event-records.test.ts`: 追加、+178 / -0 行

## 3. 申し送り

- test-unit・test-integration・typecheck は親の検証で確かめる。executor は tests/src/exec/event-records.test.ts・validate-records.test.ts・validate-records-commit.integration.test.ts・trailing-records.integration.test.ts・events.test.ts だけを vitest で直接流し、すべて通った。
- CHANGELOG に書く事項（個票の対応結果にも記載）。追加: `exec validate --records-only`（`--commit` を含む）が exec のイベントを `exec-event.schema.yaml` とファイル名の規則で検査し、違反を `[invalid-event]`・`[event-filename]` で報告する。形・昔の形の読み替え・版を上げるときの移行の道・移す前後の照合を「記録のイベントの版と移行ガイド」に書いた（PJR-FDSH）。移行の注意: 手で書いた・手で直したイベントでファイル名が `ts`・`by`・`task_id`・`type` と合わないものは、`--records-only` と pre-push の検査で止まるようになる。
- CI の Check execution record layout と同じコマンド（node --import tsx src/specdojo.ts exec validate --all-projects --records-only）を作業ツリーで流し、イベントの違反は 0 件だった。出た違反は実行中の本 run の evidence.json が無いことだけで、runner が evidence を書いた後の commit で解消する見込み。push 後の CI で通ることを確かめてほしい。
- prj-0001 の実記録を読むテスト（prj-0001 exec events）は、PJR-S3PZ で記録を移すと置き場が無くなり skip される。移した先のリポジトリで同じ確かめを続けるかは PJR-S3PZ で決める。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
