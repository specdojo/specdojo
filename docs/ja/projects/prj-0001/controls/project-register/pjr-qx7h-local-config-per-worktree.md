---
specdojo:
  id: prj-0001:pjr-qx7h-local-config-per-worktree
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
  registered_at: "2026-12-05T04:34:51Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T05:29:47Z"
  conclusion: 手元の設定を、SPECDOJO_LOCAL_CONFIG > その linked worktree の .specdojo/specdojo.local.config.json（主のファイルの上に重ねる） > 主のファイルの順に読むようにした。sync_worktree_root は主のファイルと環境変数だけで受け付ける。runner はタスク用 worktree の子へ、起動した作業ツリーで効いている設定を環境変数で渡し、タスク用 worktree に置かれたファイルは読まない。config show に読んだファイルと出どころを出す。設定リファレンス・git-branching-standard・branch-workflow-guide を「その端末で主に扱う project を本体に置き、置き場が違う worktree はその手元の設定で external_projects の path を差し替える」に直した
  derived_from:
    - PJR-5BPK
---

# PJR-QX7H 手元の設定（specdojo.local.config.json）を worktree ごとに持てるようにする

## 1. 概要

linked worktree で、その worktree の .specdojo/specdojo.local.config.json を主の作業ツリーのファイルの上に重ねて読む。環境変数 SPECDOJO_LOCAL_CONFIG を最優先とし、runner のタスク用 worktree は今のまま守る。あわせて、端末ごとに主に扱う project を本体に置けるよう規範を直す

## 2. 入力

- 利用者の判断（2026-12-05）: 手元の設定を worktree ごとに持てるようにする。担当は DEV、期限は 12/17
- きっかけ: 別の Windows の端末で、本体の作業ツリー（specdojo）を prj-0002 にし、prj-0001 を worktree（../specdojo-prj-0001）に置きたい。prj-0001 の共有の設定は prj-0002 の置き場を ../specdojo-prj-0002 と宣言しているので、その worktree では ../specdojo へ差し替えたいが、手元の設定は worktree のあいだで 1 つ（主の作業ツリーのもの）しか読まれず、主（prj-0002）で読むと「同じ名前の project がある」で止まる。オーケストレーターが一時的な worktree で確かめた（2026-12-05）
- 今の読み方（設定リファレンスの「読むファイルの順序」）: 主の作業ツリーではそのファイル、linked worktree では環境変数 `SPECDOJO_LOCAL_CONFIG` があればその絶対パス、無ければ主の作業ツリーのファイル。worktree の中の同じ名前のファイルは読まない。runner は worktree の子のプロセスへ主のファイルのパスを渡す
- 会話で決めた作りの案: (1) 環境変数 > その worktree のファイル > 主のファイルの順。(2) worktree のファイルは主のファイルの上に重ねる（差し替えたキーだけ上書き）。`sync_worktree_root` のような端末全体の設定は主に 1 つ。(3) runner は起動した作業ツリーで実際に効いている設定を環境変数で子へ渡し、agent がタスク用 worktree に置いたファイルは読まれない。保護された設定の検査は残す。(4) config show に読んだファイルと各キーの出どころを出す。(5) worktree にファイルが無ければ今と同じ
- PJR-5BPK で足した規範（git-branching-standard の「project ごとの常設の作業ツリー」）は「最初の project は本体の作業ツリーを使う」と書いている。これを「その端末で主に扱う project」に直すことを、この項目で行う（利用者の依頼、2026-12-05）

## 3. 完了条件

