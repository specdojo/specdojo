---
specdojo:
  id: prj-0001:pjr-2h8w-working-kata-from-product
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T06:30:59Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T08:19:21Z"
  conclusion: repos に本体を宣言すると、型と plan の資源を利用リポジトリ→本体の作業版→npm 同梱の順に解決し、plan・grade・型の保守・起票が作業版を使い、npm 同梱版を対象にする保守を止めるようにした。権限は宣言したリポジトリのタスクの worktree と targets に限られ、設定は変えない。構成のガイドの opencode の記述を実装に合わせた
  derived_from:
    - PJR-DK3Q
---

# PJR-2H8W 本体で作業中の型を参照・編集・評価で使えるようにする

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 C: 本体で作業中の型を参照・編集・評価で使えるようにする

## 2. 入力

- PJR-PEZN の移行の前の todo の案 C を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- `repos` で宣言した本体のリポジトリにある公開前の型（rulebook・standard・recipe・sample・template）を、plan と grade が参照することをテストで確かめる。
- npm に同梱した版（`node_modules/specdojo`）を書き換えないことをテストで確かめる。
- claude と agy の権限の設定で、本体の型を編集できる範囲が宣言した範囲に限られることを確かめ、結果を個票の対応結果に書く。権限の設定を変える場合は案を対応結果に書き、反映は承認の後に行う。
- 構成のガイドに書いた境界と実装が一致する。
- `npm test` が通る。
- コマンドリファレンスと構成のガイド（`docs/ja/specdojo/guides/`）の該当箇所を直す。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                    | 担当 | 状態 | メモ                                                                                                                 |
| --- | ----------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------- |
| 1   | 型と plan の資源の解決に、`repos` で宣言した本体の作業版を挟む          | DEV  | done | `src/shared/template-resolution.ts`・`src/kata/`・doc index                                                          |
| 2   | exec plan・register・schedule・review が作業版を `<repo>:<path>` で扱う | DEV  | done | 型の保守の `targets`、commit の範囲、grade の指摘の展開                                                              |
| 3   | grade の対象の探索・参考資料・埋め込みを作業版へ広げる                  | DEV  | done | `src/grade/targets.ts`・`plan.ts`・`target-discovery.ts`                                                             |
| 4   | npm 同梱の型を編集の対象にしない                                        | DEV  | done | 保守の plan・register の起票・commit の範囲で止める                                                                  |
| 5   | 統合テストを足す                                                        | DEV  | done | `tests/src/kata/working-kata.integration.test.ts`（8 件）                                                            |
| 6   | claude と agy の権限の範囲を確かめる                                    | DEV  | done | 対応結果の「権限の確認」。設定は変えない                                                                             |
| 7   | 構成のガイドとコマンドリファレンスを直す                                | DEV  | done | 現行実装の境界の表と、`kata` の節                                                                                    |
| 8   | `npm test` が通ることを確かめる                                         | DEV  | open | executor は関係する単体・統合テストだけを流した。全件は親 runner の `test:unit`・`test:integration` の結果で確かめる |

## 5. 対応結果

project の `repos` に SpecDojo 本体のリポジトリ（型のディレクトリを持つリポジトリ）を宣言すると、型と plan の資源を「利用リポジトリ → 本体の作業版 → npm 同梱」の順に解決するようにした。plan と grade は公開前の型を参照し、npm 同梱の型（`node_modules/specdojo`）は編集の対象にしない。

### 5.1. 実施内容

- 解決: `resolveWorkingKataRepository` が project の `repos` から型を持つリポジトリを 1 つ選ぶ（2 つ以上は誤り、設定が project の形を満たさない場合は宣言なしとして扱う）。rulebook・recipe・sample・template・standard、exec-template・defaults・schema が作業版を npm 同梱版より優先し、利用リポジトリの eject 済みの版は最優先のまま。doc index は作業版の `specdojo:` の型を `<repo>:<path>` で収める。
- plan: exec plan の rulebook・recipe・sample・template の参照、include、schema、共通規約の参照が `core:docs/ja/specdojo/...` になる。型の保守（`rulebook-maintenance` など）の `targets` は `<repo>:<path>` で、commit は本体の task worktree で行う。register の authoring・maintenance の起票も作業版を対象にする。
- grade: 型の自動探索（`grade list --target kata` など）が利用リポジトリと作業版の型を対象にし、同じ相対パスは利用リポジトリを優先する。成果物の評価の参考資料（rulebook とその宣言した型、書き方の標準）と `--rulebook-changed` の rulebook も作業版から引く。参考資料と埋め込む文書は、宣言したリポジトリの中なら `../<repo>/...` で渡す。npm 同梱の型はこれまでどおり評価対象にも参考資料にもしない。
- npm 同梱版を書き換えない: 同梱の型を対象にする保守の plan の生成、register の起票、commit の範囲を誤りにし、`kata eject` か `repos` の宣言を案内する。`kata eject`・`kata install` の写し先は利用リポジトリだけ。
- `kata list`・`show`・`status`・`eject`・`install` に `--project <id>` を足した。作業版から解決した型の `SOURCE` は `repo:<name>`。
- テスト（`tests/src/kata/working-kata.integration.test.ts`、実 Git のプロジェクトと `core`、npm 同梱版は `SPECDOJO_PACKAGE_ROOT` の古い版）: 参照の解決と宣言が無い場合の同梱版への戻り、作業版にだけある recipe を含む exec plan の参照、保守の plan の `targets`、同梱版の保守の plan を止めて同梱版が変わらないこと、eject が作業版を写して同梱版と `core` を変えないこと、grade の型の探索に同梱版が入らないこと、成果物の grade の plan が作業版の rulebook と recipe を参照し同梱版と `core` を変えないことを確かめた（8 件）。関係する単体テスト（kata・grade・shared・docs・register・schedule・exec・catalog・review の 4,070 件）と統合テスト（外部成果物・kata authoring・kata review・task-repos の 78 件）が通る。

