---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-wah2-20261201t171827z-1a3bc11c
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-WAH2
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-WAH2/20261201T171827Z-1a3bc11c/plan.md
  started_at: "2026-12-01T17:18:38.129Z"
  completed_at: "2026-12-01T17:25:41.983Z"
  agent: opus-executor
  execution: agent
  approach: retrofit
  targets:
    - cdfd-deprecation
---

# Edit Result

## 1. 実施内容

- 対象成果物 `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md` を新設し、全体概要の文書の廃棄グループ（`P-13`）を詳細化した。
- 実装調査として `src/deliverable/deliverable.ts` および `src/deliverable/trash.ts` を参照し、非推奨化の判断（`P-13-01`）と保管庫への移動（`P-13-02`）の 2 プロセスに分解して定義した。
- データストアの読み書き、D2 図、入出力表、STSD の対応関係、主要例外（`E-13-01` 〜 `E-13-07`）、および委譲境界を記載した。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md`: 文書の廃棄グループ（`P-13`）の詳細仕様を定義する概念データフロー図を新設した。

## 3. 申し送り

- 乖離（`PO`・`ARC` が判断）: `deliverable trash` は `specdojo.status` が `deprecated` でなくても警告だけで移動する。一方、全体概要は人間の非推奨化判断を前提にしている。止める仕様に変えるかを決め、変える場合は実装を直す別タスクにする。成果物には未決事項として記録した。
- 未決（`PO`・`PM`）: 後継文書を伴わない廃止は全体概要の起点に含まれるが、`stsd-deliverable` の遷移には定めがない。成果物の未決事項に記録した。
- 未確認範囲: `applyTrash` で `git mv` が成功した後にカタログの書き込みが失敗した場合の扱い（ロールバック処理は見当たらない）。
- 未確認範囲: 移動後のサイドバー設定（`PRODUCT_FILE_MENU` など）の追従は、調べた実装の範囲外。
- 未確認範囲: 非推奨化の記録（`status` を `deprecated` にする、新文書の `supersedes`、移行先への案内）を担う実装は調べた範囲にない。`id-and-file-naming-standard` の 9.2・9.3 を、意図された仕様として反映した。
- 未確認範囲: applyTrash で git mv が成功した後にカタログの書き込みが失敗した場合の扱い（ロールバック処理は見当たらない）。
- 未確認範囲: 非推奨化の記録（`status` を `deprecated` にする、新文書の `supersedes`、移行先への案内）を担う実装は調べた範囲にない。id-and-file-naming-standard の 9.2・9.3 を、意図された仕様として反映した。

## 4. 進め方と実践の型の適用

retrofit
