---
specdojo:
  id: prj-0001:pjr-4gab-split-job-routine-repos
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T06:31:12Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T08:40:35Z"
  conclusion: Job の最上位の repo で宣言したリポジトリを調べる対象にし、revision の入力・template・Run と checkpoint をそのリポジトリで扱うようにした。checkpoint のリポジトリが違えば止め、job checkpoint seed --carry-from で旧 checkpoint からの未処理の分を新しい側へ引き継げる。orchestrator integration-tests に --repo を足し、job-grade-kata の種別の絞り込みが作業版の型も通すようにした
  derived_from:
    - PJR-DK3Q
  depends_on:
    - PJR-WAXV
    - PJR-2H8W
---

# PJR-4GAB 分けた後の Job・routine と revision を正しいリポジトリへ向ける

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 D: 分けた後の Job・routine と revision を正しいリポジトリへ向ける

## 2. 入力

- PJR-PEZN の移行の前の todo の案 D を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- 型と成果物の定期の grade、翻訳の差分、本体のテストの Job・routine が、設定から対象のリポジトリを決めて調べることをテストで確かめる。
- 移す前の checkpoint からの未処理の分を、新しい側で落とさずに引き継げることをテストで確かめる。
- `npm test` が通る。
- コマンドリファレンスと構成のガイド（`docs/ja/specdojo/guides/`）の該当箇所を直す。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                                  | 担当 | 状態 | メモ                                                                                                                                                                                           |
| --- | ------------------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Job に調べるリポジトリ（最上位の `repo`）を宣言できるようにする                       | DEV  | done | `src/job/definition.ts`・`repository.ts`・`template.ts`、schema の `job`・`job-run`                                                                                                            |
| 2   | checkpoint をリポジトリに結び付け、違うリポジトリの checkpoint では止める             | DEV  | done | `src/job/job.ts` の `assertJobCheckpointRepository`                                                                                                                                            |
| 3   | 旧 checkpoint の未処理の分を引き継ぐ `job checkpoint seed`・`show` を足す             | DEV  | done | `src/job/checkpoint-seed.ts`。seed は `execution/jobs/seeds/`                                                                                                                                  |
| 4   | 本体のテストを宣言したリポジトリで流す `orchestrator integration-tests --repo` を足す | DEV  | done | `src/commands/nightly-integration-tests.ts`                                                                                                                                                    |
| 5   | 型の定期の grade の絞り込みを本体の作業版の型に対応させる                             | DEV  | done | `jobs/job-grade-kata.yaml`（冪等キーを `command-v11` に上げた）                                                                                                                                |
| 6   | 統合テスト・単体テストを足す                                                          | DEV  | done | `tests/src/job/job-repository.integration.test.ts`（11 件）、`job.test.ts`・`nightly-integration-tests.test.ts`                                                                                |
| 7   | コマンドリファレンス・構成のガイド・Job 定義標準・Job 実行設計を直す                  | DEV  | done | 関連ドキュメントを参照                                                                                                                                                                         |
| 8   | `npm test` が通ることを確かめる                                                       | DEV  | open | executor の sandbox では親の検証を実行しない取り決めのため、親 runner の `test:unit`・`test:integration` の結果で確かめる。手元では関係する単体テスト（2,298 件）と統合テスト（38 件）を通した |

## 5. 対応結果

Job の最上位の `repo` に `repos` で宣言したリポジトリを書くと、Job はそのリポジトリを調べるようにした。revision の入力はそのリポジトリで解決し、checkpoint はそのリポジトリに属する。リポジトリを移した Job は `job checkpoint seed --carry-from` で、旧 checkpoint からの未処理の分を新しい側へ引き継げる。作業内容の 8（`npm test`）は親 runner の結果で確かめる。

### 5.1. 実施内容

