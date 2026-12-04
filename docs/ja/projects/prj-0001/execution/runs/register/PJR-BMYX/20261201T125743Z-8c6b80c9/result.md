---
specdojo:
  id: prj-0001:xer-pjr-bmyx-20261201t125743z-8c6b80c9
  type: exec-result
  task_id: PJR-BMYX
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BMYX/20261201T125743Z-8c6b80c9/plan.md
  started_at: "2026-12-01T12:57:50.247Z"
  completed_at: "2026-12-01T13:25:22.740Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- import の依存方向と phase metadata 解決の誤りを修正し、既存テストは維持しました。ビルド・整形・文書検査・schema・記録配置検査は成功しました。lint・単体テストは指定どおり親 runner が再検証します。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/quick-start-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/schedule-design-guide.md`: 変更、+5 / -3 行
- `docs/specdojo/schemas/v1/sch-track.schema.yaml`: 変更、+6 / -0 行
- `src/exec/commands.ts`: 変更、+2 / -1 行
- `src/exec/schedule/ready.ts`: 変更、+8 / -4 行
- `src/exec/schedule/schedule.ts`: 変更、+19 / -6 行
- `src/exec/strategy.ts`: 変更、+21 / -2 行
- `src/register/item.ts`: 変更、+1 / -3 行
- `src/schedule/build.ts`: 変更、+81 / -14 行
- `src/schedule/schedule.ts`: 変更、+20 / -10 行
- `src/shared/schedule-index.ts`: 変更、+3 / -0 行
- `src/shared/schedule-task-id.ts`: 変更、+73 / -15 行
- `tests/src/exec/schedule/ready.test.ts`: 変更、+12 / -1 行
- `tests/src/schedule/command.test.ts`: 変更、+3 / -4 行
- `tests/src/schedule/task-id.test.ts`: 変更、+188 / -22 行
- `src/shared/id-alphabet.ts`: 追加、+3 / -0 行

## 3. 申し送り

- 乱数の文字集合を shared に置き、登録簿の `PJR_ID_ALPHABET` と共用しました。既存 export は維持し、shared から register への依存を解消しています。
- phase metadata の解決からスケジュール全体の検証を外し、横断 pass の保存済み ID は対応する track YAML から読み取ります。失敗した既存テスト2件は変更していません。
- 短縮形式は `T-&lt;TRACK&gt;-&lt;4桁乱数&gt;`。保存済み ID を同じ成果物・段・反復へ引き継ぎ、`retired_task_ids` の ID は再利用しません。track 名が21文字を超える場合は生成を止めます。既存の `kata-review-calibration` は再生成前に運用担当による改名が必要です。
- 既存 track・旧記録は改名していません。長い旧 ID・旧ハッシュ ID は明示的な再生成時に移行し、旧 ID の完了・中断状態は引き継ぎません。prj-0001 の track と記録・イベント名にハッシュ形式の残存は0件でした。
- 相対パス160文字の目安と過去記録の除外を維持しています。再測定は21,183ファイル、検査対象内の超過0件、過去記録の超過331件でした。Windows の旧記録を含む worktree の注意は導入ガイドに記載済みです。
- 前回 sandbox で実行できなかった commit tree の記録配置検査と実データの `exec status` は、親 runner／ホスト側で確認してください。今回の作業ツリーの記録配置検査は成功しました。詳細と CHANGELOG 文案は個票の対応結果に記載済みです。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
