---
specdojo:
  id: prj-0001:xer-pjr-waxv-20261206t064502z-03865e57
  type: exec-result
  task_id: PJR-WAXV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-WAXV/20261206T064502Z-03865e57/plan.md
  started_at: "2026-12-06T06:45:17.069Z"
  completed_at: "2026-12-06T07:17:13.718Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 宣言したリポジトリ（`&lt;repo&gt;:&lt;path&gt;`）にあるカタログの成果物について、exec plan と result の `targets`・evidence・commit が同じリポジトリを指すようにし、grade はそのリポジトリの文書を評価して project 側の保存先に記録するようにした。探索した対象が 0 件のときは schedule・exec・grade が失敗する。統合テスト・単体テスト・コマンドリファレンス・設定リファレンス・構成のガイド・個票（CHANGELOG に書く事項を含む）を更新した。`npm test` は親 runner の検証で確かめる。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+10 / -10 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+6 / -2 行
- `docs/ja/specdojo/references/specdojo-config-reference.md`: 変更、+2 / -0 行
- `src/catalog/document-target.ts`: 変更、+20 / -3 行
- `src/exec/plans-core.ts`: 変更、+49 / -14 行
- `src/exec/plans-generation.ts`: 変更、+16 / -0 行
- `src/grade/target-discovery.ts`: 変更、+12 / -0 行
- `src/grade/targets.ts`: 変更、+26 / -8 行
- `src/review/grade.ts`: 変更、+13 / -2 行
- `src/schedule/build.ts`: 変更、+8 / -0 行
- `tests/src/grade/grade.test.ts`: 変更、+63 / -3 行
- `tests/src/schedule/build.test.ts`: 変更、+40 / -0 行
- `tests/src/exec/external-deliverable.integration.test.ts`: 追加、+259 / -0 行
- `tests/src/grade/external-deliverable.integration.test.ts`: 追加、+180 / -0 行

## 3. 申し送り

- `npm test`（個票の作業内容の 7）は、親 runner の `npm run test:unit`・`npm run test:integration` の結果で確かめる。手元では関係するディレクトリの単体テスト 3,443 件と統合テスト 34 件が通った。
- 挙動の変更: 型を eject していない project で、絞り込みなしの `grade list --target kata` は 0 件の成功ではなく終了コード 1 になる。prj-0001 は型があるので影響しない。
- 据え置き: 複数の成果物を対象にする plan の `document: [[&lt;doc-id&gt;]]` は、宣言したリポジトリの文書では索引に無いためパスに展開されない（同じ節の `path` に `&lt;repo&gt;:&lt;path&gt;` が出る）。grade の結果の `path` は相対パス（`../core/...`）のまま。`&lt;repo&gt;:&lt;path&gt;` へそろえるかは PEZN の R06 で扱う。
- CHANGELOG に書く事項は、個票の「CHANGELOG に書く事項」の節に区分ごと（Added・Changed・Fixed）の文案として書いた。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
