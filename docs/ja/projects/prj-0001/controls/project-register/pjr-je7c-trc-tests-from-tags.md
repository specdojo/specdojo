---
specdojo:
  id: prj-0001:pjr-je7c-trc-tests-from-tags
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-11-29T23:01:00Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-N8ZH
---

# PJR-JE7C トレース（要求→テスト）の型を、テストコードの tag から生成する形に改める

## 1. 概要

trc-requirements-to-tests の rulebook と sample を、テストコードの tag に書いた BAC・SAC の ID から生成するビューに改め、テストの文書ごとのトレースの表と trace_key をやめる

## 2. 入力

- PJR-N8ZH の決定（案 B、indie の承認 2026-11-30）から分けた後続の作業
- 担当 ARC・期限 2026-12-31 はオーケストレーターの推奨で、indie が承認した

## 3. 完了条件

- PJR-N8ZH の決定内容に従い、trc-requirements-to-tests の rulebook と sample を、テストコードの tag・annotation に書いた要求の ID（BAC・SAC の文書の ID とシナリオの ID の組）から生成するビューに改める。テストの文書ごとの「トレース」の表と独自の `trace_key` を使わない形にする。
- 項目単位で結ぶのは受入テスト・総合テストと要求だけとし、単体・内部結合・外部結合は仕様の文書の単位で結ぶ。
- テストの無い要求と、存在しない ID を指すテストを、生成のときの検査で検出する決まりを書く。
- PJR-RJV2（トレースの表を生成のビューに変えるか）の論点が、この改訂で満たされるかを確かめ、個票の対応結果に書く。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが opus の評価者で流し、pass でなければ同じ項目の次の回として直す。
- 作業を終える前に `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-11-30）: 型の grade（opus）で rulebook が needs-work（91）、sample が needs-work（85）だった。次の範囲で直す（「grade の指摘への手直しの範囲と止め方」の決まりに従い、範囲の外の minor は記録だけにする）。
  - rulebook の major: 自動化しないテストのケースの「要求」列（atc・stc の rulebook が定め、PJR-32BZ の `specdojo test-docs generate` が数える）を、要求→テストの対応の生成元に含める。正本を「自動化したテストはテストコードの tag、自動化しないテストは手で書くケースの表の要求列」と定め直し、禁止事項と手順をそろえる。
  - rulebook の minor のうち定義の食い違い: テストの無い要求と `未着手` の定義、段の割り当てのない要求の充足状況、項目 ID のない項目の記録先、列名と書式の表記（`要求ID`）をそろえる。
  - sample の major: 同じテストの状態を全行で一致させる（BAC-01 と AC-01 の行の `fixme` と「有効」）。確かめる段の割り当てを `stc-index-sample` の割り当て（BAC-02・BAC-03・AC-05・AC-02 を総合でも確かめる）に合わせる。
  - sample の minor のうち食い違い: SC-07 を別の行に分ける、総合テストのパスを `stc-index-sample` の置き場に合わせる、単体などの参照先を要求→仕様のビューにする。
  - 手作業の生成の手順を、`specdojo test-docs generate`（コマンドリファレンスの記述）を使う手順に置き換え、`_UNDECIDED_` が残っていれば外す。
  - 直した後に、型の grade はオーケストレーターが opus の評価者で流す。
- 3 回目の実行（2026-11-30）: 2 回目の後の型の grade（opus）で sample は pass（96）、rulebook は needs-work（85）だった。rulebook だけを次の範囲で直す。sample は変えない。
  - major: 自動化しないケースの「要求」列の書式を、atc・stc の rulebook と `specdojo test-docs generate` が読む `@req:<要求文書ID>:<項目ID>`（`@req:` は省いてもよい）にそろえる。空白で区切る書式はコマンドが読めないため使わない。
  - コマンドとの食い違い: 作成者が書く章を、コマンドが前の版から引き継ぐ章（目的と適用範囲・ギャップと対応方針・変更履歴と更新ルール）にそろえ、範囲と抽出条件は生成の設定に書くと明記する。`specdojo test-docs generate --check` で生成元との差が無いことを確かめる手順と、差があるときは本書を直さず生成し直すことを足す。
  - 定義と表記: 判定表の `未着手` の括弧書きを手順 3 の定義に合わせる。導入文と良い例に、自動化しないケースの「要求」列を生成元として足す。禁止事項と本文の表記を標準列名の `要求ID` と書式の `<要求文書ID>` にそろえる。
  - 同じ判断の言い直しを 1 か所にまとめる指摘（F001）は、範囲の外として記録だけにする。
  - 直した後に、型の grade はオーケストレーターが opus の評価者で流す。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                                                                 |
| --- | ------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------ |
| 1   | rulebook を tag から生成するビューに改める | ARC  | done | `trc-requirements-to-tests-rulebook` を全面改訂                                      |
| 2   | sample を新しい形に改める                  | ARC  | done | `trc-requirements-to-tests-sample` を改訂                                            |
| 3   | PJR-RJV2 の論点が満たされるかを確かめる    | ARC  | done | 対応結果の「PJR-RJV2 の確認」に記載                                                  |
| 4   | 型の grade                                 | ARC  | open | agent を起動するため executor では流さない。統合後にオーケストレーターが opus で流す |

## 5. 対応結果

### 5.1. 実施内容

- rulebook: 正本をテストコードの tag（`@req:<要求文書ID>:<項目ID>`）の 1 か所にし、「トレース」の表と `trace_key` を廃止した。項目単位で結ぶのは受入・総合テストだけとし、単体・内部結合・外部結合は仕様の文書の単位とした。生成の手順に、存在しない ID と、テストの無い要求の検査を加えた。充足状況は、カタログ概要が割り当てた段に有効なテストがあるかで判定する。
- sample: 新しい標準列（確かめる段・対応テスト）と、検査で見つけた参照の表で作り直した。
- 2 回目（grade の指摘への手直し）:
  - rulebook: 正本を「自動化したテストは tag、自動化しないテストはケースの表の要求列」と定め直し、禁止事項・生成の手順・充足状況の判定をそろえた。`未着手`（どの段にもテストがない）と `一部充足` の定義、段の割り当てのない要求の扱い、項目 ID のない項目の記録先（ギャップと対応方針）を明記した。
  - sample: BAC-01 と AC-01 の総合テストの状態を `fixme` で一致させ、確かめる段を `stc-index-sample` の割り当てに合わせた（BAC-02・BAC-03・AC-02・AC-05 は受入・総合）。SC-07 を別の行にし、総合テストのパスを `tests/system/cash-sale/` などの置き場に合わせ、単体などの参照先を要求→仕様のサンプルにした。サマリは充足 3・一部充足 2・未着手 6（合計 11）に改めた。
  - 手作業の手順を `specdojo test-docs generate`（`--check` で確認）に置き換えた。`_UNDECIDED_` は残っていない。

- 3 回目（rulebook のみ。sample は変えていない）:
  - 自動化しないケースの「要求」列の書式を `@req:<要求文書ID>:<項目ID>`（`@req:` は省略可）にそろえ、空白区切りは使わないと明記した。禁止事項に書式違反を足した。
  - 作成者が書く章を、コマンドが引き継ぐ 3 章（目的と適用範囲・ギャップと対応方針・変更履歴と更新ルール）にそろえ、範囲と抽出条件は生成の設定に書くと明記した。`specdojo test-docs generate --check` で差が無いことを確かめ、差があるときは生成し直す手順を足した。
  - 判定表の `未着手` を手順 3 の定義に合わせた。導入文・良い例に「要求」列を足し、`要求ID` 列の表記を標準列名にそろえた。
  - F001（同じ判断の言い直しの集約）は範囲外のため記録のみ。型の grade はオーケストレーターが opus で流す。

### 5.2. 決めた内容と理由

- tag の書式は `@req:<要求文書ID>:<項目ID>` とした。Playwright の tag は `@` で始める必要があり、文書 ID と項目 ID の組を 1 つの文字列で持てるため。
- 要求項目ごとに確かめる段はカタログ概要が決める（PJR-N8ZH の「人が決めるのは段だけ」に従う）。
- テストの合否は扱わない（従来どおり）。有効かどうか（`skip`・`fixme`）だけを充足の判定に使う。
- 生成は `specdojo test-docs generate`（PJR-32BZ、コマンドリファレンスに記載済み）を使う。手作業の手順は同じ手順としてコマンドの動作の説明に残した。recipe・template は追加しない。

### 5.3. PJR-RJV2 の確認

PJR-RJV2 の論点（トレースの表を手で書く文書から生成のビューに変えるか）は、要求→テストについては満たされる。正本が tag に一本化され、漏れの検出（テストの無い要求）と宛先のない参照（存在しない ID）が生成の検査になった。残る点は 1 つある。

- 要求→仕様（`trc-requirements-to-specs`）は本項目の対象外で、PJR-RJV2 の論点は残る。

全件レビューの trc の sample の段の扱いは、PJR-RJV2 の決定に委ねる。

### 5.4. CHANGELOG に書く事項

- 区分: Changed
- 文案: `trc-requirements-to-tests` の型を、テストコードの tag（`@req:<要求文書ID>:<項目ID>`）から生成するビューに改めた。テストの文書ごとの「トレース」の表と `trace_key` を廃止した。

### 5.5. 残課題

- 型の grade（opus）をオーケストレーターが統合後に流す（2 回目の直しの後）。
- atc・stc の rulebook と sample には「トレース」の表と `trace_key` の記述が残る。PJR-0GMT で改訂する。
- `dct-test-specs.yaml` の目録の記述は本項目で変えていない。

## 6. 関連ドキュメント

- [[specdojo:trc-requirements-to-tests-rulebook|トレーサビリティ（要求→テスト）作成ルール]]
- [[specdojo:trc-requirements-to-tests-sample|要求とテストの対応のサンプル]]
- 追跡先: PJR-N8ZH、PJR-RJV2、PJR-32BZ、PJR-0GMT
