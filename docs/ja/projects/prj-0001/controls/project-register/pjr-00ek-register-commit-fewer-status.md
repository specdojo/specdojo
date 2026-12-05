---
specdojo:
  id: prj-0001:pjr-00ek-register-commit-fewer-status
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T05:31:02Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T11:58:00Z"
  conclusion: register の --commit の全体の git status を 1 件 5 回から 2 回に減らした
  derived_from:
    - PJR-4EFH
---

# PJR-00EK 記帳の commit で git の status を取り直す回数を減らす

## 1. 概要

register の記帳の --commit で、作業ツリーの全体の走査（status）の回数を減らす

## 2. 入力

- indie の承認（2026-11-29）: PJR-4EFH の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-4EFH の案 3 として、`register ... --commit` の 1 件の記帳で行う作業ツリーの全体の走査（status にあたる処理、約 7 回）を、結果の使い回しか範囲の絞り込みで減らす。
- 直す前と後の回数を、個票の対応結果に書く。
- 走査を減らしても、専用ブランチの未 commit の変更を見落とさないことを、単体テストまたは統合テストで確かめる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                     | 担当 | 状態 | メモ                                                  |
| --- | -------------------------------------------------------- | ---- | ---- | ----------------------------------------------------- |
| 1   | `--commit` の 1 件で status を行う箇所を数える           | DEV  | done | 全体の走査 5 回（対応結果「直す前と後の回数」）       |
| 2   | 結果の使い回しと範囲の絞り込みで回数を減らす             | DEV  | done | 全体 2 回と対象のファイルに絞った 2 回にした          |
| 3   | 未 commit の変更を見落とさないことを統合テストで確かめる | DEV  | done | `register-branch.integration.test.ts` に 4 件を足した |

## 5. 対応結果

### 5.1. 直したこと

- `worktreeStatusPaths`（`src/shared/git.ts`）に、調べるパスを渡す引数を足した。渡すと `git --literal-pathspecs status ... -- <paths>` で、そのパスだけを調べる。空の一覧なら git を起動しない。
- `commitRegisterMutation`（`src/register/register.ts`）の commit の対象を決める status と、hook の後に対象が残っていないかを見る status を、宣言済みの commit の対象のパスに絞った。どちらも結果を対象のパスで絞り込んでいたので、結果は変わらない。
- `runRegisterMutationLocally` の開始時の status（`preexisting`）は、専用ブランチの経路では取り直さず、空として扱う。`inRegisterBranch` が枠を取った直後に `assertClean` で worktree の全体が clean だと確かめた結果を使い回す。この前提を `inRegisterBranch` のコメントに書いた。専用ブランチを使わない経路（develop の commit）は今のまま全体を調べる。
- 専用ブランチの worktree を同期する前の `assertClean` と、push の前の `assertClean` は全体の走査のまま残した。前者は前の操作の残りを、後者は hook などが commit の対象の外に残した変更を見つける。

### 5.2. 直す前と後の回数

`register update --commit` の 1 件（hook の整形が無く、push が 1 回で通る場合）で SpecDojo が起動する status の回数。

| 箇所                                  | 直す前    | 直した後                     |
| ------------------------------------- | --------- | ---------------------------- |
| 同期の前の `assertClean`              | 全体 1 回 | 全体 1 回                    |
| 記帳の開始時の `preexisting`          | 全体 1 回 | 0 回（同期の前の結果を使う） |
| commit の対象を決める                 | 全体 1 回 | 対象のパスだけ 1 回          |
| hook の後に対象が残っていないかを見る | 全体 1 回 | 対象のパスだけ 1 回          |
| push の前の `assertClean`             | 全体 1 回 | 全体 1 回                    |
| 合計                                  | 全体 5 回 | 全体 2 回・対象だけ 2 回     |

- 直した後の回数は、統合テストで `GIT_TRACE2_EVENT` から git の起動を数えて確かめた。直す前の回数はコードから数えた。
- PJR-4EFH の「約 7 回」との差は、`git commit` と lefthook が中で行う走査と見ている。これは SpecDojo の外にあり、この項目では変えていない。
- PJR-4EFH の測定（全体の走査 1 回 1.3〜1.5 s）から、1 件で 3 回分、約 4〜4.5 s 短くなる見込み。対象のパスに絞った status の時間は測っていない。

### 5.3. 見落とさないことの確かめ

`tests/src/register/register-branch.integration.test.ts` に次の 4 件を足した。

- 1 件の update で、全体の走査が 2 回、対象のパスに絞った走査が 2 回で、絞った走査のパスが登録簿の中だけであること。
- 専用ブランチの worktree に登録簿の外の未追跡のファイルがあると、記帳を止めて push しないこと。
- 専用ブランチの worktree で個票が変更済みだと、記帳を止め、変更を残し、push しないこと。
- commit の hook が対象の外にファイルを残すと、push の前に止まり、remote が変わらないこと。

### 5.4. 決めたこと

- 開始時の `preexisting` は、範囲を登録簿に絞って取り直す案もあったが、使い回すほうにした。枠を持ったまま同期の前に全体を確かめており、その後に行うのは `pull --rebase`（clean なまま）と、無視される `generated/` への生成物の書き込みだけだからである。生成物が無視されない設定では、今も push の前の `assertClean` で止まるので、止まる時点が変わるだけになる。
- push が拒まれて取り直すときの `assertClean` は、まれな経路で pre-push hook の変更を見つける役もあるため、変えなかった。
- 保護された設定は変えていない。変える案も無い。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 文案: `register` の `--commit` で、専用ブランチの worktree の全体を調べる git status を 1 件 5 回から 2 回に減らした。commit の対象の確かめは、対象のファイルだけを調べる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4efh-register-commit-slow-investigation|PJR-4EFH register の記帳の --commit が 1 件に 1 分前後かかる原因を調べる]]: 案 3 と測定の元。
- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 専用ブランチと `--commit` の運用。
