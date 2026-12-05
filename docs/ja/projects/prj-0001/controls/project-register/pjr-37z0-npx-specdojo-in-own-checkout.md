---
specdojo:
  id: prj-0001:pjr-37z0-npx-specdojo-in-own-checkout
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T04:07:13Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-29T21:25:38Z"
  conclusion: 本体の checkout では npm run build の後に npm start -- `<コマンド>` で、その checkout の dist を起動する方法に決め、CONTRIBUTING.md と運用メモに書いた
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

### 5.1. 決めた方法

- 本体の checkout・worktree では、対象のルートで `npm run build` の後に `npm start -- <コマンドと引数>` を使う。既存の `start` script（`node dist/specdojo.js`）がその checkout の dist を直接起動するため、`package.json` は変えない。
- 理由: 自分自身を bin へリンクする案は `package.json` などの保護された設定や環境ごとの `npm link` を要し、別 checkout の誤起動を再発させ得る。既存 script なら追加の設定が要らない。
- 「提示するコマンドは `npx specdojo` で統一する」は、依存として導入した利用リポジトリ向けとして残す。本体では `npm start --` を使う。配布する本文の指示は変えない（本文の文案は不要。運用メモで本体向けの例外を明記した）。
- `npm start` は build しないため、`src/` の変更・merge・ブランチ切り替え後は `npm run build` を先に実行する。

### 5.2. 確認結果

- 手順: `src/specdojo.ts` の CLI 説明へ一時的な識別文字列を加え、`npm run build` の後 `npm start -- --help` に現れることを確認する。確認後は変更を戻して再度 build し、文字列が消えることを確かめる。
- 結果: オーケストレーターがこの worktree で確かめ、通った（2026-11-30）。`src/specdojo.ts` の説明に目印を一時的に入れて build すると、`npm start -- --help` には目印が出て、PATH の `specdojo --help` には出なかった。目印は戻して build し直した。`npm run build` は executor の sandbox で流せないため、executor の検証には挙げず、このオーケストレーターの確認で代える。

### 5.3. 変更した文書

- `CONTRIBUTING.md`: 「本体の checkout で CLI を起動する」を追加した。
- `docs/ja/projects/prj-0001/030-project-management/pm-orchestrator-playbook.md`: 第 1.1 節を追加し、本体向けのコマンド例を `npm start --` へ直した。

### 5.4. CHANGELOG に書く事項

- 区分: Documentation
- 行の文案: 本体の checkout で `npx specdojo` が別 checkout を起動する問題に対し、`npm start -- <コマンド>` で起動する手順を `CONTRIBUTING.md` に追加した。

## 6. 関連ドキュメント

- `CONTRIBUTING.md` の「本体の checkout で CLI を起動する」
- `docs/ja/projects/prj-0001/030-project-management/pm-orchestrator-playbook.md` の第 1.1 節
