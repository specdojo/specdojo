---
specdojo:
  id: prj-0001:pjr-j1kd-cdfd-grade-rework
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-30T14:25:24Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-756E
---

# PJR-J1KD CDFD の rulebook 3 冊と全体概要の sample を、grade の指摘で手直しする

## 1. 概要

2026-11-29 の型の grade で needs-work だった cdfd-d2-rulebook（82）・cdfd-mermaid-rulebook（81）・cdfd-uc-rulebook（93）・cdfd-overview-sample（94）の major と明らかな誤りを直す

## 2. 入力

- indie の承認（2026-11-30、推奨どおり今夜直す）。CDFD の中身は indie が 2026-11-30 に確かめて OK とした
- major の件数: cdfd-d2-rulebook 1・cdfd-mermaid-rulebook 3・cdfd-uc-rulebook 2・cdfd-overview-sample 1

## 3. 完了条件

- 2026-11-29 の型の grade（codex）で needs-work だった CDFD の 4 件（`cdfd-d2-rulebook`・`cdfd-mermaid-rulebook`・`cdfd-uc-rulebook`・`cdfd-overview-sample`）を、grade の結果（`execution/grade/results/` の各文書の結果）の指摘で手直しする。直すのは major と明らかな誤りだけとし、ほかの minor は言い換え・統合を優先し、範囲の外の指摘は記録だけにする（運用メモの「grade の指摘への手直しの範囲と止め方」）。
- PJR-FBMR（template と recipe をそろえる）と食い違わないようにする。図の描き方の決まり（囲み・レーン・手順番号・共通の凡例）は変えない。PJR-JH69 のレーンの比較の結果を待つ点は変えずに残す。
- 直した指摘と、直さなかった指摘と理由を、文書ごとの表で個票の対応結果に書く。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流し、pass でなければ同じ項目の次の回として直す（2 回まで）。
- `npm run -s lint:md`・`npm run lint:d2`・`npm run lint:mermaid` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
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
