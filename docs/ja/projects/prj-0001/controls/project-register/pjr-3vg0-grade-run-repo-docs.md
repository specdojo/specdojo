---
specdojo:
  id: prj-0001:pjr-3vg0-grade-run-repo-docs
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
  registered_at: "2026-12-08T04:31:19Z"
  due_on: "2026-12-09"
  completed_at: "2026-12-08T09:08:12Z"
  conclusion: grade run が ../`<repo の path>`/... の形を worktree の中でも repos のリポジトリの文書として解決し、評価者の agent の起動に repos の root を読み取り専用で足す（claude は --add-dir と Edit の拒否、copilot・opencode も同様、codex・antigravity は足さない）ようにした。grade list の出力の形は変えない
  derived_from:
    - PJR-S3PZ
---

# PJR-3VG0 分けた後の grade run で cli の文書を評価できるようにする

## 1. 概要

S3PZ の分けた下書き（staging11、手元だけ）で `grade run` を試したときに見つかった不具合 2 つ。

1. `grade list --target kata` は `cli` の文書を `../specdojo-cli/docs/...` の形で出し、grade-kata の Job はそれを `grade run --path` に渡す。`grade run` は worktree で評価するため、worktree から見ると `../specdojo-cli` は外になり、「Path is outside repository or declared project.repos」（`src/grade/targets.ts:417`）で止まる。`--path cli:docs/...` の形なら解決する。
2. `cli:` の形で流すと評価の段まで進むが、評価者（claude、`opus-review-executor`）の出力に観点の印が無く「No VIEWPOINT markers found in executor analysis」で失敗した。評価する文書は project の worktree の外（`../../specdojo-cli/...`）にあり、`exec run` のように `cli` の worktree を隣に作らないため、評価者が文書を読めていないと見られる（下書きの置き場が claude の信頼済みのディレクトリでなく、`.claude/settings.json` の許可も無視された）。

## 2. 入力

- S3PZ の分けた下書き（staging11）の grade run で見つけた。利用者の『お願いします』（12/8）の段取り（直した下書きで grade run を 1 回流す）の中で、移す前に直す項目として起票した

## 3. 完了条件

1. `grade run --path` が、`grade list` の出す形（作業ディレクトリからの `../<repo の path>/...`）を、worktree で評価するときも `repos` の宣言のリポジトリの文書として解決する。あわせて、`grade list` が `cli:` の形で出すかどうかを決め、決めたことと理由を対応結果に書く（Job が `grade list` の出力を `grade run` へ渡す流れが通ればよい）。
2. 評価者の agent が、`repos` のリポジトリにある評価対象の文書と、その依存の文書を読める。`exec run` と同じく隣に読み取り用の worktree を作るか、agent の起動に読む範囲を足すか（claude の `--add-dir` など、provider ごとの方法）を選び、理由を対応結果に書く。評価者が書き込めるのは今までどおり評価の結果だけにする。
3. 一時ディレクトリに project と `cli` の 2 つのリポジトリを作るテストで、`../<repo>` の形と `<repo>:` の形の両方の `--path` が worktree の評価で解決されることを確かめる。agent を起動する部分は、起動の引数（読む範囲）が組み立てられることを確かめる。
4. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` が通る。`npm test` の全件は親の検証で確かめる。統合の後、オーケストレーターが分けた下書きで、`cli` の kata の文書 1 件の `grade run` が評価の結果を `grade/results/cli/` に書くまで通ることを確かめる。

## 4. 作業内容

| No  | 作業                                                                                                               | 担当               | 状態 | メモ                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------ | ------------------ | ---- | ---------------------------------------------------------------------------- |
| 1   | `grade run --path` が worktree の中でも `../<repo の path>/...` を `repos` の文書として解決する                    | DEV                | done | `src/grade/targets.ts` の `resolveSafeMarkdownPath`                          |
| 2   | 評価者の agent に `repos` のリポジトリを読み取り専用で渡す                                                         | DEV                | done | `src/exec/agent-read-roots.ts`・`src/exec/agent-plan.ts`・`src/grade/run.ts` |
| 3   | 2 つのリポジトリと linked worktree を一時ディレクトリに作るテストを足す                                            | DEV                | done | `tests/src/grade/repo-worktree-paths.test.ts`（12 件が通る）                 |
| 4   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm test` の確認                                     | 親の runner        | open | executor の sandbox では流さない。親の検証の結果を正とする                   |
| 5   | 分けた下書きで `cli` の kata の文書 1 件の `grade run` を流し、`grade/results/cli/` に結果が書かれることを確かめる | オーケストレーター | open | 統合の後に行う。agent の起動と利用枠を使うため executor は行わない           |

