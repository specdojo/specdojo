---
specdojo:
  id: prj-0001:pjr-6xyd-oss-outreach-plan
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: PO
  registered_at: "2026-11-23T13:11:16Z"
  derived_from:
    - PJR-Y5RD
  commit_type: docs
  commit_scope: project
---

# PJR-6XYD v0.10.0 の後の普及の計画を作る

## 1. 概要

対象のコミュニティ、伝える事例、届け方、時期、成否の指標と方向を変える目安をまとめ、README と文書サイトの概要の位置づけの案を書く

## 2. 入力

- PJR-Y5RD の決定（2026-11-23）: kata による理解の負債の解消で、シビックテックを持続可能にすることを中核の位置づけにする
- v0.10.0 の後に機能追加を止める方針は撤回し、機能改善を続けて利用者に順次 update してもらう（利用者の決定、2026-11-25、PJR-T2X5）

## 3. 完了条件

- v0.10.0 の後の普及の計画を書く。対象のコミュニティ（OpenFisca-Japan の協力者、CoderDojo、Code for Japan などのシビックテックの集まり）、伝える事例（OpenFisca-Japan・Scratch 教材）、届け方（日本語の文書サイト・事例の記事・勉強会）、時期を表にする（PJR-Y5RD）。
- 「kata による理解の負債の解消で、シビックテックを持続可能にする」という位置づけを、README と文書サイトの概要にどう書くかの案を書く。
- v0.10.0 の後も機能改善を続け、利用者には `npx specdojo update` で順次上げてもらう方針（PJR-T2X5、利用者の決定、2026-11-25）を計画に入れる。v1.0 まで破壊的な変更をしない約束（守る対象: CLI・設定・記録の形・型・生成物の場所。消す・変えるときは先に非推奨にする）を、普及の計画の中で利用者に伝える内容として書く。型の仕上げ（横串の確認と人の確定）、オンボーディングの確かめ（PJR-F636）、実際のプロジェクトでの試し（OpenFisca-Japan、PJR-Q5YP）に力を向けることは保つ。
- 普及の成否を確かめる指標と、方向を変える目安（例: 一定の期間に外部の利用者が続かなければ範囲を絞る）を書く。prj-overview の短期指標（公開後 9 か月）と合わせる。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json` など）は変えない。
- `npm run lint:md`・`npm run lint:fm` を通し、親の検証を通す。
- 2 回目の実行（2026-11-30）: indie の確認で、次の 2 点を直すと決まった。
  - 公開の目標の版を v0.20.0 にする（v0.10.0 ではまだ不具合などがあるため）。計画の題名・前書き・時期・指標の「公開後」の起点を、v0.20.0 の公開に合わせる。v0.20.0 の公開の日付は決まっていないため、日付を推測で書かない。
  - OpenFisca-Japan の事例は、復元（retrofit）ではなく、frontend の package の更新から入った事例として書く。対象の表・事例の記事の方針・README と文書サイトの概要の案・指標（引き継ぎのテストなど）の、復元を前提にした記述を、package の更新という日々の保守の todo から始まった流れに合わせて直す。PJR-Q5YP などの参照先の項目と食い違う点があれば直さず、個票の対応結果に書く。
  - ほかの記述（対象のコミュニティ、Scratch 教材の事例、PJR-T2X5 の更新の約束など）は変えない。
  - `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。計画の中身は再び PO（indie）が確かめる。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ                                                  |
| --- | -------------------------- | ---- | ---- | ----------------------------------------------------- |
| 1   | 普及の計画の作成           | PO   | done | コミュニティ・事例・届け方・時期の表を作成            |
| 2   | README・概要の位置づけの案 | PO   | done | 中核の文と置き場所の案を記載。反映は別作業            |
| 3   | 更新方針と指標の整理       | PO   | done | PJR-T2X5 の約束と、成否の指標・方向を変える目安を記載 |

## 5. 対応結果

### 5.1. 実施内容と成果物

[[prj-0001:pm-oss-outreach-plan|v0.10.0 の後の普及の計画]]を作成した。対象のコミュニティ・事例・届け方・時期の表、利用者に伝える更新の約束（PJR-T2X5）、README と文書サイトの概要の位置づけの案、成否の指標と方向を変える目安（prj-overview の短期指標に対応）を含む。README・文書サイトは変更していない。

### 5.2. 判断した内容と理由

- 時期は 3 段（公開後 1〜3、3〜6、3〜9 か月）とし、第 1 段は PJR-F636・PJR-Q5YP の結果を待つ。結果のない段階で事例として語らないため。
- 指標の数値（外部の利用者 3 件以上など）は根拠となる既存の基準が無いため、初期の目安として置いた（_ASSUMPTION_ ではなく計画内で「第 1 段の結果で人が見直す」と明記）。
- 勉強会の対象の集まりと日程は、人が決める後続作業とした。

### 5.3. 2 回目の実行（2026-11-30）の対応

- 公開の目標の版を v0.20.0 にした。計画の題名・前書き・時期・指標の起点を v0.20.0 の公開後に合わせた。公開日は決まっていないため、日付は書かず「公開後」の相対で書いた。
- OpenFisca-Japan の事例を、frontend の package の更新という日々の保守の todo から入った流れに直した。対象の表、事例の記事の方針、README の補足文、引き継ぎのテストの指標を直した。対象のコミュニティ、Scratch 教材の事例、PJR-T2X5 の更新の約束は変えていない。
- 食い違い（直していない）: [[prj-0001:pjr-q5yp-comprehension-debt-measurement|PJR-Q5YP]] の完了条件と成果物は、既存のコードからの復元（retrofit）を前提にしている。本計画は package の更新から入る流れに揃えたため、Q5YP 側の見直しが要る。

### 5.4. CHANGELOG に書く事項

なし（`CHANGELOG.md` は変えない。計画の文書のみの追加で、利用者への影響はない）。

## 6. 関連ドキュメント

- [[prj-0001:pm-oss-outreach-plan]]
- [[prj-0001:pjr-y5rd-civic-tech-comprehension-debt]]
- [[prj-0001:pjr-t2x5-compat-policy-until-v1]]
- [[prj-0001:pjr-f636-onboarding-ci-matrix]]
- [[prj-0001:pjr-q5yp-comprehension-debt-measurement]]
- [[prj-0001:prj-overview]]
