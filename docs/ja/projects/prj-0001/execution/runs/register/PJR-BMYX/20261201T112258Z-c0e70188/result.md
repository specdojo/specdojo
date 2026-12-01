---
specdojo:
  id: prj-0001:xer-pjr-bmyx-20261201t112258z-c0e70188
  type: exec-result
  task_id: PJR-BMYX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BMYX/20261201T112258Z-c0e70188/plan.md
  started_at: "2026-12-01T11:23:05.246Z"
  completed_at: "2026-12-01T11:43:23.829Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 新規タスク ID の最大28文字への短縮、記録・イベントの160文字超過検査、互換処理、テスト、Windows 向けガイドを実装しました。個票も更新済みです。build と sandbox 内の検査は成功し、指定の親検証は runner に委ねています。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更、+5 / -1 行
- `docs/ja/specdojo/guides/quick-start-guide.md`: 変更、+6 / -0 行
- `docs/ja/specdojo/guides/schedule-design-guide.md`: 変更、+6 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+2 / -0 行
- `docs/ja/specdojo/rulebooks/sch-rulebook.md`: 変更、+1 / -1 行
- `src/dashboard/dashboard.ts`: 変更、+13 / -7 行
- `src/exec/review-kata.ts`: 変更、+2 / -1 行
- `src/exec/run/in-place.ts`: 変更、+5 / -2 行
- `src/exec/run/schedule-mode.ts`: 変更、+8 / -1 行
- `src/exec/shorten-run-dirs.ts`: 変更、+5 / -3 行
- `src/exec/strategy.ts`: 変更、+19 / -15 行
- `src/exec/validate-records.ts`: 変更、+9 / -1 行
- `src/schedule/build.ts`: 変更、+11 / -3 行
- `src/schedule/phase-sets.ts`: 変更、+4 / -0 行
- `src/schedule/schedule.ts`: 変更、+22 / -1 行
- `tests/src/exec/validate-records-commit.integration.test.ts`: 変更、+22 / -0 行
- `tests/src/exec/validate-records.test.ts`: 変更、+56 / -0 行
- `tests/src/schedule/command.test.ts`: 変更、+35 / -0 行
- `src/exec/record-path-budget.ts`: 追加、+88 / -0 行
- `src/shared/schedule-task-id.ts`: 追加、+30 / -0 行
- `tests/src/schedule/task-id.test.ts`: 追加、+195 / -0 行

## 3. 申し送り

- 短縮は SHA-256 による決定的な ID とし、既存 track・イベント・記録の ID は維持した。既存 track の再生成では長い ID が変わり、旧 ID の完了・中断状態は引き継がないため、再生成前に利用者が扱いを決める。単一 track の再生成時には別 track の旧 ID への milestone 参照を維持する。
- 160文字の根拠は Windows の259文字から配置用99文字を確保する計算。想定例の clone 根は59文字、worktree 根は98文字で合計258文字。21,149ファイル中の超過331件（記録248、イベント83）は2026-12-01 00:00:00 UTC より前の記録として除外し、対象内の超過は0件。除外は物理パスを縮めないため、過去の最長195文字を含む配置は根を64文字以内にするか、長いパスに対応する環境が必要。
- 変更箇所: 新設 src/shared/schedule-task-id.ts、src/exec/record-path-budget.ts。schedule の build・milestone 集約、exec の strategy・検査・dry-run・再開・持ち込み plan、dashboard の解決を対応。tests/src/schedule/task-id.test.ts、command.test.ts、tests/src/exec/validate-records.test.ts、validate-records-commit.integration.test.ts にテストを追加。関連ガイド・rulebook・command reference と個票を更新した。
- 親 runner は指定済みの型・lint・単体・統合テストなどを実行する。作業ツリーの配置検査は今回の run の evidence.json 未生成だけを報告したため、runner の記録生成後に確認する。commit tree の検査は sandbox の spawnSync git EPERM によりホスト側の確認が必要。result は編集していない。
- CHANGELOG 文案: Changed「長い schedule の新規タスク ID を最大28文字に短縮し、既存 ID の読み取りを維持した。」Added「exec の記録・イベントの相対パス160文字の検査と過去の記録の除外件数表示、Windows の浅い配置・長いパスの設定の案内を追加した。」保護された設定と CHANGELOG.md は変更していない。
- 適用外の検証: `npm run validate:schema:file`（executor は YAML／YML ファイルを変更していない。）
- 人の確認が必要: `npm start -- exec validate --project prj-0001 --records-only --commit HEAD`（sandbox が Git の子プロセス起動を EPERM で拒否するため、ホスト側で確認が必要。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
