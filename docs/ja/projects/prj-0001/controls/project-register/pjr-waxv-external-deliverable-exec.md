---
specdojo:
  id: prj-0001:pjr-waxv-external-deliverable-exec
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
  registered_at: "2026-12-06T06:30:47Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T07:43:03Z"
  conclusion: repos で宣言したリポジトリの成果物（`<repo>`:`<path>`）について、exec plan・result の targets・evidence・commit が同じリポジトリを指し、grade がその文書を評価して project 側の grade/results/`<repo>`/ に記録するようにした。対象 0 件は schedule・grade・exec（local_id が見つからない場合）で失敗にした。統合テスト 2 本と単体テストを追加し、ガイド・リファレンスを直した
  derived_from:
    - PJR-DK3Q
---

# PJR-WAXV 外部の成果物の schedule・exec・grade を本体と新しい project の両方で通す

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 B: 外部の成果物の schedule・exec・grade を本体と新しい project の両方で通す

## 2. 入力

- PJR-PEZN の移行の前の todo の案 B を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- `repos` で宣言した本体のリポジトリにある catalog の対象について、`exec plan` の targets・result・evidence・commit の範囲が同じリポジトリを指すことを、統合テストで確かめる。
- `grade run` が本体のリポジトリの文書を評価し、指摘と最新の grade を project 側の保存先に記録することを、統合テストで確かめる。
- 探索した対象が 0 件のとき、schedule・exec・grade が成功として終わらない（0 以外で終わる）ことをテストで確かめる。
- 1 つのリポジトリだけの今の構成で、既存のテストが通る。
- `npm test` が通る。
- コマンドリファレンスと構成のガイド（`docs/ja/specdojo/guides/`）の該当箇所を直す。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                                    | 担当 | 状態 | メモ                                                                                                                                                                      |
| --- | --------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 宣言したリポジトリの成果物の plan・result の `targets` を `<repo>:<path>` にする        | DEV  | done | `plans-core.ts` の `deliverableTargetRef`、`document-target.ts` の doc id の読み取り                                                                                      |
| 2   | plan の grade の指摘・評価結果の参照と review の鮮度判定を `<repo>:<path>` に対応させる | DEV  | done | `plans-core.ts`（`gradeFindingsText`・`gradeResultRef`）、`review/grade.ts`                                                                                               |
| 3   | grade のカタログ探索と `--path` を `<repo>:<path>` に対応させる                         | DEV  | done | `grade/targets.ts`（`loadDeliverableCatalog`・`resolveSafeMarkdownPath`）                                                                                                 |
| 4   | 探索した対象が 0 件のとき schedule・exec・grade を失敗にする                            | DEV  | done | 判定の範囲は対応結果の「0 件の扱い」                                                                                                                                      |
| 5   | 統合テスト・単体テストを足す                                                            | DEV  | done | `tests/src/exec/external-deliverable.integration.test.ts`・`tests/src/grade/external-deliverable.integration.test.ts`・`grade.test.ts`・`schedule/build.test.ts`          |
| 6   | コマンドリファレンス・設定リファレンス・構成のガイドを直す                              | DEV  | done | -                                                                                                                                                                         |
| 7   | `npm test` を通す                                                                       | DEV  | open | executor の sandbox では親の検証を実行しない取り決めのため、親 runner の `test:unit`・`test:integration` の結果で確かめる。手元では関係するディレクトリの vitest を通した |

## 5. 対応結果

カタログの成果物が `repos` で宣言したリポジトリ（`<repo>:<path>`）にあるとき、schedule のタスクの exec plan・result の `targets`、evidence、commit が同じリポジトリを指し、grade はそのリポジトリの文書を評価して project 側の保存先に記録するようにした。探索した対象が 0 件のときは schedule・exec・grade を失敗にした。作業内容の 7（`npm test`）は親 runner の結果で確かめる。

### 5.1. 実施内容

- exec の `targets`: これまでは `<repo>:<path>` の成果物の doc id を今のリポジトリのパスで読もうとして、`<project>:<local_id>` という project 側で解決しない id を書いていた。宣言したリポジトリの成果物は `targets` を `<repo>:<path>` にし、既存のプロダクト側の commit（`productTargetPaths`）・evidence（`<repo>:<path>`）・変更範囲の予約と同じ値で通るようにした。宣言していないリポジトリと、リポジトリの外へ出るパスは誤りにする。`deliverableDocId` は `<repo>:<path>` の文書の frontmatter の id を読む（plan の依存・wikilink 用）。
- plan と review: plan の「grade result から展開された finding」・評価結果のパス、review の前段の grade の鮮度判定（`reviewGradeFreshness`）が、`<repo>:<path>` の文書を宣言したリポジトリで読み、評価結果を project 側の保存先から引く。
- grade: `loadDeliverableCatalog` が `<repo>:<path>` の成果物を今のリポジトリのパスとして解決し、存在しないとして静かに落としていた。共通の解決（`resolveCatalogFilePath`）を通し、手元に無いリポジトリは誤りにした。`--path` も `<repo>:<path>` を受け付ける。保存先は既存の `<execution_path>/grade/results/<repo>/<doc-id>.yaml`。
- 統合テスト（実 Git のプロジェクトとリポジトリ `core`）:
  - exec: `targetDocIdsForScheduledTask`・`generateSinglePlan` の plan・`scaffoldResult` の result の `targets` が `core:docs/ja/product/overview.md`、`core` の task worktree の変更を evidence が同じ値で記録し、project 側の commit の範囲が未解決なく成果物を含まず、`commitProductWorktrees` が `core` の task worktree に対象だけを commit することを確かめた。本体の `core` は変わらない。
  - grade: `discoverGradeTargets` が `core` の文書を探し、`grade run`（agent は差し替え）が指摘と最新の grade を `execution/grade/results/core/overview.yaml` に記録し、`core` を変えないこと、`<repo>:<path>` で引く review の鮮度判定と exec plan の指摘の展開が同じ結果を読むことを確かめた。