### 5.2. 権限の確認

- claude: タスクのプロダクト worktree を `--add-dir` と `Edit(/<worktree>/**)` で足す（`agentExtraRootArguments`）。本体の main checkout は足さない。review の段は `--add-dir` だけで書き込みを許さない。npm 同梱版は edit の設定（`.specdojo/claude/settings.edit.json`）の `Edit(node_modules/**)` で拒否する。
- agy: `specdojo agent launch` がタスクの宣言したルートにない `--add-dir` を `Undeclared Antigravity workspace` として拒否し、session の権限の上書きも拒否する（`src/exec/antigravity-session.ts`）。review の段でも書き込みは許すが、runner が review の後のプロダクトの変更を検出して止める。
- 共通: agent はプロダクト worktree の全体に書き込めるが、runner は `targets` の外の変更を commit せず worktree に残し、保護設定（`package.json`・`.github/workflows`・`node_modules/specdojo` など）の変更は全リポジトリで検出して止める。
- 結論: 編集できる範囲は宣言したリポジトリのタスクの worktree に限られ、commit は `targets` に限られる。権限の設定は変えない。worktree の中を型のディレクトリへ絞ることは、実装も触る保守のタスクを妨げるため提案しない。
- opencode: `withAgentExtraRoots` が `OPENCODE_CONFIG_CONTENT` で同じ範囲を許す実装を持ち、構成のガイドの「opencode は書き込めない」という記述が実装とずれていた（PEZN の R12）。ガイドを実装に合わせた。

### 5.3. 文書

- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]] の「現行実装の境界」に、型の解決と agent の書き込みの行、npm 同梱の型とプロダクト worktree の中の範囲の扱いを足し、opencode の古い記述を消した。
- [[specdojo:command-reference|コマンドリファレンス]] の `kata` の節に、本体の作業版の解決順と `--project` を足した。

### 5.4. CHANGELOG に書く事項

- 区分: Added
  - project の `repos` に SpecDojo 本体のリポジトリを宣言すると、公開前の型（rulebook・standard・recipe・sample・template）と plan の資源を npm 同梱版より優先して使うようにした。exec plan は `<repo>:<path>` で参照し、型の保守の plan はそのリポジトリを対象にする。grade は作業版の型を評価対象と参考資料にする。
  - `kata list`・`show`・`status`・`eject`・`install` に `--project <id>` を足した。作業版から解決した型の `SOURCE` は `repo:<name>` になる。
- 区分: Changed
  - npm 同梱の型（`node_modules/specdojo`）を対象にする型の保守の plan と register の起票を止めるようにした。`kata eject` するか本体を `repos` に宣言する。
- 区分: Fixed
  - grade の plan で文書を埋め込むとき、宣言したリポジトリの評価対象を読めずに止まっていた問題を直した。

### 5.5. 据え置き・申し送り

- 型の名前だけから sample を探す grade の `--kata` の最後の候補（rulebook が sample を宣言しない場合）は、利用リポジトリだけを探す。宣言した sample は作業版から解決する。
- 定期の job（`job-grade-kata.yaml` など）の対象の絞り込みと cwd は PEZN の案 D で扱う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dk3q-split-product-repository]] — 後続 C の起点の決定
- [[prj-0001:pjr-pezn-project-repo-split-survey]] — R07・R08・R12 と案 C
- [[prj-0001:pjr-waxv-external-deliverable-exec]] — `<repo>:<path>` の成果物の扱い（案 B）
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]]
- [[specdojo:command-reference|コマンドリファレンス]]
