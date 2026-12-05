---
specdojo:
  id: prj-0001:xer-pjr-wg00-20261205t115844z-e7456a8d
  type: exec-result
  task_id: PJR-WG00
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WG00/20261205T115844Z-e7456a8d/plan.md
  started_at: "2026-12-05T11:58:59.237Z"
  completed_at: "2026-12-05T12:07:50.620Z"
  agent: sol-executor
  block_reason: "parent validation failed: test-integration"
---

# Edit Result

## 1. 実施内容

- 古い置き場（execution/exec 配下の plans・results・evidence）の実行記録を、今の置き場（execution/runs/）へ git mv する移行スクリプトを `src/migrations/migrate-run-records.ts` として整備した。build で `dist/migrations/migrate-run-records.js` に出力され、`npm pack --dry-run` で配布対象に含まれることを確認した。CLI のコマンドには足していない。
- executor 側では build、`--help`、prj-0001 に対する `--dry-run`（移動・更新・欠落・判定不能が 0 件）、整形、markdownlint、履歴リンク検査、`git diff --check` が成功した。
- 親 runner の検証は、`npm run test:integration` が失敗した。関連テスト 1 件（`tests/src/migrations/migrate-run-records.integration.test.ts`）の 21 件中 1 件が、260 行目付近の `validateRunRecordLayout` の期待値で失敗している。lint:ts、typecheck、test:unit、test:docs、validate:schema などは成功している。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 移行スクリプトの使い方と、npm の tarball から導入して流す確認手順を、実行記録の移行ガイドとして更新した。
- `src/migrations/migrate-run-records.ts`: 古い置き場から `execution/runs/` への git mv 移行スクリプトを修正した。追跡パスが多い場合の ENOBUFS 対策、plan 欠落時の移動、削除済みで追跡されている移行先との衝突の扱いを加えた。
- `tests/src/migrations/migrate-run-records.integration.test.ts`: 統合テストを追加・更新した。対象外 project と対象 project の旧配置で追跡パスが 1 MiB を超える場合、plan 欠落時の移動、削除済みで追跡されている移行先との衝突を検証する。

## 3. 申し送り

- `npm run test:integration` の失敗（`tests/src/migrations/migrate-run-records.integration.test.ts` の 1 件、`validateRunRecordLayout` の期待値）は未解消のため、原因を調べて直すまで完了にしない。親検証のログは `parent-validation-attempt-1-test-integration.log` にある。
- 親 runner で指定済みの型・lint・単体・統合テストを実行する。追加した統合テストは、対象外 project／対象 project の旧配置で追跡パスが 1 MiB を超える場合、plan 欠落時の移動、削除済みの追跡された移行先への衝突を扱う。executor では親検証を重ねて実行していない。
- オーケストレーターはガイドの npm tarball 導入確認を実施し、更新後の配布物で prj-0002 の 166 件の dry-run を再確認する。
- `missing` は本実行を止めず、存在する記録を移す。PJR-G4QN の欠落した plan は自動生成しない。復元、不完全なまま移行、本実行の見送りから扱いを決める。不完全なまま移す場合は配置検査の終了コード 1 と対応方針を記録する。個票にも記載済み。
- 適用外の検証: `npm run validate:schema:file`（変更した YAML／YML ファイルがないため。）

## 4. 進め方

個票と plan を基準に、移行スクリプト（`src/migrations/`）、統合テスト、移行ガイドを更新した。executor が build とスクリプトの dry-run、配布物の確認を行い、親 runner が型・lint・単体・統合テストを実行した。統合テストに 1 件の失敗が残っている。
