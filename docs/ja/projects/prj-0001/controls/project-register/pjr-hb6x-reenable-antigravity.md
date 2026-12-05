---
specdojo:
  id: prj-0001:pjr-hb6x-reenable-antigravity
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: medium
  owner: PO
  registered_at: "2026-12-04T10:49:53Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T10:50:41Z"
  conclusion: 案 A。FAQ の変化を受け、SpecDojo から改変していない agy を利用者自身のログインで起動する対応を戻し、prj-0001 の antigravity の設定を再び有効にする
  derived_from:
    - PJR-5V0T
    - PJR-DEF1
---

# PJR-HB6X SpecDojo から Antigravity（agy）を再び起動できるようにするか

## 1. 背景

_TODO_: 意思決定が必要になった背景、制約、判断期限を記載する。

## 2. 入力

- 0.10.0 で agy の起動を外した理由（PJR-5V0T・PJR-N6FQ）は、当時の Antigravity の FAQ が consumer plan で他社の agent や application の中に agy を包むことを対象外としていたこと
- オーケストレーターの調べ直し（2026-12-04）: Antigravity の FAQ（<https://antigravity.google/docs/faq>）は今、改変していない agy の headless の利用（agy -p）と、別の harness から tool や subagent として呼ぶことを許すと明記する。禁じるのは、資格情報を第三者のソフトで直接使うこと、runtime の改変・迂回、raw model backend としての利用、共有・転売
- 利用者の決定（2026-12-04）: antigravity の agent の設定を再び有効にする

## 3. 検討した選択肢

| 選択肢 | 内容                                                         | 利点                                                | 懸念                                                        |
| ------ | ------------------------------------------------------------ | --------------------------------------------------- | ----------------------------------------------------------- |
| A      | agy の対応を戻し、prj-0001 の antigravity の設定を有効にする | FAQ で許された使い方で agy を executor などに使える | 0.10.0 で外したコードを戻す作業が大きい。規約の変更を見張る |
| B      | 外したままにする                                             | 作業が要らない                                      | 利用者が agy を使いたくても SpecDojo から起動できない       |

## 4. 決定内容

SpecDojo から改変していない agy を利用者自身のログインで起動する対応（provider antigravity）を戻し、prj-0001 の antigravity の agent の設定を再び有効にする。FAQ が禁じる使い方（資格情報を第三者のソフトで直接使う、runtime の改変・迂回、共有・転売）はしない。

## 5. 採択理由

- 外した理由だった FAQ の記載が変わり、headless の利用と、ほかの harness から呼ぶことが許可として明記された。
- Claude・Codex と同じく、改変していない CLI を利用者自身のログインで起動する形（PJR-DEF1 の案 D）に収まる。
- FAQ は今後も変わりうるため、規約の変更を見張り、前提が変わればこの決定を見直す。

## 6. 承認

| 項目     | 内容                                                               |
| -------- | ------------------------------------------------------------------ |
| 決定者   | indie（PO）                                                        |
| 決定日   | 2026-12-04                                                         |
| 承認方式 | commit                                                             |
| 証跡     | 対話のオーケストレーターのセッションでの利用者の回答（2026-12-04） |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容                                                                                                           |
| ---------- | -------------------------------------------------------------------------------------------------------------- |
| 影響範囲   | provider の実装・配布の雛形・init と scaffold・文書・schema・prj-0001 の名簿と exec-defaults（保護された設定） |
| 必要な対応 | 0.10.0 で外した agy の対応を、今のコードに合わせて戻す todo を流す。名簿と設定は利用者の承認のもとで戻す       |
| 追跡先     | 実装の todo（この項目から派生）                                                                                |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
