---
specdojo:
  id: prj-0001:pjr-ww5x-split-config-sync-ci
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
  registered_at: "2026-12-06T06:31:24Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-06T09:02:38Z"
  conclusion: guarded-push が project の integration_branch（develop または project/`<id>`/develop）と feature/`<id>`/* を送り、--repo で宣言したプロダクトリポジトリの統合ブランチ・feature/`<id>`/*・hotfix/* を送れるようにし、ブランチの標準を DK3Q の形に直した。2 つのリポジトリの形で片側統合後の再開・記帳だけの run・検査の実行先・外部起票を統合テストで確かめ、実文書に依存するテストを fixture に替えた。2 つのリポジトリの設定の案とオーケストレーターの指示の変更案を個票に書いた。保護された設定の反映は PJR-S3PZ（移行）で利用者の承認の後に行う
  derived_from:
    - PJR-DK3Q
  depends_on:
    - PJR-WAXV
    - PJR-2H8W
    - PJR-4GAB
---

# PJR-WW5X 設定・同期・hook・CI を 2 つのリポジトリで分け、ブランチの標準と push の範囲を直す

## 1. 概要

PJR-DK3Q（案 E、v0.15.0 に組み込む）の後続 E: 設定・同期・hook・CI を 2 つのリポジトリで分け、ブランチの標準と push の範囲を直す

## 2. 入力

- PJR-PEZN の移行の前の todo の案 E を、PJR-DK3Q の決定（履歴なしで specdojo-cli と specdojo-specdojo を作る）に合わせて起票した

## 3. 完了条件

- `specdojo-cli` と `specdojo-specdojo` のそれぞれの設定（`specdojo.config.json`・agent の名簿・`exec-defaults.yaml`・lefthook・workflow）の案を個票の対応結果に書く。保護された設定は書き換えず、反映は利用者の承認の後に feature ブランチで行う。
- ブランチの標準と `guarded-push` の範囲を、PJR-DK3Q の決定のブランチの形（`main`・`develop`・`feature/<project-id>/<topic>`・`exec/*`・必要なときの `hotfix/*`、`release/*` は使わない）に合わせる。
- 外部への起票、登録簿の記帳の同期、検査の実行先、実文書に依存するテストが、2 つのリポジトリに見立てた統合テストで通る。
- 片側のリポジトリだけを統合した後の再開と、記帳だけの実行が通ることをテストで確かめる。
- `npm test` が通る。
- コマンドリファレンスと構成のガイド（`docs/ja/specdojo/guides/`）の該当箇所を直す。
- CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                                                 | 担当 | 状態 | メモ                                                                                                                                                                           |
| --- | ---------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 2 つのリポジトリの設定（config・agent の名簿・`exec-defaults.yaml`・lefthook・workflow）の案を書く   | DEV  | done | 対応結果の「設定の案」。保護された設定は変えていない                                                                                                                           |
| 2   | `guarded-push` の範囲を設定の統合ブランチに合わせ、`--repo` でプロダクトリポジトリを送れるようにする | DEV  | done | `src/commands/guarded-push.ts`                                                                                                                                                 |
| 3   | ブランチの標準を DK3Q の形（`develop` 1 本・`hotfix/<topic>`・`release/*` なし）に直す               | DEV  | done | Git ブランチ運用標準の「別リポジトリ構成のブランチ」「対話型オーケストレーターの push の範囲」                                                                                 |
| 4   | 外部への起票・記帳の同期・検査の実行先を 2 つのリポジトリの形の統合テストで確かめる                  | DEV  | done | `register-pipeline-e2e-two-repos.integration.test.ts`、`external-project.integration.test.ts`、`guarded-push.integration.test.ts`                                              |
| 5   | 片側だけ統合した後の再開と、記帳だけの run をテストで確かめる                                        | DEV  | done | `register-pipeline-e2e-two-repos.integration.test.ts`（2 件）                                                                                                                  |
| 6   | 実文書に依存するテストを固定の写しに替え、戻らないよう検査を足す                                     | DEV  | done | `tests/fixtures/project-docs/`、`tests/fixtures/yaml-pages/excluded-*.yaml`、`tests/project-docs-boundary.test.ts`                                                             |
| 7   | コマンドリファレンス・構成のガイド・ブランチ運用ガイド・オーケストレーター運用ガイドを直す           | DEV  | done | 関連ドキュメントを参照                                                                                                                                                         |
| 8   | `npm test` が通ることを確かめる                                                                      | DEV  | open | executor の sandbox では親の検証を実行しない取り決めのため、親 runner の `test:unit`・`test:integration`・`test:docs` の結果で確かめる。手元では変えたテストのファイルを通した |

## 5. 対応結果

`guarded-push` は、project の設定の統合ブランチ（`develop` または `project/<id>/develop`）と `feature/<id>/*` を送り、`--repo` で宣言したプロダクトリポジトリの統合ブランチ・`feature/<id>/*`・`hotfix/*` も送れるようにした。ブランチの標準は DK3Q の形に直した。2 つのリポジトリの形（プロジェクトリポジトリは `develop` 1 本で `sync` を有効にし、プロダクト `core` も `develop`）で、片側だけ統合した後の再開・記帳だけの run・親の検証の実行先・外部と同じ `develop` の別の project からの起票を統合テストで確かめた。設定の案と CHANGELOG に書く事項は下に書いた。作業内容の 8（`npm test`）は親 runner の結果で確かめる。

### 5.1. 実施内容

- `guarded-push`: 統合ブランチを固定の `project/<id>/develop` から `projects.<id>.integration_branch`（省略時は従来どおり `project/<id>/develop`）に替えた。名前は `develop` と `project/<id>/develop` に限り、設定がほかの名前なら送らない。Git を起動する前の形の検査は残し、`main`・`release/*`・`exec/*`・他 project の作業ブランチを拒否する。`--repo <name>` は `repos` に宣言したリポジトリで、その `integration_branch`（省略時は `develop`）・`feature/<id>/*`・`hotfix/*` を送る。ロックはプロジェクトリポジトリの project のものを使う。
- テスト（2 つのリポジトリの形）:
  - `register-pipeline-e2e-two-repos.integration.test.ts`: プロジェクトの統合だけを hook で止め、`core` だけが統合された run を `--resume` で再開すると、`core` を merge し直さずプロジェクトだけを統合し、個票は `sync/register` に `review` で入る。記帳だけの run（executor が個票だけを書く）は `core` の ref を 1 つも変えず、プロジェクト側に入るのは実行の記録と登録簿の取り込みだけである。どちらも親の検証の `test-integration` はプロジェクトで、`core` に割り当てた `test-unit` は `core` の worktree で流れる（`core` の印のファイルが無いと失敗する検査で確かめた）。
  - `external-project.integration.test.ts`: 2 つの project が `develop` を共有し `sync` を有効にしたリポジトリへ、外部のリポジトリからと同じ `develop` の別の project から起票すると、どちらも対象の project の `sync/register` にだけ入り、`develop` と他の専用ブランチは動かない。
  - `guarded-push.integration.test.ts`: 設定の `develop` を送り `project/<id>/develop` と `hotfix/*` を拒む、`--repo core` で `develop`・`feature/p/*`・`hotfix/*` を送りプロジェクトの remote を変えない、宣言の無い名前と `main` を統合先にした宣言を拒む。単体テストに Git の前に拒むブランチと `--repo` の名前を足した。
- 実文書に依存するテスト: `job-schema.test.ts`・`job-repository.integration.test.ts` の Job 2 件、`strategy-generate.test.ts` の `sch-strategy-kata-wave-1.yaml` を `tests/fixtures/project-docs/prj-0001/` の写しに、`yaml-tables.test.ts` のプロジェクトの YAML 5 件を形を写した小さな fixture に、`specdojo-config-schema.test.ts` の今のリポジトリの設定を下の設定の案（`tests/fixtures/project-docs/specdojo-*.config.json`）に替えた。`tests/project-docs-boundary.test.ts` は、テストが実リポジトリのルートからプロジェクトの文書・設定を読む書き方を検出して失敗する。
- 文書: Git ブランチ運用標準に「別リポジトリ構成のブランチ」「対話型オーケストレーターの push の範囲」と `hotfix`・`release/*` の扱いを足し、コマンドリファレンスの guarded-push 節、オーケストレーター運用ガイド、ブランチ運用ガイド（「両方のリポジトリを develop 1 本で運用する」）、ドキュメント構成ガイド（「設定・hook・CI の分担」）を直した。

### 5.2. 設定の案

反映は利用者の承認の後に feature ブランチで行う。プロジェクトリポジトリの設定は `tests/fixtures/project-docs/specdojo-specdojo.config.json` に置き、schema を通ることをテストで確かめた。

- `specdojo-specdojo`（プロジェクトリポジトリ）
  - `.specdojo/specdojo.config.json`: prj-0001 は今の項目に `integration_branch: "develop"` と `repos: [{ name: "core", path: "../specdojo-cli", integration_branch: "develop", setup: { install: true, build: true } }]` を足す。prj-0002 は `external_projects` から外してローカルの project にし、`integration_branch: "develop"`・`sync.enabled: true` を付ける。prj-0002 のほかのパスは移す時点の prj-0002 の設定から写す。
  - agent の名簿（`.specdojo/agent-members.yaml`）と provider の設定（`.specdojo/claude/`・`.claude/`・`.codex/`・`.opencode/`・`.agents/` のラッパー）: exec とオーケストレーターはこちらで動くため、今の内容を移す。ラッパーは `orchestrator:sync` の生成元が `specdojo-cli` に残るため、`specdojo update` の scaffold で作り直す。
  - `.specdojo/exec-defaults.yaml`: providers は今のまま。`pipeline.parent_validations` は、文書の検査（`lint-md-changed`・`lint-fm-changed`・`lint-md`・`lint-fm`・`lint-mermaid`・`lint-d2`・`validate-schema`）をプロジェクトに、実装の検査を `{ id, repo: core }`（`lint-ts`・`typecheck`・`test-unit`・`test-integration`・`test-docs`、`paths` は今の値を `core` の側のパスとして使う）に割り当てる。プロジェクトの `package.json` に、文書の検査の scripts（`@specdojo/docs-lint` を使う）を用意する。
  - lefthook: `specdojo config scaffold --lefthook` の配布の hook（記帳の保護・実行記録の配置・登録簿の push の検査・main の保護）を基に、今の `register-branch-guard`・`trace-touched-warning`・`register-build`・`catalog-build`・`catalog-validate`・`exec-refresh`・`evidence-secret-scan`・`index-build`・`markdown` を、`node dist/specdojo.js`・`npx tsx src/specdojo.ts` から導入した `specdojo` に替えて置く。`typecheck`・`test`・`format` の ts の分・`orchestrator-sync`・`build-if-stale` は置かない。
  - workflow: `check-run-record-layout.yml`（`npx specdojo exec validate --all-projects --records-only`。単体テストの段は外す）・`check-register-push.yml`・`check-evidence-secrets.yml`・`trace-touched.yml` と、文書の検査の workflow を置く。プロジェクトの文書のサイトは当面作らない（PEZN R19）。
  - branch の保護: `main` と `develop`。push は `guarded-push`（統合ブランチは設定の `develop`）。
- `specdojo-cli`（プロダクトリポジトリ）
  - `.specdojo/specdojo.config.json`: project を持たない。索引や文書の検査に設定が要る場合だけ `{ "version": 1, "projects": {} }`（`tests/fixtures/project-docs/specdojo-cli.config.json`）を置く。
  - agent の名簿・`exec-defaults.yaml`: 置かない。exec はプロジェクトリポジトリから `core` として動かし、親の検証は `core` の npm scripts を流す。
  - lefthook: `format`・`markdown`（`docs/ja/specdojo` など）・`orchestrator-sync`・`typecheck`・`test`・`commitlint`・main の保護・`build-if-stale` を残し、記帳と実行記録の hook（`git-lock-warning`・`register-branch-guard`・`trace-touched-warning`・`register-build`・`catalog-*`・`exec-refresh`・`evidence-secret-scan`）は外す。
  - workflow: `codeql.yml`・`security-audit.yml`・`publish-specdojo.yml`・`publish-docs-lint.yml`・`publish-docs-site.yml`・`deploy.yml`（prj-0002 の重ね合わせは F で整理する）を移す。記帳の workflow は移さない。
  - branch の保護: `main` と `develop`。push は `guarded-push --repo core`。

_ASSUMPTION_: `repos` の名前は PEZN R09 の `core` とした（`<repo>:<path>` が短く、PJR-4GAB のテストと揃う）。`specdojo-cli` にする場合は `SPECDOJO_REPO_SPECDOJO_CLI` などの名前が変わる。決めるのは反映の承認のときとする。

### 5.3. 据え置き・申し送り

- オーケストレーターの指示（`CLAUDE.md`・`AGENTS.md`・`.github/copilot-instructions.md`・`.opencode/AGENTS.md`・`.agents/specdojo-orchestrator.agent.md` とそのラッパー・`templates/*/agents/specdojo-orchestrator.*`）は保護された設定のため変えていない。「`project/<project-id>/develop` と `feature/<project-id>/*`」を「project の統合ブランチ（`develop` または `project/<project-id>/develop`）と `feature/<project-id>/*`。`--repo` で宣言したプロダクトリポジトリの統合ブランチ・`feature/<project-id>/*`・`hotfix/*`」に直す案を、利用者の承認の後に反映する。
- 今の prj-0001 は `integration_branch` を書いていないため、`guarded-push` の動きは変わらない。移行で `develop` にしたときに範囲が切り替わる。
- 今のリポジトリには、テストを全件流す workflow が無い（`check-run-record-layout.yml` が単体テストの一部を流すだけ）。`specdojo-cli` に移すときに足すかを E の反映のときに決める。

### 5.4. CHANGELOG に書く事項

- 区分: Added
  - `guarded-push --repo <name>` で、`projects.<id>.repos` に宣言したプロダクトリポジトリの統合ブランチ（`repos[].integration_branch`、省略時は `develop`）・`feature/<id>/*`・`hotfix/*` を送れるようにした。
- 区分: Changed
  - `guarded-push` が送る統合ブランチを、固定の `project/<id>/develop` から `projects.<id>.integration_branch`（省略時は `project/<id>/develop`）に替えた。`develop` を設定した project では `project/<id>/develop` を送らない。統合ブランチの名前が `develop` と `project/<id>/develop` のどちらでもない設定では送らない。`release/*`・`exec/*` は Git を起動する前に拒否する。
  - Git ブランチ運用標準に、別リポジトリ構成で両方のリポジトリの統合ブランチを `develop` 1 本にする形、公開後の修正の `hotfix/<topic>`、`release/*` を使わないことを足した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dk3q-split-product-repository]] — 後続 E の起点の決定（ブランチの形）
- [[prj-0001:pjr-pezn-project-repo-split-survey]] — R09〜R15・R17 と案 E
- [[prj-0001:pjr-waxv-external-deliverable-exec]]・[[prj-0001:pjr-2h8w-working-kata-from-product]]・[[prj-0001:pjr-4gab-split-job-routine-repos]] — 先行する B・C・D
- [[specdojo:git-branching-standard|Git ブランチ運用標準]] — 「別リポジトリ構成のブランチ」「対話型オーケストレーターの push の範囲」
- [[specdojo:command-reference|コマンドリファレンス]] — guarded-push 節
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]] — 「設定・hook・CI の分担」
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]] — 「両方のリポジトリを develop 1 本で運用する」
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]] — push の入口
