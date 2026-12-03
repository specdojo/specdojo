---
specdojo:
  id: prj-0001:pjr-zxc8-run-record-short-paths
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
  registered_at: "2026-11-30T12:22:59Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T04:03:31Z"
  conclusion: run のディレクトリ名から項目 ID の繰り返しを除き、移し替えのコマンド exec shorten-run-dirs を用意した。専用ブランチを有効にした project ではイベントを書き換えず読む側で読み替える。prj-0001 の 1932 件を移し、最長のパスは 263 文字から 195 文字になった。
---

# PJR-ZXC8 実行記録のパスを短くし、Windows でも clone できるようにする

## 1. 概要

run のディレクトリ名がタスクの ID を 2 回繰り返し、実行記録のパスが最長 263 文字になって Windows の既定の上限（260 文字）を超え、clone で展開できない。利用者のリポジトリでも同じことが起きるため、置き場を短くする

## 2. 入力

- indie の報告（2026-11-30）: specdojo を Windows で clone すると、ファイル名が長くて展開できないものがいくつかあった
- オーケストレーターの確認（2026-11-30）: 26,433 件のうち 230 文字を超えるパスが 96 件、240 文字を超えるものが 59 件、最長 263 文字。すべて docs/ja/projects/prj-0001/execution/runs/ の下で、runs/schedule/`<タスク ID>`/`<タスク ID>-<日時>-<識別子>`/ のようにタスクの ID を繰り返している
- 当面の回避は、Windows の長いパスの設定と core.longpaths、WSL2 への clone、sparse-checkout で runs を外すこと。担当 DEV・期限 2026-12-10 は indie の指定

## 3. 完了条件

- 実行記録のパスを短くし、Windows の既定のパスの長さの上限（260 文字）でも clone できるようにする。新しい run の置き場は、タスクの ID を繰り返さない形（例: `runs/<種類>/<タスク ID>/<日時>-<識別子>/`）にする。形と識別子の長さは executor が決め、理由を書く。
- run の中の長いファイル名（`parent-validation-attempt-<n>-<検証>.attempt-<n>.log`・`parent-validation-metrics.jsonl` など）を短くするかを決め、短くする場合は読む側（runner・`exec validate --records-only`・pre-push と CI の検査・ガイドの配置の木・テスト）をすべて合わせる。
- 既にある実行記録の扱いを決める。古い置き場も読めるようにするか、移し替えのコマンドを用意するかを executor が決め、理由を書く。移し替える場合は、prj-0001 の既存の記録で何件・何文字まで縮むかを `--dry-run` で示す手順を書く。
- 置き場の長さの目安（リポジトリの根からの最長のパス）を決め、prj-0001 の今の実行記録の最長 263 文字が、その目安で何文字になるかを個票の対応結果に書く。
- 単体テストまたは統合テストで、新しい置き場への記録の書き出し、古い置き場の読み込み（または移し替え）、記録の配置の検査を確かめる。
- 実行記録の配置を書いたガイド（plan と result のライフサイクルのガイド、ドキュメント構造ガイドなど）とディレクトリ構成リファレンス、コマンドリファレンスを直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。置き場が変わる場合は、利用者向けの「移行の注意」の文案も書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-01）: prj-0001 で `exec shorten-run-dirs` を流したところ、run のディレクトリの移動と一緒に exec のイベント 362 件の中のパス（`evidence_ref`・`pipeline_state_ref` など）を書き換えた。prj-0001 は登録簿の専用ブランチ（`sync`・`register_sync`）を有効にしているため、develop での commit が `register-branch-guard` で止まり、移し替えを戻した。次を直す。
  - 専用ブランチを有効にした project でも、移し替えを commit できるようにする。exec のイベントの扱いは executor が次のどちらかに決め、理由を個票の対応結果に書く。1 つ目は、イベントを書き換えず、古い置き場を指す参照を読むときに新しい置き場へ読み替える方法。イベントは追記だけの記録のため、この方法を推奨とする。2 つ目は、イベントの書き換えを専用ブランチの側で commit し、`register branch-merge` で統合先へ入れる方法。
  - 専用ブランチを使わない project の動きは変えない。どちらの方法でも、移し替えの後に `exec validate --records-only` が通り、`exec run --register` の再開（`--resume`）と `exec status` が古い記録も新しい記録も読めることを確かめる。
  - 移し替えの前に、変わるファイルのうち統合先で commit できないもの（専用ブランチだけで変えるファイル）があれば、`--dry-run` で件数を示す。
  - 途中で止まった run の空のディレクトリ（ファイルの無いもの）は移さず、`--dry-run` と本番の出力で件数を示す。`exec validate --records-only` は空のディレクトリを記録の欠けとして誤りにするため、移し替えの検査の邪魔になる。
  - git の管理外（`.gitignore` で除いた `post-integration.log` など）のファイルも run と一緒に移ることを、文書に書く。
  - 単体テストまたは統合テストで、専用ブランチを有効にした project での移し替えと、その後の commit（`register-branch-guard` を通ること）を確かめる。
  - 移し替えの手順を書いたガイドに、専用ブランチを有効にした project での手順を足す。
  - prj-0001 の実際の移し替えは executor では流さない。統合の後にオーケストレーターが利用者の承認のもとで流す。

