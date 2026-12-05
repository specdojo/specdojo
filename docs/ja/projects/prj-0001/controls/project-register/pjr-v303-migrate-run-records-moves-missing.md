---
specdojo:
  id: prj-0001:pjr-v303-migrate-run-records-moves-missing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-12-05T13:44:22Z"
---

# PJR-V303 移行のスクリプトが、dry-run で移せないと示した記録を実際には移す

## 1. 課題内容

dist/migrations/migrate-run-records.js は dry-run で missing（plan がない）と示した result を実際の実行では今の置き場へ移し、移した先で exec validate --records-only が plan と evidence の欠落の ERROR になる

## 2. 入力

- 由来: prj-0002 の PJR-VJK8（prj-0001 の PJR-WG00 のスクリプトで、prj-0002 の古い置き場の記録を移す、2026-12-05）。
- dry-run の結果は moves 166・updates 93・missing 1・skipped 0 で、missing は stem pjr-g4qn-20261011T082829Z-0c63（missing: plan）だった。実際に流した結果も同じ件数を出したが、その result（execution/exec/results/pjr-g4qn-20261011T082829Z-0c63-result.md）も execution/runs/register/PJR-G4QN/20261011T082829Z-0c63/result.md へ移していた。
- 移した後、exec validate --project prj-0002 --records-only が、その run の evidence.json と plan.md の欠落（[missing] required run record is missing or not a regular file）で失敗した。prj-0002 では、その 1 件だけを古い置き場へ戻して検査を通し、165 ファイルの移行を commit した（7ebb4fdd00）。
- ほかの project で流しても同じことが起きる見込み。直し方（missing の記録を移さない、移した件数と dry-run の件数の違いを示す、など）は prj-0001 で決める。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
