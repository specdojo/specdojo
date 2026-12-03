---
specdojo:
  id: prj-0001:pjr-tzb4-windows-generated-drift-timeout
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-03T14:39:06Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-03T21:50:27Z"
  conclusion: generated-drift のテストの準備で写すファイルを、確かめる範囲の原本だけに減らし、後片付けの削除に再試行を足した。期待値と Linux の動きは変えていない。push 後の CI（run 47209757719、commit 1baee950fa）の Windows の単体テストは 290 ファイル・4941 件がすべて通った
  derived_from:
    - PJR-03EC
---

# PJR-TZB4 Windows の CI で generated-drift のテストの準備が時間切れになる

## 1. 概要

Windows の CI（run 47118301959）で、tests/src/update/generated-drift.test.ts の beforeEach が 10 秒で時間切れになり、後片付けの一時ディレクトリの削除が ENOTEMPTY で落ちた。前の run では通っており、Windows の遅さによる時々の失敗と見られる。準備を軽くするか待ち時間を延ばし、後片付けを確実にする

## 2. 入力

- 2026-12-03 の CI（commit 40ff91d9a1、Actions の run 47118301959）の windows-git-bash で、collectGeneratedDriftCandidates の 2 件が Hook timed out in 10000ms で落ちた。続けて rmdir の ENOTEMPTY（new/templates/codex）が出た
- 前の run 46970605196 では同じテストが通っていた
- 利用者の判断（2026-12-03）: 03EC は close し、この時間切れは別の todo で扱う。continue-on-error は Windows が安定して通るまで残す。担当 DEV、期限 2026-12-31

## 3. 完了条件

- `tests/src/update/generated-drift.test.ts` の `beforeEach` が Windows の CI で 10 秒の時間切れにならないようにする。準備で写すファイルを、テストが確かめる範囲に限って軽くするか、このテストのファイルに限って hook の待ち時間を延ばす。どちらを選んだかと理由を個票の対応結果に書く。
- 後片付けの一時ディレクトリの削除が、Windows の `ENOTEMPTY`・`EBUSY` で落ちず、一時ディレクトリを残さない形にする（`rm` の `maxRetries` を使うなど）。
- テストが確かめる振る舞い（期待値）は変えない。Linux での振る舞いを変えない。製品のコード（`src/`）は、原因が製品にあると分かった場合に限って直し、その理由を書く。
- executor の環境では Windows で流せないため、Windows で通ったとは報告しない。確かめは、統合と push の後にオーケストレーターが CI の Windows のジョブで行う。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（テストだけの変更なら「なし」と書く）。

## 4. 作業内容

| No  | 作業                         | 担当               | 状態 | メモ                                                                                      |
| --- | ---------------------------- | ------------------ | ---- | ----------------------------------------------------------------------------------------- |
| 1   | 準備の軽量化と削除の再試行   | DEV                | done | コピーを生成処理が読む 7 ファイルに限定し、削除に `maxRetries`・`retryDelay` を設定した。 |
| 2   | 整形・文書検査               | DEV                | done | Prettier・markdownlint・カタログ・履歴リンクの検査が成功した。                            |
| 3   | 統合・push 後の Windows 確認 | オーケストレーター | open | executor は Windows を実行できないため、承認を得た push 後に CI のジョブで確認する。      |

## 5. 対応結果

### 実施内容

- `tests/src/update/generated-drift.test.ts` の準備を軽量化した。`templates/` 全体（53 ファイル）を旧版・新版へ写す代わりに、devcontainer の生成で読む 3 ファイルと `LEFTHOOK_TOOL_FILES` の 4 ファイルだけを読み、両方へ書く。無関係な provider の原本や skill のコピーを省き、Windows のファイル I/O を減らすため、この方式を選んだ。hook の待ち時間は延ばしていない。
- 後片付けの `rm` に `maxRetries: 5` と `retryDelay: 100` を指定した。`ENOTEMPTY`・`EBUSY` などの一時的な削除失敗を、100 ミリ秒刻みの線形待機で最大 5 回再試行する。解消しない削除失敗はテストの失敗として検知する。
- 既存の 7 ケースと期待値、製品の `src/`、CI の `continue-on-error` は変更していない。Linux でも従来と同じ原本の内容を使い、テストごとの一時ディレクトリを削除する。

### 検証と申し送り

- 変更ファイルの Prettier 整形、個票の markdownlint、カタログ検査、履歴リンク検査が成功した。カタログ検査では変更対象外の文書の未作成・再エクスポート参照に関する警告が出たが、終了コードは 0 だった。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を含む指定済みの検査は、executor の終了後に親 runner が実行する。executor は重複実行していないため、成功判定は親の検証結果で確認する。
- Windows は executor の環境では実行できず、成功を確認していない。オーケストレーターは統合と承認を得た push の後に CI の Windows ジョブを確認し、このテストの準備・本体・後片付けの成功を確かめる。`continue-on-error` は安定して通るまで維持する。

### CHANGELOG に書く事項

なし（テストの準備・後片付けだけの変更）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]] の `update`（生成する配布物の比較と分類）。
- [[prj-0001:pjr-268c-update-review-hooks-workflows-devcontainer|PJR-268C]]（生成する配布物の比較を追加した項目）。
