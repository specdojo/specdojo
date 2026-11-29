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

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