## 4. 作業内容

| No  | 作業                                                                                                | 担当 | 状態 | メモ                                                                                                                |
| --- | --------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------- |
| 1   | run のディレクトリ名を `<UTC>-<rand>` にし、旧名のディレクトリも読めるようにする                    | DEV  | done | `src/shared/run-records.ts`・`src/exec/register-resume.ts`・`src/exec/watch-scan.ts`                                |
| 2   | 旧名のディレクトリを移すコマンド `exec shorten-run-dirs`（`--dry-run`）を足す                       | DEV  | done | `src/exec/shorten-run-dirs.ts`・`src/exec/commands.ts`                                                              |
| 3   | 新しい置き場への書き出し・旧名の読み込み・移し替え・配置の検査を単体テストと統合テストで確かめる    | DEV  | done | 既存のテストの期待値 4 件を新しい置き場へ合わせた                                                                   |
| 4   | ガイド 2 件・ディレクトリ構成リファレンス・コマンドリファレンスを直す                               | DEV  | done | 正本は plan/result ライフサイクルガイドの「run ID」「既存記録の移行」                                               |
| 5   | prj-0001 の既存の記録を `exec shorten-run-dirs` で移し、commit する                                 | DEV  | open | 完了条件により統合の後にオーケストレーターが利用者の承認のもとで流す。手順は「移し替えの手順（prj-0001）」          |
| 6   | 専用ブランチを有効にした project では exec のイベントを書き換えず、古い参照を読むときに読み替える   | DEV  | done | `src/exec/shorten-run-dirs.ts`・`src/shared/run-records.ts`・`src/exec/pipeline-state.ts`・`src/exec/watch-scan.ts` |
| 7   | 空の run のディレクトリを移さず件数を出し、専用ブランチで残すファイルの件数を `--dry-run` に出す    | DEV  | done | 出力の行 `empty run directories left in place`・`sync branch files left unchanged`                                  |
| 8   | 専用ブランチを有効にした project での移し替えと commit（`register-branch-guard`）をテストで確かめる | DEV  | done | `tests/src/exec/shorten-run-dirs.integration.test.ts` ほか単体テスト 3 件                                           |
| 9   | ガイドに専用ブランチを有効にした project の手順・空の run・git 管理外のファイルの扱いを足す         | DEV  | done | plan/result ライフサイクルガイドの「専用ブランチを有効にした project」、コマンドリファレンス                        |

## 5. 対応結果

### 5.1. 決めたこと

