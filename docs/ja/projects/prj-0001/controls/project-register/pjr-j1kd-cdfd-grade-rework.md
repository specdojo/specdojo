---
specdojo:
  id: prj-0001:pjr-j1kd-cdfd-grade-rework
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-30T14:25:24Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-30T15:09:11Z"
  conclusion: CDFD の rulebook 3 冊と全体概要の sample を、grade の指摘の major と明らかな誤りで直した。cdfd-d2-rulebook 82→91、cdfd-uc-rulebook 93→95、cdfd-overview-sample 94→99 で pass になった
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

| No  | 作業                                                       | 担当 | 状態 | メモ                                                |
| --- | ---------------------------------------------------------- | ---- | ---- | --------------------------------------------------- |
| 1   | 4 件の grade 結果の major と明らかな誤りを直す             | BA   | done | 下表のとおり                                        |
| 2   | 直した指摘と直さなかった指摘を対応結果に書く               | BA   | done | 文書ごとの表                                        |
| 3   | 統合後に型の grade を流し、pass でなければ次の回として直す | BA   | open | grade は agent を起動するため executor では流さない |

## 5. 対応結果

### 5.1. cdfd-d2-rulebook

| 指摘                                           | 重要度 | 扱い     | 内容・理由                                                                                        |
| ---------------------------------------------- | ------ | -------- | ------------------------------------------------------------------------------------------------- |
| F014（F001・F005 を含む）                      | major  | 直した   | 並び順を「包含元または共通凡例が定めた場合に従う」条件付きへ改め、Orchestrator 等の固有名を除いた |
| F002・F006・F015                               | minor  | 直した   | エッジの例に `material_flow` class の定義と適用例を追加                                           |
| F009                                           | minor  | 直した   | 検証手順（対象・失敗時・描画確認）を共通の運用へ追記                                              |
| F003・F004・F007・F008・F010・F011・F012・F013 | minor  | 直さない | 範囲外（major と明らかな誤りだけ）。F013 の表と本文の条件は PJR-FBMR と合わせて扱う               |

### 5.2. cdfd-mermaid-rulebook

| 指摘                   | 重要度 | 扱い     | 内容・理由                                                                                                                                                      |
| ---------------------- | ------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F008                   | major  | 直した   | `npm run lint:mermaid` の対象・期待する終了コード・失敗時の対応・描画確認を明記                                                                                 |
| F003・F012             | major  | 直さない | `draft` の共通部品と `ready` の包含元の状態の食い違い。`ready` への昇格は人間のみが行うため executor は変えない。昇格か包含元の見直しは indie の判断（handoff） |
| そのほかの minor 12 件 | minor  | 直さない | 範囲外。F010・F011 の形状の重複は PJR-JH69 のレーンの比較の結果を待つ                                                                                           |

### 5.3. cdfd-uc-rulebook

| 指摘 | 重要度 | 扱い                 | 内容・理由                                                                                                            |
| ---- | ------ | -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| F001 | major  | 直した               | 禁止事項の名称・PDCA・Orchestrator の項を、規定のある章への参照にまとめた                                             |
| F002 | major  | 直さない（解消済み） | `cdfd-uc-template` は現在 `shape: sequence_diagram` と `->` で書かれており、指摘の状態ではない（PJR-FBMR の反映済み） |
| F003 | minor  | 直さない             | 範囲外（sample の文数。次回の grade で確かめる）                                                                      |

### 5.4. cdfd-overview-sample

| 指摘 | 重要度 | 扱い     | 内容・理由                                                                         |
| ---- | ------ | -------- | ---------------------------------------------------------------------------------- |
| F002 | major  | 直した   | 顧客台帳から「連絡先」を削除し、prj-overview-sample の「連絡先は管理しない」と整合 |
| F003 | minor  | 直した   | 図直後に凡例への参照と線種（通常線は情報、太線は物）を追記                         |
| F004 | minor  | 直した   | 導入文を一文にまとめた                                                             |
| F001 | minor  | 直さない | 範囲外（言い換えの優先度が低い）                                                   |

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 文案: CDFD の D2・UC の rulebook と全体概要の sample を grade の指摘で手直しした（並び順の条件付き化、`material_flow` 例、禁止事項の整理、顧客台帳の連絡先削除）。

### 5.6. 残課題

- 型の grade は統合後にオーケストレーターが流す。
- `cdfd-mermaid-rulebook` の `draft` と包含元の `ready` の食い違いは、昇格の判断が必要。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index]]
