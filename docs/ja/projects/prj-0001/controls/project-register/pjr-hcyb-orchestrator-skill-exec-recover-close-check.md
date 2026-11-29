---
specdojo:
  id: prj-0001:pjr-hcyb-orchestrator-skill-exec-recover-close-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T05:35:04Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-R2J1
---

# PJR-HCYB run が止まったときと close の前の skill を作る

## 1. 概要

specdojo-exec-recover と specdojo-close-check を作り、本文の止まったときの対処と close の前の確かめ方を置き換える

## 2. 入力

- indie の承認（2026-11-29）: PJR-R2J1 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-R2J1 の対応結果の「実装の todo の分け方」の 3 に沿って、`specdojo-exec-recover` と `specdojo-close-check` の skill を作り、本文の「止まったときの対処」と「close の前の確かめ方」を呼び出しの一文に置き換える。守らないと事故になる要点（例: 親の検証が通っただけ�
- close しない）は 1 行�
- 本文に残す。
- オーケストレーターの本文・skill・`.claude/`・`.agents/` は保護された設定のため、executor は変えない。executor が流す場合は、変更の全文の案を個票の対応結果と報告の `handoff` に書く。反映は indie の承認のもと、オーケストレーターが feature ブランチで行う（skill `specdojo-exec-in-session` の手順）。
- 本文の正本と 4 つの環境のラッパーは、`npm run orchestrator:sync` で写し、`npm run lint:orchestrator-sync` を通す。
- `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