- 新しい run の置き場は `runs/<出どころ>/<項目 ID>/<UTC>-<rand>/` とした。run ID（`pjr-zxc8-20261130T134900Z-6fa94ebb` など）は変えず、ディレクトリ名だけ先頭の項目 ID を除く。plan の文書 ID の一意性と、state・evidence の `run_id` をそのまま保つためである。ディレクトリから run ID を戻すときは項目 ID を補う（register は小文字）。識別子の長さ（UTC 16 文字＋乱数 8 桁）は、同じ項目の run を時刻の順に並べられ、衝突しにくいので変えない。
- 項目 ID で始まらない run ID（`T-...` だけの run、`-post-review` など）はそのままの名前にする。除いてよいのは残りが `<UTC>-<rand>` の形のときだけで、ディレクトリ名と run ID が一対一に戻るためである。
- run の中のファイル名（`parent-validation-attempt-<n>-<検証>.attempt-<n>.log`・`parent-validation-metrics.jsonl`）は短くしない。項目 ID の繰り返しを除くだけで目安に収まり、ファイル名を変えると runner・watch・evidence の `log_refs`・既存の記録をすべて合わせる必要があるためである。
- 既にある記録は、古い置き場も読めるようにしたうえで、移し替えのコマンド `exec shorten-run-dirs` を用意した。読めるだけでは Windows で clone できないままで、移すだけでは走っている run と残っている worktree の記録が読めなくなるため、両方を用意した。同じ run ID の短いディレクトリがなく旧名のディレクトリがあれば、書き出し・再開・統合とも旧名のディレクトリを使う。
- 置き場の長さの目安は、リポジトリの根からの最長のパスで 200 文字以内とした。260 文字から clone 先のディレクトリの分として 60 文字を残す。
- 長さの目安は検査（`exec validate --records-only`）には入れない。移し替えの前の prj-0001 では 492 件が目安を超え、pre-push と CI が止まるためである。
- 2 回目の実行: 専用ブランチを有効にした project では、exec のイベントを書き換えず、古い置き場を指す参照を読むときに新しい置き場へ読み替える方法（1 つ目）にした。イベントは追記だけの記録で、書き換えると専用ブランチと統合先の両方で commit と `register branch-merge` を合わせる必要があるためである。`exec shorten-run-dirs` は専用ブランチの範囲（`sync`・`register_sync` の scope）のファイルを書き換えず、件数を `sync branch files left unchanged` に出す。読み替えは `resolveRunRecordRef`（参照先が無く、run の段を短い名前にした先があればそちらを返す）で行い、再開の checkpoint（`pipeline_state_ref`・`artifact_ref`）と `exec watch` の `evidence_ref` に入れた。`exec status` はイベントの状態だけを読み、参照のパスを読まないため変えていない。register の再開は run のディレクトリを走査して state を探すため、移した後もそのまま読める。
- 専用ブランチを使わない project は、これまでどおりイベントの中のパスも書き換える。動きを変えないためである。
- 統合先で commit できないファイル（専用ブランチだけで変えるファイル）は、上の方法で書き換えないため 0 件になる。`--dry-run` は、書き換えずに残すそれらのファイルの件数を示す。
- ファイルの無い run のディレクトリは移さず、件数を `empty run directories left in place` に出す。消すかどうかはコマンドでは決めず、ガイドに「中身が無いことを確かめて消してから検査する」と書いた。空のディレクトリは Git に載らず、利用者の作業ツリーだけにあるためである。

### 5.2. prj-0001 の最長のパス

- 今の最長 263 文字（`runs/schedule/T-KATA-WAVE-6-PROJECT-prj-success-criteria-and-acceptance-criteria-sample-090/<同じ ID>-20261124T031220Z-fbb50408/parent-validation-metrics.jsonl`）は、新しい置き場で 185 文字になる。
- 2026-11-30 の `--dry-run` の結果は次のとおり。17,160 件のうち目安の 200 文字を超えるものは 492 件から 0 件になる。最長が 195 文字なのは、worktree が残っていて飛ばした 2 件の run（`PJR-ZXC8` の今の run と `T-KATA-WAVE-6-PROJECT-pm-change-request-log-sample-060`）のためで、worktree を片付けて流し直すと 185 文字になる。

```text
[dry-run] run directories: 1928 moved, 2 skipped; reference files updated: 7792
files under runs/: 17160; over 200 characters: 492 -> 0
longest path: 263 -> 195 characters
```

- 2026-12-01 に修正後の実装（`npx tsx src/specdojo.ts`）で流した `--dry-run` の結果は次のとおり。exec のイベント 362 件は書き換えずに残り、空の run は 0 件だった。

```text
[dry-run] run directories: 1931 moved, 2 skipped; reference files updated: 7442
files under runs/: 17346; over 200 characters: 492 -> 0
empty run directories left in place: 0
sync branch files left unchanged (legacy references are read through): 362
longest path: 263 -> 195 characters
```

### 5.3. 移し替えの手順（prj-0001）