- Job の `repo`: 宣言のない名前・手元に無いリポジトリは Run を作る前に誤りにする。`resolve: git_head`・`git_revision: true` の入力はそのリポジトリの Git で解決し（これまでは常にプロジェクトリポジトリ）、template で `{{repo}}`・`{{repo_root}}` を使える。Run JSON と `job-state.json` に `repo` を記録する。
- checkpoint の照合: 最新の checkpoint のリポジトリと Job の `repo` が違う場合、Run を作らずに `job checkpoint seed` を案内して止める。これまでは古い SHA が新しい側に無いと入力の解決で失敗し、checkpoint が無ければ既定値（`HEAD~1` など）から始まって未処理の分が落ちていた。
- 引き継ぎ: `job checkpoint seed <job-id> --carry-from <旧リポジトリ>` は、新しい側の基点（`--revision`、既定 `HEAD`）の tree の `task.paths` の部分を、旧リポジトリの checkpoint の revision の内容に置き換えた親なしの commit を新しい側に作り、checkpoint の revision にする。次の Run の差分は「旧 checkpoint から移した時点までの変更」と「移した後の変更」を合わせたものになる。commit は `refs/specdojo/job-checkpoints/<job-id>/<key>` だけから参照し、ブランチ・index・作業ツリー・Git の設定は変えない。`--carry-from` なしは基点から始める。seed は `execution/jobs/seeds/` に記録し、成功した Run と同じく時刻の新しいものを最新の checkpoint とする。`job checkpoint show` は checkpoint とそのリポジトリを表示する。
- 本体のテスト: `orchestrator integration-tests --repo <name>` が宣言したリポジトリで `npm run test:integration` を流し、朝報告に対象のリポジトリを書く。報告はプロジェクト側に残す。
- 定期の grade: 型と成果物の評価対象は、`grade list` が `repos` から作業版の型（PJR-2H8W）と `<repo>:<path>` の成果物（PJR-WAXV）を探す。`job-grade-kata` の種別の絞り込み（awk）が `docs/ja/specdojo/` で始まるパスだけを通し、本体の作業版の型（`../<repo>/docs/ja/specdojo/...`）を落としていたため、両方を通すようにした。`job-grade-deliverable` は絞り込みを持たず、そのまま通ることをテストで確かめた。
- テスト（`tests/src/job/job-repository.integration.test.ts`、実 Git の旧リポジトリ・履歴なしで作った `core`・プロジェクト）: 旧 checkpoint のまま `repo: core` の Job を動かすと止まること、宣言のない `repo` の拒否、revision と template の値が `core` で解決すること、引き継いだ差分が旧 checkpoint から移した時点までの `docs/ja/specdojo` の変更（変更・追加・削除）とちょうど一致しプロジェクトの文書や `src` を含まないこと、`core` の HEAD・作業ツリー・履歴の件数が変わらないこと、引き継いだ後の `core` の commit も差分に入ること、成功した Run の後に checkpoint が `core` の HEAD に進むこと、`--dry-run` が何も書かないこと、`--repo` の解決と拒否、prj-0001 の `job-grade-kata`・`job-grade-deliverable` の precondition が宣言したリポジトリのパスを選ぶことを確かめた（11 件）。単体テストに `repo` の解析と template、朝報告の行を足した。
- `exec validate` の実行記録の配置検査で、`execution/jobs/seeds/` を独立した記録の木として扱うようにした。

### 5.2. 据え置き・申し送り

- prj-0001 の Job は、`repos` に本体を宣言していない今の構成では変えない（`job-grade-kata` の絞り込みだけは今の構成でも同じ結果になる）。移行（PEZN の案 E・G）で、`job-translate-updated-docs` を本体の文書とプロジェクトの文書に分けて本体の側に `repo` と `<repo>:<path>` の `task.paths` を書き、`job-nightly-integration-tests` の command に `--repo <name>` を足し、`job checkpoint seed --carry-from` で checkpoint を移す。
- `job-grade-kata`・`job-grade-deliverable` の command の最初の `npm run build` は、本体の CLI を手元で組み立てる前提で、プロジェクトリポジトリには build の script が無い。移行後に外すか本体で組み立てるかは PEZN の案 E（設定・hook・CI の分担）で決める。
- 引き継ぎの commit は seed を実行したホストの新しい側のリポジトリにだけあり、ref は push しない。別のホストで Run を作ると revision の解決で止まる（黙って落とさない）。定期の Job を動かすホストで seed を実行する。

### 5.3. CHANGELOG に書く事項

- 区分: Added
  - Job の最上位の `repo` で、`projects.<id>.repos` に宣言したリポジトリを調べる対象にできるようにした。revision の入力はそのリポジトリで解決し、template で `{{repo}}`・`{{repo_root}}` を使える。Run と checkpoint はそのリポジトリを記録する。
  - `job checkpoint show`・`job checkpoint seed` を足した。`seed --carry-from <旧リポジトリ>` は、リポジトリを移した Job の旧 checkpoint から未処理の変更を新しい側へ引き継ぐ。
  - `orchestrator integration-tests` に `--repo <name>` を足し、宣言したリポジトリの統合テストを流せるようにした。
- 区分: Changed
  - Job の `repo` と最新の checkpoint のリポジトリが違う場合、Run を作らずに止まるようにした。
- 区分: Fixed
  - `git_revision: true` の入力が、commit 以外の object（tree など）も revision として受け付けていた問題を直した（`<rev>^{commit}` で解決する）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dk3q-split-product-repository]] — 後続 D の起点の決定
- [[prj-0001:pjr-pezn-project-repo-split-survey]] — R16・R23 と案 D
- [[prj-0001:pjr-waxv-external-deliverable-exec]]・[[prj-0001:pjr-2h8w-working-kata-from-product]] — 先行する B・C
- [[specdojo:job-definition-standard|Job 定義標準]] — 「調べるリポジトリと checkpoint」
- [[specdojo:command-reference|コマンドリファレンス]] — `job`・`orchestrator integration-tests`
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]] — 「現行実装の境界」
- [[sysd-job-execution|Job実行設計]] — checkpoint と配置
