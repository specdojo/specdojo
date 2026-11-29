---
specdojo:
  id: prj-0001:xer-pjr-xrr7-20261129t060033z-62c9f439
  type: exec-result
  task_id: PJR-XRR7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XRR7/pjr-xrr7-20261129T060033Z-62c9f439/plan.md
  started_at: "2026-11-29T06:00:38.239Z"
  completed_at: "2026-11-29T06:09:09.144Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `register update` の `--section` / `--section-file` を繰り返し指定にし、複数の章を 1 回の記帳と 1 回の commit で差し替えられるようにした。数の不一致と重複は記帳の前に止まり、1 組だけの指定は今までどおり動く。テスト・コマンドリファレンス・個票も更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/references/command-reference.md`: 変更、+9 / -2 行
- `src/register/command-types.ts`: 変更、+1 / -1 行
- `src/register/create-commands.ts`: 変更、+26 / -26 行
- `src/register/renumber.ts`: 変更、+9 / -15 行
- `src/register/section.ts`: 変更、+21 / -7 行
- `src/register/update.ts`: 変更、+15 / -18 行
- `tests/src/register/section.test.ts`: 変更、+134 / -0 行

## 3. 申し送り

- 判断: 同じ章を 2 回指定した場合はエラーにした（後勝ちで上書きすると event に同じ章が 2 件残り紛らわしいため）。`register add` には同じ制約を足していない（本項目の範囲外）。
- 判断: 数が合わないときのエラー文言を `--section and --section-file must be specified together in pairs (got N --section and M --section-file)` にそろえた。1 組だけのときの文言（`must be specified together`）を含めたまま数も示すため。`register add` の同じエラーも同じ文言になる。
- CHANGELOG に書く事項（個票の対応結果にも記載）: 区分 Added。文案「`register update` の `--section` と `--section-file` を繰り返し指定できるようにし、複数の章を 1 回の記帳と 1 回の commit で差し替えられるようにした。数が合わない場合や同じ章を重ねた場合は記帳の前に止まる（PJR-XRR7）。」
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` は親 runner の検証で確かめる（executor では `tsc -b`、対象テストの vitest、対象範囲の eslint をエラー 0 件で確認済み）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
