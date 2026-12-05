---
specdojo:
  id: prj-0001:pjr-v6sp-kata-waza-ryu-guides-restructure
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
  registered_at: "2026-12-05T00:03:04Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T00:18:22Z"
  conclusion: 全体概要ガイドの「型の役割」に型・型の適用・技・流の定義を集め、kata-guide を「型の活用ガイド」（4 種の使い分けと型を作る・直す条件）、ryu-guide を「流（進め方）ガイド」（approach の選び方と一覧、型メンテナンス、参照分担の表を移した）、waza-guide を「技の全体ガイド」（技ごとのガイドへの案内の表、初期設定は Quick Start を参照）に改めた。ガイドの id は変えず、題名と章名を参照する箇所（exec-templates の章名の参照 9 か所を含む）を新しい名前に直した。雛形の見出し「進め方と実践の型の適用」と本文の一括の置き換えは PJR-1SN2 で行う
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

| No  | 作業                                 | 担当 | 状態 | メモ                                                                            |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------- |
| 1   | 用語の定義を全体概要ガイドに集約する | BA   | done | `型の役割` を正本とし、4 種の別名を廃した                                       |
| 2   | 型の活用・流・技の各ガイドを整理する | BA   | done | 題名と担当を整理し、参照分担を流へ移動。技ごとの案内表と Quick Start 参照を追加 |
| 3   | 型の構成ガイドの担当を整理する       | BA   | done | 8 種の構成の正本を維持し、ガイドの担当表を追加                                  |
| 4   | 題名・移した章への参照をそろえる     | BA   | done | `docs/ja/specdojo` と配布雛形を確認し、表示名と章名を更新。ID は維持            |
| 5   | 整形と executor が担う検査を行う     | BA   | done | Prettier・カタログ検証・履歴リンク検査を通過                                    |

## 5. 対応結果

### 実施内容

- 全体概要ガイドの `型の役割` に、型・型の適用・技・流の定義を集約した。8 種の役割表は構成ガイドを参照する形にし、4 種の別名を削除した。
- 型の活用ガイドは 4 種の使い分けと型を作る・直す条件を担当し、参照分担の表を流のガイドへ移した。流のガイドは `approach` の選び方・一覧と型メンテナンスを担い、直す条件を型の活用ガイドへ参照させた。
- 技の全体ガイドに register・schedule・routine・exec・orchestrator の案内表を追加し、初期設定を Quick Start への参照にした。型の構成ガイドは 8 種の構成・関係・紐付けの正本を維持し、ガイド間の担当表を追加した。
- ガイドの ID と frontmatter の状態を維持した。題名の wikilink 表示名と既存の Markdown リンクを新題名にそろえ、章名を参照する雛形も更新した。本文全体の旧語と雛形の適用見出しの置き換えは SV58 の後続項目に残した。

### 検証と申し送り

- 変更した Markdown 30 ファイルを Prettier で整形した。`node --import tsx tools/catalog-validate-if-configured.mjs` と `npm run validate:history-links` は終了コード 0。hook の登録簿検査 `node --import tsx src/specdojo.ts register build` と `git diff --check` も通過した。カタログ検証は変更していないカタログの re-export だけの実装参照と、プロダクト文書の未配置に関する警告を出した。
- 完了条件の `npm run -s lint:md` は、同じ検査の `npm run lint:md` を親 runner が実行する。pipeline の指示に従い executor では重複実行しない。親の検証結果と result の記入は reporter / runner が担当する。
- 未決の判断、保護された設定の変更提案はない。

### CHANGELOG に書く事項

- 区分: 型と文書
- 行の文案: 型・型の適用・技・流の語の定義を全体概要ガイドにまとめました。ガイドを「型の活用ガイド」「流（進め方）ガイド」「技の全体ガイド」に改題し、型の構成・使い分け・進め方・CLI の案内の担当を整理しました。ガイドの ID は変わりません（PJR-V6SP）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-sv58-kata-term-unify|PJR-SV58 型の語の定義と移行の決定]]
- [[specdojo:specdojo-overview-guide|全体概要ガイド]]
- [[specdojo:practice-system-composition-guide|型の構成ガイド]]
- [[specdojo:kata-guide|型の活用ガイド]]
- [[specdojo:ryu-guide|流（進め方）ガイド]]
- [[specdojo:waza-guide|技の全体ガイド]]
