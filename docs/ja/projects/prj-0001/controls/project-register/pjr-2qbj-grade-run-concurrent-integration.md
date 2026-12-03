---
specdojo:
  id: prj-0001:pjr-2qbj-grade-run-concurrent-integration
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-02T21:59:13Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-03T13:27:15Z"
  conclusion: 統合の commit を exec のブランチの変更に限り、grade run --commit で文書ごとに lifecycle の枠の中で grade の記録を commit するようにした。2026-12-03 の cdfd-mermaid の grade で、commit（0b32f249c9）が commitlint を通ることを確かめた。消した途中の状態のファイルが git にあると、その削除は commit に入らない（手で 97c895fd4b を commit した）
---

# PJR-2QBJ grade と run の統合を並べて流せるようにする（統合の commit を限り、grade の記録を枠の中で commit する）

## 1. 概要

grade は結果と criteria を主の作業ツリーに書くだけで commit せず、run の統合は同じ作業ツリーで merge と commit をするため、並べて流すと grade の書きかけが統合の commit に混ざる。統合の commit を exec のブランチの変更に限り、grade の記録は lifecycle の枠の中で commit できるようにする

## 2. 入力

- 2026-12-02 に PJR-G434 の統合の commit（58cd4b1cfc）へ、同時に流れていた CDFD の grade が書いた criteria の 2 ファイル（cdfd-exec-cycle-358da095d1-done-criteria.yaml・cdfd-routine-513f35f4d7-done-criteria.yaml）が入った
- 進め方は案 A＋B（統合の commit を exec のブランチの変更に限る、grade に記録の commit を足して lifecycle の枠の中で行う）。v0.12.0 に入れる（2026-12-03 の利用者の判断）

## 3. 完了条件

- 統合（register の run と schedule の run の両方）で統合先の作業ツリーに作る commit に、exec のブランチから来た変更と runner が自分で書く記録だけが入るようにする。統合の前から統合先の作業ツリーにある、関係のない変更（stage 済みのものと未 stage のものの両方）は commit に入れず、そのまま作業ツリーに残す。統合の前と後で、関係のない変更の中身が変わらないことを保つ。
- `grade run` に、書いた結果と criteria を commit するオプション（名前は実装で決める）を足す。commit は登録簿の記帳と同じ lifecycle の枠を取ってから行い、run の統合と取り合わないようにする。commit に入れるのは、その grade が書いたファイルだけにする。オプションを付けない場合の動きは変えない。
- 統合テストで、主の作業ツリーに grade の書きかけ（未 commit の結果・criteria）がある状態で register の run を統合しても、統合の commit にそのファイルが入らず、作業ツリーに残ることを確かめる。grade の commit のオプションが、統合と同時に流れても枠を待って commit することを確かめる。
- exec 運用ガイドと grade のガイド（またはコマンドリファレンス）の該当の説明を、振る舞いに合わせて直す。run の最中に grade を流さないという運用の注意があれば、直した振る舞いに合わせて書き換える。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 2 回目の実行（2026-12-03）: 統合の後にオーケストレーターが `grade run --commit` を使うと、commit のメッセージ `grade: record <run-id>` が、このリポジトリの commitlint（conventional commit の type に `grade` が無い）で拒まれ、5 件とも commit に失敗した。統合テストの一時リポジトリには commitlint が無いため見つからなかった。
  - commit のメッセージを conventional commit の形（例: `chore(grade): <run-id> の記録`）にし、commitlint の既定の決まり（`@commitlint/config-conventional`）と、このリポジトリの `commitlint.config` の両方で通る形にする。利用者のリポジトリで commitlint を使う場合にも通る形であることを、ガイドかコマンドリファレンスに書く。
  - commit の hook で失敗したときに、書いた結果と criteria が作業ツリーに残り、stage が元に戻ることを確かめる統合テストを足す（今回は残っていた）。
  - メッセージの形を確かめる単体テストを足す。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                                       |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | 統合先の無関係な変更を保持する               | DEV  | done | project・product の merge で stage を一時保存・復元し、重なる変更は従来どおり拒否する                                      |