## 5. 対応結果

- パスの解決: `resolveSafeMarkdownPath` は、相対パスがリポジトリの root とどの `repos` の root の外にも出るとき、本体の checkout（`repositoryIdentityRoot`）からの相対パスとして読み直す。宣言された `repos[].path` の下にあれば、worktree の中で解決する `repos` の root（`resolveRepoRoot`）へ置き換える。どの `repos` にも当たらないパスは、今までどおり「Path is outside repository or declared project.repos」で止まる。`cli:` の形は今までどおり解決する。
- `grade list` の出力の形: `../<repo の path>/...` のままにし、`cli:` の形には変えない。理由は次のとおり。`grade run` が worktree の中でもこの形を解決するようになり、Job が `grade list` の出力を `grade run` へ渡す流れはそのまま通る。出力の形を変えると、`grade list` の出力を使う Job やスクリプト、実行の状態に残るパスの形が変わる。`cli:` の形は `--path` で今までどおり受け付ける。
- 評価者の読む範囲: 隣に読み取り用の worktree を作らず、agent の起動に読む範囲を足す方式を選んだ。理由は次のとおり。`grade run` は本体の checkout にある作業中の文書（分けた下書きなど）を評価する。隣に worktree を作ると、commit 済みの状態を評価することになり、ブランチの選び方と後始末も増える。また、評価者が書く先は project の worktree の評価の結果だけなので、ほかのリポジトリは読めれば足りる。
- 読む範囲の渡し方: `grade run` は、存在する `repos` の root で作業ツリーの外にあるもの（`gradeAgentReadRoots`）を `executePlan` の `readRoots` に渡す。`runAgentPlan` は `withAgentReadOnlyRoots` で起動のコマンドへ足す。provider ごとの方法は次のとおり。
  - claude: `--add-dir <root>` と `--disallowedTools 'Edit(/<root>/**)'` を足す。
  - copilot: `--add-dir <root>` と `--deny-tool 'write(<root>/**)'` を足す。
  - opencode: `OPENCODE_CONFIG_CONTENT` で `external_directory` を許し、`edit` を拒む。
  - codex・antigravity: 何も足さない。codex の workspace-write はもともと外を読める。どちらも `--add-dir` を足すと書き込みまで許すため使わない。
- 評価者が書き込めるのは、今までどおり評価の結果だけにした。`repos` の root には、読み取りだけを許すか、引数を何も足さない。
- テスト: `tests/src/grade/repo-worktree-paths.test.ts`。一時ディレクトリに project の本体の checkout、`specdojo-cli`、linked worktree（`.git` ファイルで本体を指す）を作る。worktree から次を確かめる。
  - `../specdojo-cli/...` の形と `cli:` の形の両方が `cli` の文書へ解決される。
  - 宣言の無いパスは拒まれる。
  - `grade run` が `readRoots` に `cli` の root を渡し、結果を `execution/grade/results/cli/` に書く。
  - provider ごとの起動の引数が組み立てられる。
- 確認済み: 変更したファイルで `prettier --check` と `eslint` を流し、エラーは無い。`run.ts` の `max-lines-per-function` の warn は前からある。`tsc --noEmit -p tsconfig.test.json` も通った。`npx vitest run tests/src/grade` は 259 件が通った。
- 残課題:
  - `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm test` は親の検証で確かめる。
  - 分けた下書きで `cli` の kata の文書 1 件を `grade run` し、評価の結果が `grade/results/cli/` に書かれることは、統合の後にオーケストレーターが確かめる。
  - _ASSUMPTION_: 起票時の「`.claude/settings.json` の許可も無視された」は、文書が作業ディレクトリの外にあったためと見ている。`--add-dir` で読めるようになるかは、この確認で決まる。

## 6. 関連ドキュメント

- 派生元: PJR-S3PZ（`derived_from`）
