---
specdojo:
  id: prj-0001:pjr-v6sp-kata-waza-ryu-guides-restructure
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
  registered_at: "2026-12-05T00:03:04Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-SV58
---

# PJR-V6SP 型・技・流の語の定義を決め、型・技・流のガイドの担当を整理する（SV58 の 1・2）

## 1. 概要

全体概要ガイドを語の定義の正本にし、kata-guide・ryu-guide・waza-guide・型の構成ガイドの題名と章の担当を、PJR-SV58 の決定のとおりに整理する

## 2. 入力

- 利用者の判断（2026-12-05）: SV58 は案 B。担当は BA、期限は 12/17
- SV58 の決定: 型（Kata）は成果物の作り方を支える文書の全体（8 種）、型を適用するとは exec plan が rulebook・recipe・sample・template の 4 種を基準にして成果物を作ること、技（Waza）は回し方、流（Ryu）は進め方（approach）。4 種に別の呼び名は作らない。ガイドの id は変えない
- 2026-12-05 の調べ: kata-guide（実践の型活用ガイド）に「進め方（approach）との参照分担」の章、ryu-guide（実践の進め方ガイド、draft）に「実践の型メンテナンスの進め方」の章がある。waza-guide（遂行の技活用ガイド）は CLI の全体像・初期設定・代表の流れを書いている

## 3. 完了条件

- 全体概要ガイド（`specdojo-overview-guide`）の「型の役割」などに、型・型の適用・技・流の定義を SV58 の決定のとおりに書き、語の定義の正本であることを示す。ほかのガイドは定義を繰り返さず、この節を参照する。
- `kata-guide` の題名を「型の活用ガイド」にし、型の 4 種の使い分けと、型を作る・直す条件を担当させる。「進め方（approach）との参照分担」の章は `ryu-guide` へ移し、`kata-guide` からは参照にする。
- `ryu-guide` の題名を「流（進め方）ガイド」にし、`approach` の選び方と一覧を担当させる。「実践の型メンテナンスの進め方」は流の一つとして残し、型を直す条件は `kata-guide` を参照する。
- `waza-guide` の題名を「技の全体ガイド」にし、CLI の全体像と、技ごとのガイド（登録簿・schedule・routine・exec・orchestrator）への案内の表を置く。初期設定は quick-start と重なる部分を参照にする。
- `practice-system-composition-guide` は型の 8 種の構成の正本のまま、ほかのガイドとの担当の表を直す。
- ガイドの `id` は変えない。題名を変えたガイドを wikilink の表示名で参照している箇所（`docs/ja/specdojo` と配る雛形の範囲）を新しい題名に直す。本文の「実践の型」「遂行の技」「実践の進め方」の一括の置き換えはこの項目では行わない（後続の項目で行う）が、この項目で書き直す章の中では新しい語を使う。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分（型と文書）と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
