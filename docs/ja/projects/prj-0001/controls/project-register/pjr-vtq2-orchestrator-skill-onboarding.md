---
specdojo:
  id: prj-0001:pjr-vtq2-orchestrator-skill-onboarding
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T05:33:43Z"
  due_on: "2026-12-31"
  block_reason: "executor validation failed or not run: npm run lint:orchestrator-sync"
  derived_from:
    - PJR-R2J1
---

# PJR-VTQ2 onboarding の skill を作る

## 1. 概要

起票の状況から repos・ブランチの流れなどを利用者に順に聞き、specdojo.config.json を整える specdojo-onboarding を作る

## 2. 入力

- indie の承認（2026-11-29）: PJR-R2J1 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-R2J1 の対応結果の「onboarding �
- 聞く項目と順番」に沿って、`specdojo-onboarding` の skill を作る。本文の「導入直後の進め方」は呼び出しの一文に置き換える。
-
- プロダクトのリポジトリのブランチの流れ（git flow・GitHub flow など）を聞き、答えから `repos[].integration_branch` を決める（indie の追加、2026-11-29）。ブランチ運用ガイドの「GitHub flow と git flow �
- の `integration_branch` の選び方」を参�
- する。
-
- 設定を書く前に差分を示して承認を得る手順と、`config show`・`exec validate` �
- 確かめる手順を書く。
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
