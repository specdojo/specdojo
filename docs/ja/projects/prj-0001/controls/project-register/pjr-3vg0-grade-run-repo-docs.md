---
specdojo:
  id: prj-0001:pjr-3vg0-grade-run-repo-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T04:31:19Z"
  due_on: "2026-12-09"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
