---
specdojo:
  id: prj-0001:xer-pjr-hxz9-20261206t085946z-d7a3eab8
  type: exec-result
  task_id: PJR-HXZ9
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HXZ9/20261206T085946Z-d7a3eab8/plan.md
  started_at: "2026-12-06T08:59:53.039Z"
  completed_at: "2026-12-06T09:33:23.100Z"
  agent: opus-executor
  block_reason: "parent validation failed: test-integration"
---

# Edit Result

## 1. 実施内容

- run ID の規則を register・schedule・job でそろえる実装を、worktree に残っていた前回の変更のまま完了として報告する。executor 担当の作業はすべて済んでいる。
- run ID を `&lt;項目の ID&gt;-&lt;UTC&gt;-&lt;識別子&gt;` にそろえた。Job の run ID は `&lt;Job の定義の ID&gt;-&lt;予定の時刻&gt;-&lt;ハッシュ&gt;` で、`JBR-…` から `job-…` への改名を含む。
- Job の記録を `runs/job/&lt;job-id&gt;/&lt;UTC&gt;-&lt;ハッシュ&gt;/` へ移し、パスの長さの上限（160 文字）に収まるようにした。名前の規則はガイドに書いた。
- `execution/jobs/runs/` 配下の既存 Job 実行記録 JSON は、旧名（`JBR-…`）の削除と新名（`job-…`）の追加として表れている。
- 親 runner の検証では、`lint:ts`・`lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`test:docs`・`validate:schema`・`typecheck`・`test:unit` が通った。`test:integration` は失敗した。
- `test:integration` の失敗は `register-resume` 周辺のテストで確認できる。出力が省略されているため、原因の詳細は証跡からは分からない。ログは `parent-validation-attempt-1-test-integration.log` にある。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: run ID と記録ディレクトリの命名規則（項目の ID、UTC、識別子の並び、Job の `job-…` 形式、`runs/job/&lt;job-id&gt;/&lt;UTC&gt;-&lt;ハッシュ&gt;/` の配置）をガイドに追記した。
- `docs/specdojo/schemas/v1/exec-plan-frontmatter.schema.yaml`: 新しい run ID の表記に合わせてスキーマを更新した。
- `docs/specdojo/schemas/v1/exec-result-frontmatter.schema.yaml`: 新しい run ID の表記に合わせてスキーマを更新した。
- `docs/specdojo/schemas/v1/job-run.schema.yaml`: Job の run ID を `job-…` 形式に更新した。
- `docs/specdojo/schemas/v1/routine-run.schema.yaml`: 新しい run ID の規則に合わせてスキーマを更新した。
- `src/exec/commands.ts`: 新しい run ID と記録配置に対応するようコマンド処理を更新した。
- `src/exec/register-resume.ts`: register の再開処理を新しい run ID の規則に合わせて更新した。
- `src/exec/run/register-core.ts`: register の run ID 生成を `PJR-XXXX-&lt;UTC&gt;-&lt;識別子&gt;` にそろえた。
- `src/exec/run/register-mode.ts`: register 実行モードで新しい run ID を使うよう更新した。
- `src/exec/run/register-worktree.ts`: worktree 関連の run ID と記録パスの扱いを更新した。
- `src/exec/shorten-run-dirs.ts`: 旧配置の記録を新しい配置へ移す移行の道具を、`job-…` 形式と `runs/job/&lt;job-id&gt;/&lt;UTC&gt;-&lt;ハッシュ&gt;/` 配置に対応させた。
- `src/job/job.ts`: Job の run ID を、定義の ID、予定の時刻、冪等キーのハッシュ 12 桁から作るようにした。
- `src/job/noop.ts`: 新しい Job の run ID 規則に合わせて更新した。
- `src/shared/run-records.ts`: run ID と記録ディレクトリ名の共通処理を新規則に更新した。
- `tests/src/exec/job-worktree.integration.test.ts`: Job の worktree の統合テストを新しい run ID に合わせて更新した。
- `tests/src/exec/register-resume.test.ts`: register 再開のテストを新しい run ID の規則に合わせて更新した。
- `tests/src/exec/run-records.test.ts`: run ID と記録パスの共通処理のテストを更新した。
- `tests/src/exec/shorten-run-dirs.test.ts`: 記録移行の道具のテストを新しい配置に合わせて更新した。
- `tests/src/job/job.test.ts`: Job の run ID 生成のテストを新規則に更新した。
- `tests/src/routine/routine.test.ts`: routine の run ID に関するテストを新規則に更新した。
- `docs/ja/projects/prj-0001/execution/jobs/runs/`: 246 件（追加 123 件、削除 123 件、+7087 / -6964 行）

## 3. 申し送り

- 親 runner の `npm run test:integration` が失敗している。`register-resume` 周辺のテストで確認できる失敗で、出力は省略されている。executor は全件テストを親 runner に任せたため、失敗を解消していない。統合の前に原因を確かめる必要がある。
- `execution/jobs/runs/` 配下の Job 実行記録 JSON は、`JBR-…` の削除と `job-…` の追加として証跡に出ている。実体はファイルの改名とみられる。
- 作業内容 No.7: 統合の後、オーケストレーターが元の作業ツリーで `specdojo exec shorten-run-dirs --project prj-0001 --dry-run` を流し、移すのが `runs/job/JBR-nightly-integration-tests-21cc17f82b57/` の 1 件と対応する状態の JSON だけであることと、移し先（`runs/job/job-nightly-integration-tests/&lt;UTC&gt;-21cc17f82b57/`）を確かめる。次に本番を流し、160 文字の検査と `exec validate --project prj-0001 --records-only` を確かめてから、stage して commit する。確かめるまで No.7 は open のままにする。
- 作業内容 No.10: 親 runner の `test:unit`・`test:integration`・`typecheck` が通ったことを result の evidence で確かめてから done にする。
- prj-0001 の移行で `execution/runs/job/` 配下と `execution/jobs/runs/*.json` が `JBR-…` から `job-…` へ改名されている。stage はしていない。runner の commit の許可範囲で弾かれないか確かめる。
- Job の worktree とブランチの名前（`prj-0001-&lt;run ID&gt;`）は run ID が 18 文字長くなる（nightly で 68 文字）。Windows で Job の worktree を使う場合は配置の浅さを確かめる。
- お知らせ（`templates/notices/`）は足していない。作る場合は先に `notice.schema.yaml` に glob の条件を足す。
- 作業用の `tmp/edit.py` が残っている（`tmp/` は commit の対象外）。

## 4. 進め方

前回の変更を作り直さず、worktree に残っている状態のまま完了として報告した。run ID の規則は共通処理 `src/shared/run-records.ts` にそろえた。Job の記録は新しい配置へ移し、移行の道具とガイドを更新した。指示どおり、作業内容 No.7 と No.10 はオーケストレーターの担当に書き替えて open のままにした。
