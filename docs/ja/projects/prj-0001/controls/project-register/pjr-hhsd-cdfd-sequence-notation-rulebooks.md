---
specdojo:
  id: prj-0001:pjr-hhsd-cdfd-sequence-notation-rulebooks
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-29T02:37:19Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-30T11:37:29Z"
  conclusion: CDFD のシーケンス図の記法を、D2 と Mermaid の別の rulebook（cdfd-d2-sequence・cdfd-mermaid-sequence）に分けた
  derived_from:
    - PJR-756E
    - PJR-TE6P
---

# PJR-HHSD CDFD のシーケンス図の記法を、D2 と Mermaid の別の rulebook に分ける

## 1. 概要

ユースケース別のシーケンス図の記法を cdfd-d2-sequence-rulebook と cdfd-mermaid-sequence-rulebook に分け、今の 2 冊は flowchart の冊子として残す

## 2. 入力

- indie の指摘（2026-11-29）: Mermaid と D2 で、シーケンス図と flowchart は rulebook のファイルを分けたほうがよいのではないか
- indie の決定（2026-11-29）: 今の 2 冊は ID を変えずに flowchart の冊子として残し、シーケンス図の 2 冊を新しく作る（案 A）
- 担当 BA・期限 2026-12-31 は PJR-756E にそろえた（indie が変えてよい）

## 3. 完了条件

- CDFD のユースケース別の図（シーケンス図）の記法の決まりを、新しい 2 冊の rulebook（D2 は `cdfd-d2-sequence-rulebook`、Mermaid は `cdfd-mermaid-sequence-rulebook`）に分ける。今の `cdfd-d2-rulebook` と `cdfd-mermaid-rulebook` は ID を変えず、全体概要とプロセスグループ別（flowchart）の決まりの冊子として残す（indie の決定、2026-11-29、案 A）。
- 今の 2 冊から、シーケンス図だけに関わる決まり（`sequence_diagram`・`sequenceDiagram` の描き方、参加者の種類、開始・終了の出来事の表し方、線種など）を新しい冊子へ移し、重ねて残さない。
- 色・絵文字・凡例の考え方など両方に共通の決まりは flowchart の冊子に置き、シーケンス図の冊子からは wikilink で参照する。シーケンス図に当てはめるときの違いだけを、シーケンス図の冊子に書く。
- `cdfd-uc-rulebook` の `includes` をシーケンス図の 2 冊に、`cdfd-overview-rulebook` と `cdfd-rulebook` の `includes` を flowchart の 2 冊にそろえる。本文で記法の冊子を参照している箇所も合わせる。
- 新しい冊子は rulebook の作り方の標準と、ほかの記法の rulebook の書き方に合わせ、frontmatter・章の構成をそろえる。新しい冊子の id は kata の一覧（`kata list --kind rulebook`）に出ることを確かめる。
- `cdfd-uc-sample`・`cdfd-uc-template` など、ユースケース別の sample と template が記法の rulebook を参照している箇所があれば、新しい冊子に合わせる。
- 3 つの sample の図、過去の schedule の YAML、英語版（`docs/en/`）は変えない。
- `npm run -s lint:md`・`npm run lint:fm`・`npm run validate:schema` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                     | 担当  | 状態 | メモ                                                                                                              |
| --- | -------------------------------------------------------- | ----- | ---- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | シーケンス図の決まりを新しい 2 冊に移す                  | BA    | done | `cdfd-d2-sequence-rulebook`・`cdfd-mermaid-sequence-rulebook` を作り、今の 2 冊から除いた                         |
| 2   | 主の CDFD の rulebook 3 つの `includes` と参照をそろえる | BA    | done | `cdfd-uc-rulebook` を変えた。`cdfd-overview-rulebook`・`cdfd-rulebook` は元から flowchart の 2 冊                 |
| 3   | `lint:md`・`lint:fm`・`validate:schema` と親の検証を通す | BA    | open | 3 つは親 runner が実行する検査のため、executor は markdownlint と観点の網羅チェックだけを流した。親の結果で閉じる |
| 4   | 文面と分け方を indie が確かめる                          | indie | open | indie の確認待ち                                                                                                  |

## 5. 対応結果

### 5.1. 実施内容