- 手元の設定の読み込み（`src/shared/local-config.ts` など）を、環境変数 `SPECDOJO_LOCAL_CONFIG` > その linked worktree の `.specdojo/specdojo.local.config.json` > 主の作業ツリーのファイルの順にする。worktree のファイルは主のファイルの上に重ね、差し替えたキーだけを上書きする。`sync_worktree_root` を worktree のファイルに書いた場合の扱い（許すか、主だけにするか）を決め、理由を個票の対応結果に書く。
- runner が作るタスク用の worktree では、起動した作業ツリーで実際に効いている設定を環境変数で子のプロセスへ渡し、タスク用 worktree の中に置かれたファイルは読まない。保護された設定の検査（統合の前）は変えない。
- `config show` に、読んだファイル（主・worktree・環境変数）と、差し替えた各キーの出どころを表示する。
- worktree にファイルが無い場合の動きと出力は今と同じにする。
- テストで、主だけ・worktree の重ね・環境変数の優先・タスク用 worktree に置いたファイルが読まれないこと・主（prj-0002 のように別の project を定義する設定）と worktree（prj-0001）で別の `external_projects.<alias>.path` を持てることを確かめる。実際の Git の worktree を作る場合は統合テストにする。
- 設定リファレンス（`specdojo.local.config.json` の節と「読むファイルの順序」）を直す。`git-branching-standard` の「project ごとの常設の作業ツリー」と `branch-workflow-guide` の「複数projectを並行する」を、「その端末で主に扱う project を本体の作業ツリーに置き、ほかを `../<repo>-<project-id>` の worktree に置く。置き場が既定と違う worktree では、その worktree の手元の設定で `external_projects` の `path` を差し替える」に直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                               | 担当 | 状態 | メモ                                                                                              |
| --- | ---------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------- |
| 1   | 手元の設定の重ね合わせ読み込みと runner のタスク用 worktree 連携を実装する         | DEV  | done | 環境変数 > linked worktree > 主の作業ツリーの順にし、タスク用 worktree へは起動元の有効設定を渡す |
| 2   | `config show` に読んだファイルと差し替えた各キーの出どころを表示する               | DEV  | done | `(main)` / `(worktree)` / `(env)` と `local: <origin>` を表示し、worktree に無い場合は従来どおり  |
| 3   | 単体テスト・実 Git worktree 統合テストを追加・更新する                             | DEV  | done | 主だけ・worktree 重ね・環境変数優先・タスク用 worktree 非読込・別 project 間の差し替えを検証      |
| 4   | 設定リファレンス・Git ブランチ運用標準・ブランチワークフローガイドと個票を更新する | DEV  | done | 端末で主に扱う project を本体に置く規範と worktree ごとの `external_projects` 差し替えを明記      |

## 5. 対応結果

