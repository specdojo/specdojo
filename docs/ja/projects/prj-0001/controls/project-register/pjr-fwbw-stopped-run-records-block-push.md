---
specdojo:
  id: prj-0001:pjr-fwbw-stopped-run-records-block-push
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  registered_at: "2026-12-05T10:19:07Z"
---

# PJR-FWBW 止まって統合されなかった run の記録が、records-only と pre-push の検査で止まる

## 1. 課題内容

plan・result・pipeline-state はあるが evidence.json がない、止まって統合されなかった run の記録が、exec validate --records-only と v0.13.0 の pre-push の検査で ERROR になり、その記録を含む develop を push できない

## 2. 入力

- 由来: prj-0002 の PJR-5KEP（2026-12-05）。prj-0002 の develop に v0.13.0 を取り込んだ（74d11451d8）後、guarded-push の pre-push の hook が「1 pushed commit(s) have run records that fail exec validate --records-only」で止まり、prj-0002 の develop を push できなくなった。
- 止まった記録: docs/ja/projects/prj-0002/execution/runs/register/PJR-AEDP/pjr-aedp-20261129T031017Z-6c618af1/ と PJR-TC7V/pjr-tc7v-20261128T142913Z-6629249c/。どちらも plan.md・result.md・pipeline-state.json があり evidence.json がない（[missing] required run record is missing or not a regular file）。AEDP の run は executor が package.json の編集を権限で拒まれて止まり、項目は orchestrator が直接直して close した。TC7V の 1 回目の run は止まり、2 回目の run で流し直して close した。どちらも v0.10.0 の CLI のときの run で、当時の検査は通っていた。
- コマンドリファレンスの除外条件（plan・result がそろい state・evidence のない evidence 導入前の run、同じ出どころ・項目の別 run に plan・result の対がある state・evidence のみの先行試行など）のどれにも当たらない。v0.13.0 の CLI には記録を直すコマンドがない。hook の案内は、git rm --cached で commit から外すか、記録をそろえる。
- indie の判断（2026-12-05）: prj-0002 では記録を外さず、本体の検査がこうした止まった run を受け入れるのを待つ（案 C）。それまで prj-0002 の develop は push できない。直し方（止まった run を除外条件に足す、WARN にする、記録を閉じるコマンドを用意する、など）は prj-0001 で決める。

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