- シーケンス図の冊子を 2 冊作った。[[specdojo:cdfd-d2-sequence-rulebook|D2 シーケンス図記法ルール]] と [[specdojo:cdfd-mermaid-sequence-rulebook|Mermaid シーケンス図記法ルール]] である。`sequence_diagram`・`sequenceDiagram` の描き方、縦の線（参加者の種類）、開始・終了の出来事、矢印の線種、使わない構文、シーケンス図の禁止事項を今の 2 冊から移した。
- [[specdojo:cdfd-d2-rulebook|D2 記法ルール]] と [[specdojo:cdfd-mermaid-rulebook|Mermaid 記法ルール]] から、ユースケース別の章（「ユースケース別: 時系列の…」）、本文構成の表のユースケース別の記述、凡例・エッジ・スタイル・禁止事項のシーケンス図の記述を除いた。ID は変えていない。冒頭に、シーケンス図の冊子への参照と、形状・色・絵文字・エッジラベル・凡例の考え方は本書を共通の正とする旨を足した。
- シーケンス図の冊子は、共通の決まりを flowchart の冊子への wikilink で参照する。書いたのは違いだけである（戻りは `<-` でなく `->`、配置制御用の線は使わない、図の中の凡例は置かない、Mermaid は `classDef` を使わない、など）。
- [[specdojo:cdfd-uc-rulebook|ユースケース別 CDFD 作成ルール]] の `includes` と「概念データフロー」の参照をシーケンス図の 2 冊に替えた。`cdfd-overview-rulebook`・`cdfd-rulebook` の `includes` は元から flowchart の 2 冊のため、変えていない。
- `docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の `confirmed_default`（2 つの観点）に新しい 2 冊を足した。rulebook を足すと観点の網羅チェック（`tests/src/docs/viewpoint-document-kinds-check.test.ts`）が落ちるためである。今の 2 冊と同じく既定の扱い（適用する）にした。
- `kata list --kind rulebook` に `specdojo:cdfd-d2-sequence-rulebook` と `specdojo:cdfd-mermaid-sequence-rulebook` が出ることを確かめた。

### 5.2. 決めた点と理由

- 今の 2 冊の H1 に「（全体概要・プロセスグループ別）」を足した。ID を変えずに、扱う図の種類が題から分かるようにするためである。
- 今の 2 冊から「詳細 CDFD」の定義の文を消した。本文のほかの箇所で使っていないためである。
- 新しい冊子の章構成と frontmatter は、今の 2 冊と同じにした（`deliverable_type: flow`、`recipe`・`sample`・`template` は `not-needed`）。sample と template はユースケース別の主 rulebook の側にあるためである。
- `cdfd-uc-sample`・`cdfd-uc-template`・`cdfd-uc-recipe` は記法の冊子を参照していないため、変えていない。`cdfd-overview-template` と `cdfd-overview-sample` の「凡例（本プロダクト共通）」は、ユースケース別も含む凡例の記法の参照先が D2 の flowchart の冊子だけである。sample を変えない条件があるため、template と sample の両方を据え置いた。シーケンス図の冊子も載せるかは、別の項目で決める。

### 5.3. CHANGELOG に書く事項

- 区分: 型と文書
- 文案: `- CDFD のユースケース別の図（シーケンス図）の記法を、新しい rulebook の cdfd-d2-sequence-rulebook と cdfd-mermaid-sequence-rulebook に分けました。cdfd-d2-rulebook と cdfd-mermaid-rulebook は ID を変えずに全体概要とプロセスグループ別（flowchart）の記法の冊子とし、cdfd-uc-rulebook の includes をシーケンス図の 2 冊に替えました（PJR-HHSD）。`

### 5.4. 残課題

- 作業内容の No 3 は、親 runner の検証の結果で閉じる。No 4 は indie が確かめる。

## 6. 関連ドキュメント

- [[specdojo:cdfd-d2-sequence-rulebook]]
- [[specdojo:cdfd-mermaid-sequence-rulebook]]
- [[specdojo:cdfd-d2-rulebook]]
- [[specdojo:cdfd-mermaid-rulebook]]
- [[specdojo:cdfd-uc-rulebook]]
- [[specdojo:cdfd-overview-rulebook]]
- [[specdojo:cdfd-rulebook]]
