---
specdojo:
  id: prj-0001:pjr-37z0-npx-specdojo-in-own-checkout
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T04:07:13Z"
  due_on: "2026-12-10"
  block_reason: "executor validation failed or not run: npm run build"
---

# PJR-37Z0 本体の checkout で npx specdojo が、その checkout の dist を使わない

## 1. 課題内容

specdojo 本体の checkout には node_modules/.bin/specdojo がなく、npx specdojo は npx の複製か npm link の別の checkout を起動するため、その checkout で直した CLI が使われない

## 2. 入力

- 由来: prj-0002 の PJR-B3W9 から、本体の部分を切り出した（2026-11-29、indie の判断）。prj-0001 の同期の設定が prj-0002 を知らないため --from は使えない。
- 2026-10-11 の prj-0002 の PJR-CM5W の実行で観測した: パッケージは自分自身を bin へリンクしないため、本体の checkout（specdojo-prj-0002）で npx specdojo を打つと、npx が checkout を `~/.npm/_npx/``<hash>``/node_modules/specdojo` へ導入した複製を起動し、project/prj-0002/develop へ取り込んだ修正が反映されず worktree の準備で失敗した。
- 2026-11-29 の specdojo-prj-0002 では、npx specdojo は PATH の npm link（/workspaces/specdojo-workspace/specdojo/dist/specdojo.js、別の checkout）を起動する。版は同じ 0.10.0 だが、checkout ごとの変更は反映されない。prj-0002 のオーケストレーターは node dist/specdojo.js で起動して避けている。
- オーケストレーターの指示は、提示するコマンドを npx specdojo で統一するとしている。直し方（本体の checkout での起動方法を決めて文書にする、npm script を用意する、など）は prj-0001 で決める。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 本体の checkout には自分自身への `node_modules/.bin/specdojo` が無く、`npx specdojo` は npx の複製か npm link の別の checkout を起動するため、その checkout で直した CLI が使われない                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 対応策   | 本体の checkout で、その checkout の dist を起動する方法を決めて文書にする（`node dist/specdojo.js`、npm の script、自分への link など）。`package.json` の script を足す場合は案だけを書く。オーケストレーターの指示の「`npx specdojo` で統一する」との関係も整理し、指示の本文を直す必要があれば文案を書く                                                                                                                                                                                                                                                                                                                                                                          |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 完了条件 | 決めた方法で、本体の checkout の変更が CLI に反映されることを手元で確かめ、手順と結果を個票の対応結果に書く。本体の checkout で作業する人向けの文書（開発の手順を書いたガイドなど）を直す。保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えず、変更が要る場合は案を個票の対応結果と報告の `handoff` に書く。作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