- 1 つのリポジトリの構成: `repos` が無ければ `<repo>:` の接頭辞が解決されず、これまでの経路を通る。既存の単体テスト（grade・schedule・review・catalog・exec・docs・shared の 3,443 件）と関係する統合テストが通る。

### 5.2. 0 件の扱い

- schedule: `schedule build`（`build --only schedule`）で、strategy の `scope.catalogs` と `include_kinds` から成果物が 1 件も出ない場合を誤りにし、空の track を書かずに終了コード 1 にした（`schedule/build.test.ts`）。
- exec: カタログの成果物を対象にする edit plan で、`local_id` がカタログで見つからない場合（カタログのパスが壊れた場合など）、plan を書かずに誤りにした（統合テスト）。これまでは `targets` が何も指さない id のまま agent が走っていた。`local_id` の無い自由形式の plan と register の plan は変えない。schedule の Ready が 0 件の `exec run`（`no ready tasks`）は、処理する対象が無い正常な状態なので成功のまま据え置いた。
- grade: `--path`・`--kata` を付けずにカタログまたは `docs/ja/specdojo/` の型から探した対象が 0 件の場合を誤りにした（`grade.test.ts`）。`--changed-only` などの絞り込みで 0 件になる場合は、定期の job が「評価する文書が無い」として扱うため成功のまま据え置いた。
- 影響: 型を eject していない project で `grade list --target kata` を絞り込みなしで実行すると、これまでの 0 件の成功ではなく誤りになる。prj-0001 の `job-grade-kata` は型があるため影響しない。

### 5.3. 据え置き・申し送り

- `crossDeliverableTargetDetails` の `document: [[<doc-id>]]` は、宣言したリポジトリの文書の doc id を wikilink のまま書く。プロダクト文書の doc id は `.specdojo/doc-index.json` に入らないため、agent への展開でパスにならない。パスは同じ節の `path` に `<repo>:<path>` で出る。
- grade の結果の `path` は、これまでと同じくプロジェクトリポジトリからの相対パス（例: `../core/docs/...`）で記録する。`<repo>:<path>` へそろえるかは PEZN の R06（grade の記録の移設）で扱う。
- 型（kata）の作業版の解決は PEZN の案 C で扱う。

### 5.4. CHANGELOG に書く事項

- 区分: Added
  - `repos` で宣言したリポジトリの成果物（カタログのパスが `<repo>:<path>`）を、schedule・exec・grade が扱えるようにした。exec plan と result の `targets` は `<repo>:<path>` になり、evidence と commit も同じリポジトリで扱う。`grade list`・`grade run` はその文書を評価し、結果をプロジェクトの `<execution_path>/grade/results/<repo>/` に保存する。`grade` の `--path` も `<repo>:<path>` を受け付ける。
- 区分: Changed
  - `grade list`・`grade run` などで、カタログまたは型のディレクトリから探した対象が 0 件の場合、成功ではなく終了コード 1 で止まるようにした。絞り込み（`--changed-only` など）で 0 件になる場合は従来どおり成功する。
  - `schedule build` で、strategy の範囲から成果物が 1 件も出ない場合、空の track を書かずに終了コード 1 で止まるようにした。
  - exec の plan の生成で、対象の `local_id` がカタログに無い場合、plan を書かずに止まるようにした。
- 区分: Fixed
  - カタログのパスが `<repo>:<path>` の成果物が、grade の探索から静かに落ち、exec plan の `targets` が解決しない doc id になっていた問題を直した。

## 6. 関連ドキュメント

- 経緯: [[prj-0001:pjr-dk3q-split-product-repository|PJR-DK3Q]]、[[prj-0001:pjr-pezn-project-repo-split-survey|PJR-PEZN]]、[[prj-0001:pjr-kgzy-repo-docid-common-resolver|PJR-KGZY]]
- 影響先: [[specdojo:command-reference|コマンドリファレンス]]、[[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]、[[specdojo:docs-structure-guide|ドキュメント構成ガイド]]