| 2   | grade の記録 commit を追加する               | DEV  | done | `grade run --commit` の反映・commit を lifecycle 枠内で行い、今回書いたファイルだけを記録する                              |
| 3   | 並行動作と再開の回帰テストを追加する         | DEV  | done | register の E2E、register・schedule 共通の統合、grade の待機・commit 失敗からの再開を追加                                  |
| 4   | 利用ガイドと変更履歴の申し送りを整える       | DEV  | done | exec 運用・worktree・コマンドリファレンスを更新し、下記に CHANGELOG の文案を残した                                         |
| 5   | grade の commit 件名と hook 拒否の検証を直す | DEV  | done | 件名を `chore(grade): record <run-id>` に変更し、commitlint 2 設定の単体テストと hook 拒否時の保持・再開の統合テストを追加 |

## 5. 対応結果

統合先の stage 済み差分をバイナリ対応の patch として一時保存し、その index の差分だけを外して merge した後、成功・失敗のどちらでも復元する。作業ツリーの内容は退避操作で変えず、部分 stage と削除も保持する。project と product の事前検査は、merge 対象と重なる変更だけを拒否する。exec branch の変更と runner の記録以外を統合 commit に含めない。

`grade run --commit` は文書ごとに結果・criteria の反映と対象指定 commit を lifecycle 枠内で行う。agent の評価中は枠を持たず、取得後に評価対象の鮮度を再確認する。書き込み予定のパスは先に run state へ保存し、commit 失敗や反映途中の中断から再開できるようにした。省略時は従来どおり未 commit で残し、同じ run ID に後から `--commit` を足しても評価し直さない。

回帰テストは `tests/src/exec/worktree-ops.integration.test.ts`、`task-repos.integration.test.ts`、`register-pipeline-e2e-runs.integration.test.ts` と `tests/src/grade/commit.integration.test.ts` に追加・更新した。未完了の grade を伴う register 統合、register・schedule 共通処理での stage・作業内容の保持、バイナリ・削除・部分 stage、merge 失敗時の復元、grade の lifecycle 待機・待機中の対象変更・既定動作・commit 再開を対象にする。

2 回目の対応では、件名を `chore(grade): record <run-id>` に変更した。`tests/src/grade/commit.test.ts` は実際に commit 処理へ渡す件名を取り出し、`@commitlint/config-conventional` と本リポジトリの `commitlint.config.cjs` の両方で検査する。統合テストは `pre-commit` と `commit-msg` の拒否について、HEAD が進まないこと、結果・criteria の内容が残ること、無関係な部分 stage と作業内容が保持されること、再開で同じ結果だけを commit することを確認する。コマンドリファレンスにも件名と失敗時の扱いを追記した。これらの単体・統合テストは親 runner の検証で実行する。

検査: 変更ファイルの Prettier 整形、`git diff --check`、`npm run validate:history-links`、hook と同じ `node --import tsx tools/catalog-validate-if-configured.mjs` は成功した。2 回目の対応では、新しい件名を commitlint CLI に渡す検査も標準設定・本リポジトリ設定の両方で成功した。カタログには変更外の文書欠落・再エクスポート参照に関する警告が残る。型検査・TypeScript lint・単体テスト・統合テスト・Markdown lint などの指定済み検査は、executor 終了後に親 runner が実行するため、ここでは重複実行しない。親の検証結果は result の evidence を正とする。

申し送り: 運用メモに従い、統合後に本体で `npm run build` を実行し、新しいプロセスで `npm start -- exec smoke --project prj-0001 --register PJR-JSEY --targets PJR-2QBJ --executor-by claude-executor --reporter-by gemma26-reporter` を実行してから close を判断する。この executor では統合後の本体・実 agent の起動を扱えないため未実施。result は reporter・runner が記入する。

### CHANGELOG に書く事項

- 区分: Fixed（v0.12.0）
- 文案: register・schedule の worktree 統合で、同時実行中の grade や利用者の stage 済み・未 stage の変更を commit に混ぜず保持するようにした。
- 区分: Added（v0.12.0）
- 文案: `grade run --commit` を追加し、今回書いた結果と criteria を登録簿・統合と同じ lifecycle 枠内で commit できるようにした。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