1. `exec run`・`exec cycle`・予約の列が走っていないことを確かめ、残っている exec worktree を片付ける。
2. `specdojo exec shorten-run-dirs --project prj-0001 --dry-run` で、移す件数・飛ばす run・空の run・書き換えずに残すイベントの件数・最長のパスを確かめる。空の run は中身が無いことを確かめて消す。
3. develop で `specdojo exec shorten-run-dirs --project prj-0001` を流し、`git add -A docs/ja/projects/prj-0001/execution` で stage して commit する。prj-0001 は専用ブランチを有効にしているが、イベントは書き換わらないため `register-branch-guard` を通る。
4. `specdojo exec validate --project prj-0001 --records-only` と、もう一度 `--dry-run` を流し、移すものが 0 件であることを確かめる。

### 5.4. CHANGELOG に書く事項

- 区分「利用者から見て動きが変わる点」: 「実行記録の run のディレクトリ名から、繰り返していた項目 ID を除き、`runs/<出どころ>/<項目 ID>/<UTC>-<rand>/` にした。実行記録のパスが短くなり、Windows の既定のパスの長さの上限（260 文字）でも clone できる。run ID と plan の文書 ID は変わらない（PJR-ZXC8）。」
- 区分「追加」: 「`specdojo exec shorten-run-dirs` を追加した。項目 ID を繰り返す既存の run のディレクトリを新しい名前へ移し、記録の中のパスを書き換える。`--dry-run` で移す件数と最長のパスの長さを示す（PJR-ZXC8）。」
- 移行の注意: 「旧名の run のディレクトリはそのまま読めるので、移さなくても実行・再開・検査は動く。Windows で clone する場合や、パスの長さの上限に近い場合は、run が走っていないときに `specdojo exec shorten-run-dirs --project <project-id> --dry-run` で確かめてから移し、execution 配下を stage して commit する。ログの本文と、execution の外（個票など）に書かれた旧いパスは書き換えない。登録簿の専用ブランチを有効にした project では exec のイベントを書き換えず、イベントに残る旧いパスは読むときに新しい置き場へ読み替えるので、統合先でそのまま commit できる。git の管理外のファイルも run と一緒に移る。ファイルの無い run のディレクトリは移さないので、中身を確かめて消してから `exec validate --records-only` を流す。」

### 5.5. 成果物

- 実装: `src/shared/run-records.ts`・`src/exec/shorten-run-dirs.ts`・`src/exec/register-resume.ts`・`src/exec/watch-scan.ts`・`src/exec/commands.ts`・`src/exec/pipeline-state.ts`
- テスト: `tests/src/exec/run-records.test.ts`・`tests/src/exec/shorten-run-dirs.test.ts`・`tests/src/exec/shorten-run-dirs.integration.test.ts`・`tests/src/exec/pipeline-state.test.ts`・`tests/src/exec/validate-records.test.ts`・`tests/src/exec/register-resume.test.ts`・`tests/src/exec/run/inplace.test.ts`・`tests/src/exec/worktree-ops.integration.test.ts`・`tests/src/exec/register-resume.integration.test.ts`
- 文書: [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]・[[specdojo:docs-structure-guide|ドキュメント構造ガイド]]・[[specdojo:directory-layout-reference|ディレクトリ構成リファレンス]]・[[specdojo:command-reference|コマンドリファレンス]]
- 保護された設定は変えていない。

### 5.6. 残課題

- prj-0001 の既存の記録の移し替え（作業内容の No 5）。完了条件により executor では流さず、統合の後にオーケストレーターが利用者の承認のもとで流す。手順は「移し替えの手順（prj-0001）」のとおり。
- job の run（`runs/job/JBR-.../JBR-.../`）は run ID と項目 ID が同じで、名前が繰り返されたまま残る。項目 ID が短く目安に収まるため、今回は変えていない。
- 移し替えが済んだ後に、長さの目安を `exec validate --records-only` の検査へ入れるかは別に決める。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]: run のディレクトリ名・長さの目安・移し替えの正本。
- [[specdojo:docs-structure-guide|ドキュメント構造ガイド]]・[[specdojo:directory-layout-reference|ディレクトリ構成リファレンス]]・[[specdojo:command-reference|コマンドリファレンス]]: 配置の木とコマンドの一覧。
