---
specdojo:
  id: prj-0001:pjr-8r22-deprecate-exec-archive-save
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T21:45:09Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-03T23:07:02Z"
  conclusion: exec run --archive-on-success と exec archive の保存の操作（--delete なし）に、働きが無く記録は run のディレクトリに残ることを示す非推奨の警告を足した。動きは変えず、exec archive --delete は警告なしで残した。ガイド・コマンドリファレンス・CLI 仕様を直した
  derived_from:
    - PJR-DWN5
---

# PJR-8R22 exec run の --archive-on-success と exec archive の保存の操作を非推奨にする（DWN5 の C3）

## 1. 概要

通常の run で記録が保持されるため、保存操作として働きのない `exec run --archive-on-success` と `exec archive`（`--delete` なし）を非推奨にする。互換性を保つ警告と文書の案内を追加し、明示削除と記録の保管期間は維持する。

## 2. 入力

- 利用者の判断（2026-12-04）: DWN5 の整理の案のうち、影響の小さい O1・O2・C1・C3 から 1 件ずつ todo にして流す
- DWN5 の調べ: 保存の操作は保存済みの plan のパスを返すだけで、記録の場所は変わらない。exec archive の --delete は実際に消す別の働き

## 3. 完了条件

- `exec run --archive-on-success` と、`exec archive` の保存の操作（`--delete` を付けないもの）は、受け付けたまま、働きが無いことと、実行の記録は run のディレクトリにそのまま残ることを示す非推奨の警告を出す。動きは変えない。
- `exec archive --delete` は今のまま残し、警告を出さない。記録を残す期間は変えない。
- 利用者向けの文書（exec 運用ガイド・コマンドリファレンス・CLI 仕様）の保存の操作の説明を、非推奨であることと、通常の run のディレクトリに記録が残ることに直す。
- 単体テストで、警告の文と、`--delete` では警告が出ないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                              |
| --- | ------------------------------ | ---- | ---- | ----------------------------------------------------------------- |
| 1   | 保存操作の警告とヘルプを追加   | DEV  | done | 受け付け・既存出力・保存先を維持。`--delete` の分岐は警告対象外   |
| 2   | 利用者向けの説明を更新         | DEV  | done | exec 運用・ライフサイクルのガイド、reference、CLI 仕様を更新      |
| 3   | 警告と既存動作の単体試験を追加 | DEV  | done | 通常 run・保存操作・3 種類の対象指定での削除を確認する試験を追加  |
| 4   | 整形・executor 側の検証        | DEV  | done | Prettier・履歴リンク・catalog validate・register build が成功     |
| 5   | 親の検証                       | DEV  | open | pipeline の指示により executor は起動せず、終了後に runner が実行 |

## 5. 対応結果

### 5.1. 実施内容

- `src/exec/run/register-command.ts` と `src/exec/commands.ts` に標準エラー出力の非推奨警告とヘルプの説明を追加した。保存の操作が無作用であることと、指定しなくても run ディレクトリに記録が残ることを示す。既存の標準出力・保存処理・削除処理は維持した。
- exec 運用ガイド・plan/result ライフサイクルガイド・コマンドリファレンス・CLI 仕様の保存操作の案内を更新した。
- `tests/src/exec/run/inplace.test.ts` に警告の全文、通常 run の無警告、plan/result の保持、`--task`・`--deliverable`・`--plan` による保存と削除、削除時の無警告・result 保持の確認を追加した。

### 5.2. 検証と申し送り

- Prettier による変更 8 ファイルの整形、`npm run validate:history-links`、hook の `node --import tsx tools/catalog-validate-if-configured.mjs`、`node --import tsx src/specdojo.ts register build --project prj-0001` は成功した。catalog の警告は既存の未作成文書と再 export への参照に関するもので、エラーはない。
- 型検査・TypeScript/Markdown lint・単体試験など、指定された親検証は runner が executor 終了後に実行する。executor は同じ検査の対象限定版も実行しないため、作業内容の親検証行は `open` とした。result の記入は reporter と runner が行う。

### 5.3. CHANGELOG に書く事項

- 区分: Deprecated
- 行の文案: `exec run --archive-on-success` と `exec archive` の保存操作（`--delete` なし）を非推奨にし、無作用であることと実行記録が通常の run ディレクトリに残ることを警告する。既存の受け付けと `exec archive --delete` の動作は維持する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dwn5-prune-commands-approaches|DWN5 の整理の案]]
- [[specdojo:exec-operation-guide|exec運用ガイド]]
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[clis-exec-commands|CLI仕様（exec コマンド群）]]
