---
specdojo:
  id: prj-0001:pjr-fbmr-cdfd-template-recipe-align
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
  registered_at: "2026-11-30T12:36:10Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-30T14:58:52Z"
  conclusion: CDFD の template 3 つと recipe 3 つを、確定した rulebook の描き方（囲み・レーン・手順番号・シーケンス図の記法・共通の凡例）にそろえた
  derived_from:
    - PJR-HTYM
---

# PJR-FBMR CDFD の template と recipe を、確定した rulebook の描き方にそろえる

## 1. 概要

PJR-756E の残課題。CDFD の template 3 つと recipe が、確定した rulebook の描き方（囲み・レーン・手順番号・記法の冊の分け方・共通の凡例）とそろっていない

## 2. 入力

- indie の判断（2026-11-30、HTYM の 1）: そろえる todo を起票する。担当 BA・期限 2026-12-10 はオーケストレーターの推奨

## 3. 完了条件

- CDFD の template（`cdfd-overview-template`・`cdfd-template`・`cdfd-uc-template`）と recipe を、PJR-756E・PJR-TE6P・PJR-HHSD で確定した rulebook の描き方（業務のまとまりの囲み、担当のレーン、受け渡しの手順番号、図の種類ごとの記法の冊の分け方、共通の凡例）にそろえる。
- 食い違いを洗い出した表（どの template・recipe の、どの記述を、どう直したか）を個票の対応結果に書く。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが opus の評価者で流す。
- `npm run -s lint:md`・`npm run lint:d2`・`npm run lint:mermaid` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                              | 担当 | 状態 | メモ                                                                         |
| --- | ------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | rulebook と template・recipe の食い違いを洗い出す | BA   | done | 対応結果の表のとおり                                                         |
| 2   | template 3 つと recipe 3 つを rulebook にそろえる | BA   | done | -                                                                            |
| 3   | 型の grade（opus の評価者）                       | BA   | open | agent を起動するため executor では流さない。統合後にオーケストレーターが流す |
| 4   | `lint:md`・`lint:d2`・`lint:mermaid` と親の検証   | BA   | open | 親の runner が実行する。executor は prettier のみ実施                        |

## 5. 対応結果

### 5.1. 食い違いと直し方

| 対象                              | 食い違っていた記述                                                                                               | 直し方                                                                                                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cdfd-overview-template`（図 5）  | 業務のまとまりの囲み（`area`）がなく、グループのまとまりを示せない                                               | `area` class と、二つの代表ノード・ストアを囲むコンテナの例を追加。冒頭文でまとまりの名前と含む対象を示す旨、更新の線・`<-` の使い分けをコメントに追加     |
| `cdfd-overview-template`（凡例）  | 凡例の図・表に囲み（`area`・`lane`）の見本がない。置き場所と順序の表し方（手順の番号・シーケンス図）の説明がない | `area`・`lane` class と見本ノード、表の 2 行を追加。ストアの置き場所と順序の表し方を本文へ追加。図の注記へ凡例・線種・囲みを書く旨を追加                   |
| `cdfd-template`（図 5.1）         | 担当のレーンも手順の番号もなく、誰がどの順で渡すかを読めない                                                     | `lane` class、担当ごとのレーン、番号付きラベル（`<-` を含む）の例とレーン・番号の約束を追加。注記へ経路ごとの番号の範囲と Mermaid の囲みの種類を追加       |
| `cdfd-uc-template`（図 5.1・5.2） | 通常の `direction: down` の図で、シーケンス図の記法ルールと合わない。戻りを `<-` で書いていた                    | `shape: sequence_diagram` へ変更し、宣言順（開始・参加単位・ストア・終了）に並べ替え。戻りを `->` に直し、番号・囲み等を使わない約束と物の流れの注記を追加 |
| `cdfd-overview-recipe`            | 業務のまとまりで囲む判断、更新の線の向き、凡例の見本の置き方がない                                               | 作成手順 5、概念データフローのコツ、凡例のコツ、良い例／悪い例、仕上げチェックに追加                                                                       |
| `cdfd-recipe`                     | レーン・手順の番号・経路ごとの番号の範囲の作り方がない                                                           | 集める情報に担当と受け渡しの順、作成手順 5、概念データフローの問いとコツ、良い例／悪い例、仕上げチェックに追加                                             |
| `cdfd-uc-recipe`                  | シーケンス図で描くこと、番号・`<-`・囲みを使わないことがない                                                     | 作成手順 1、概念データフローと戻りのコツ、良い例／悪い例、仕上げチェックに追加                                                                             |

### 5.2. 補足

- 取り込み記法の分担（Mermaid の `subgraph`）は template のコメントで触れ、記法の本体は rulebook に任せた。
- 保護された設定と `CHANGELOG.md` は変更していない。

### 5.3. CHANGELOG に書く事項

- 区分: Changed
- 文案: CDFD の template（全体概要・プロセスグループ別・ユースケース別）と recipe を、rulebook の描き方（業務のまとまりの囲み、担当のレーンと手順の番号、ユースケース別のシーケンス図、共通凡例の見本）にそろえた。

### 5.4. 残課題

- 型の grade は統合後にオーケストレーターが opus の評価者で流す。
- 各 sample（`cdfd-overview-sample`・`cdfd-sample`・`cdfd-uc-sample`）は本 todo の対象外で、template の変更後の描き方にそろっているかは未確認。

## 6. 関連ドキュメント

- [[specdojo:cdfd-d2-rulebook]]
- [[specdojo:cdfd-overview-rulebook]]
- [[specdojo:cdfd-rulebook]]
- [[specdojo:cdfd-uc-rulebook]]