- 実施内容・成果物:
  - `src/shared/local-config.ts`・`src/shared/specdojo-config.ts`・`packages/docs-site/.vitepress/product-repos.ts`・`packages/docs-site/.vitepress/external-links.ts`: 手元の設定（`.specdojo/specdojo.local.config.json`）の優先順位を、環境変数 `SPECDOJO_LOCAL_CONFIG` > その linked worktree のファイル > 主の作業ツリーのファイルの順に変更した。環境変数が無い linked worktree では主の作業ツリーのファイルの上にその worktree のファイルを重ね、指定されたキー（`repos`・`external_projects`・`references`）だけを上書きする。
  - `sync_worktree_root` を linked worktree のファイルに書いた場合の扱いと理由: 主の作業ツリーの `.specdojo/specdojo.local.config.json`（および `SPECDOJO_LOCAL_CONFIG`）だけで受け付け、linked worktree のファイルに書いた場合はエラーにして拒否する（主の作業ツリーの値は linked worktree へそのまま引き継ぐ）。同期ブランチの専用 worktree とロックは Git 共通ディレクトリ単位でリポジトリ全体で 1 つ共有され、高速なファイルシステムの置き場は作業ツリーごとではなく端末全体で決まるため、worktree ごとに別の `sync_worktree_root` を許すと主と worktree の間で `register branch-push` などが参照する設定上の置き場が食い違うためである。
  - `src/exec/worktree.ts`・`src/exec/worktree-ops-lifecycle.ts`・`src/exec/worktree-yaml-pages.ts`・`src/exec/run/agent.ts`・`src/exec/run/agent-pipeline.ts`・`src/exec/worktree-command.ts`・`src/exec/run/job.ts`: runner が作るタスク用の worktree の子プロセスには、起動した作業ツリーで実際に効いている設定ファイル群（無い場合は `none`）を `SPECDOJO_LOCAL_CONFIG` で渡し、タスク用 worktree の中に置かれた `.specdojo/specdojo.local.config.json` を読まないようにした。統合前の保護された設定の検査（`src/exec/agent-protected-config.ts`）は変更していない。
  - `src/shared/local-config.ts`（`formatConfigShow`・`formatLocalConfigLines`）: worktree のファイルを読んだ場合または `SPECDOJO_LOCAL_CONFIG` を使った場合に、読んだファイルへ `(main)`・`(worktree)`・`(env)` を付け、差し替えた各キーの出どころを `local: main`・`local: worktree`・`local: env` として表示するようにした。主の作業ツリー、および worktree にファイルが無く環境変数も無い場合の動きと出力は従来どおり維持した。
  - `tests/src/shared/local-config.test.ts`・`tests/src/shared/local-config.integration.test.ts`・`tests/src/shared/reference-directories.test.ts`・`tests/packages/docs-site/product-repos.test.ts`: 主だけ、worktree の重ね合わせ、`SPECDOJO_LOCAL_CONFIG` の優先、タスク用 worktree に置いたファイルが読まれないこと（起動元の設定有無および常設 worktree からの起動を含む）、主（`prj-0002`）と worktree（`prj-0001`）で別の `external_projects.<alias>.path` を持てることを単体テストおよび実 Git worktree の統合テストで検証した。
  - `docs/ja/specdojo/references/specdojo-config-reference.md`・`docs/ja/specdojo/standards/git-branching-standard.md`・`docs/ja/specdojo/guides/branch-workflow-guide.md`: 設定リファレンスの読むファイルの順序・`sync_worktree_root` の制約・`config show` の出どころ表示を更新し、Git ブランチ運用標準の「project ごとの常設の作業ツリー」とブランチワークフローガイドの「複数projectを並行する」を、その端末で主に扱う project を本体に置き、置き場が既定と違う worktree では手元の設定で `external_projects` の `path` を差し替える記述に改めた。
- 残課題: なし。

### CHANGELOG に書く事項

- 区分: `追加`
  - 文案: linked worktree ごとに手元の設定（`.specdojo/specdojo.local.config.json`）を置けるようにしました。環境変数 `SPECDOJO_LOCAL_CONFIG` を最優先とし、無ければ主の作業ツリーのファイルの上にその worktree のファイルを重ねて差し替えたキーだけを上書きします（端末全体で共有する `sync_worktree_root` は主の作業ツリーのファイルだけ）。runner のタスク用 worktree には起動元の有効な設定を環境変数で渡してタスク内のファイルを読まず、`config show` には読んだファイルと各キーの出どころを表示します（PJR-QX7H）。
- 区分: `型と文書`
  - 文案: `git-branching-standard` と `branch-workflow-guide` の project ごとの常設の作業ツリーの規範を、その端末で主に扱う project を本体の作業ツリーに置き、置き場が既定と違う worktree ではその worktree の手元の設定で `external_projects` の `path` を差し替える形に改めました（PJR-QX7H）。

## 6. 関連ドキュメント

- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
- [[specdojo:branch-workflow-guide|ブランチワークフローガイド]]
- [[prj-0001:pjr-5bpk-project-worktree-placement|PJR-5BPK project ごとの常設の作業ツリーの置き場を規範とガイドに書く]]
- [[prj-0001:pjr-nc9r-local-config-override|PJR-NC9R git で管理しないローカル用の設定（specdojo.local.config.json）で、環境ごとのリポジトリを上書きできるようにする]]
