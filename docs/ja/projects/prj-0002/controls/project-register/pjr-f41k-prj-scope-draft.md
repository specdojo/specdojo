---
specdojo:
  id: prj-0002:pjr-f41k-prj-scope-draft
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: PM
  registered_at: "2026-11-28T22:37:31Z"
  completed_at: "2026-11-28T22:46:59Z"
  conclusion: prj-scope を型に沿って下書きした。In は specdojo-lp の制作・公開・保守と prj-0002 の記録、Out は specdojo 本体（prj-0001）と specdojo-assets（別の project）。期間は _UNDECIDED_ で残し、based_on は外した
  approach: draft
  targets:
    - prj-0002:prj-scope
  target_path: docs/ja/projects/prj-0002/020-project-definition/prj-scope.md
  target_rulebook: specdojo:prj-scope-rulebook
---

# PJR-F41K prj-0002 のプロジェクトスコープを下書きする

## 1. 概要

prj-0002 が specdojo-lp だけを扱い、specdojo 本体の修正は prj-0001、specdojo-assets は別の project が扱うことを、prj-scope の型に沿ってプロジェクトスコープに下書きする

## 2. 入力

- indie の決定（2026-11-29）: prj-0002 は specdojo-lp（../specdojo-lp）を作り、公開し、保つための project である。specdojo 本体の修正は prj-0001 の責務とする。specdojo-assets は別に作る project で扱い、prj-0002 の範囲から外す。
- 目的は、今後 prj-0002 と prj-0001 の範囲で誤解が出ないようにすること（indie の依頼、2026-11-29）。分担の詳細は prj-0002 の運用メモ（pm-orchestrator-playbook）の「prj-0001 との分担」の章にある。
- 2026-11-29 に、本体の修正にあたる prj-0002 の PJR-P8G7（README と package.json の紹介文）と PJR-KGH2（概要ガイド）を reject し、prj-0001 の PJR-3FPD・PJR-N31G へ移した。具体例として使ってよい。
- 雛形は deliverable scaffold で作成済み（commit 15c680fa37）。

## 3. 完了条件

- prj-scope-rulebook の章構成と必須の表に沿って、プロジェクトスコープの `_TODO_` を埋める。recipe・sample・template を参照する。
- 対象範囲（In）に specdojo-lp の制作・公開・保守が、スコープ外（Out）に specdojo 本体の修正（prj-0001 が扱う）と specdojo-assets の変更（別に作る project が扱う）が、それぞれ理由とともに書かれている。
- 境界の判断の仕方が、運用メモの「prj-0001 との分担」の章と矛盾しない。分担の表を丸ごと再掲せず、運用メモを参照する。
- 書く事実は、本個票の入力と prj-0002 の登録簿の記録で確かめられるものに限る。確かめられない事実（目的の数値、期間、関係者の合意など）は推測で埋めず、`_UNDECIDED_` で残す。
- frontmatter の `based_on` が指すプロジェクト概要（`prj-0002:prj-overview`）は prj-0002 にまだない。参照を残すか外すかを executor が決め、決めた内容と理由を本個票の対応結果と報告の `handoff` に書く。
- 対象の成果物と本個票のほかのファイルは変えない。
- `npm run lint:md:changed` と `npm run lint:fm:changed` が通る。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                       |
| --- | ---------------------------------------------------- | ---- | ---- | ---------------------------------------------------------- |
| 1   | 型と運用メモの分担を読み、In・Out と境界の判断を書く | PM   | done | 対象業務・対象システム・スコープ外・境界の判断基準に書いた |
| 2   | 確かめられない事実を `_UNDECIDED_` で残す            | PM   | done | 対象期間の 2 点を残した                                    |
| 3   | `based_on` の扱いを決め、検査を流す                  | PM   | done | `based_on` を外し、理由を対応結果に書いた。検査は通った    |

## 5. 対応結果

- 実施内容: [[prj-0002:prj-scope]] の `_TODO_` を型に沿って埋めた。In は specdojo-lp の制作・公開・保守と prj-0002 の記録の管理、Out は specdojo 本体の修正（prj-0001）と specdojo-assets の変更（別に作る project）とし、理由を付けた。境界の判断基準は運用メモの「prj-0001 との分担」を参照し、表は再掲していない。
- 未確定の事実: prj-0002 の終わりの日付・イベントと、初期対象と継続改善の区切りは `_UNDECIDED_` で残した。
- `based_on` の扱い: `prj-0002:prj-overview` はまだないため、frontmatter から外した。存在しない文書を根拠に指すと参照が解決せず、根拠を追えないため。プロジェクト概要を作ったときに `based_on` へ戻す。
- 残課題: 登録簿に specdojo-assets を変える項目（PJR-PEVV、PJR-V8YJ の assets の部分）が open のまま残っている。新しいスコープでは prj-0002 の範囲外のため、扱いを PO が決める。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
