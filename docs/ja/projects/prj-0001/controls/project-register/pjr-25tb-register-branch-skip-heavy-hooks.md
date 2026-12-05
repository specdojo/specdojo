---
specdojo:
  id: prj-0001:pjr-25tb-register-branch-skip-heavy-hooks
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T05:28:19Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-03T13:27:24Z"
  conclusion: 専用ブランチ（project/*/sync/*）の commit で index-build・register-build・catalog-validate を飛ばす。反映は 2026-11-29 の def5fc55eb で済んでいた。lefthook dump で専用ブランチの worktree に skip の ref が効いていること、記帳 1 件（close）が全体で 9.3 秒で終わることを確かめた（PJR-4EFH では hook だけで 11.7〜16.3 秒）
  derived_from:
    - PJR-4EFH
---

# PJR-25TB 登録簿の専用ブランチの commit で、全体を作り直す hook を飛ばす

## 1. 概要

専用ブランチの commit では index-build・register-build・catalog-validate を飛ばし、記帳 1 件の時間を減らす

## 2. 入力

- indie の承認（2026-11-29）: PJR-4EFH の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-4EFH の案 1 の `lefthook.yml` の変更の全文の案を、個票の対応結果と報告の `handoff` に書く。`lefthook.yml` は保護された設定のため executor は変えない。反映は indie の承認のもとオーケストレーターが行う。
- 飛ばす条件（専用ブランチの名前、または個票とイベントだけの commit）と、飛ばしても検査が抜けない理由（CLI が commit の前に作り直しと検査を済ませていること）を書く。
- 反映した後に、記帳 1 件の時間をオーケストレーターが測り直す手順を書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                        | 担当         | 状態 | メモ                                                                                |
| --- | ------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------- |
| 1   | `lefthook.yml` の変更案の全文を書く         | DEV          | done | 対応結果「変更案の全文」。保護された設定のため反映しない                            |
| 2   | 飛ばす条件と、検査が抜けない理由を書く      | DEV          | done | 対応結果「飛ばす条件と検査が抜けない理由」                                          |
| 3   | 反映後に記帳 1 件の時間を測り直す手順を書く | DEV          | done | 対応結果「反映後の測り直しの手順」                                                  |
| 4   | `lefthook.yml` へ反映する                   | orchestrator | open | executor は保護された設定を変えない。indie の承認のもとオーケストレーターが反映する |

## 5. 対応結果

### 5.1. 決めたこと

- 飛ばす条件は、専用ブランチの名前（`ref`）にする。個票とイベントだけの commit を見分ける方法は、`skip` に staged の内容を見る条件が無く、`glob` で外すと、専用ブランチではない develop の commit まで飛ばしてしまうため採らない。
- 名前は `project/*/sync/*` とする。専用ブランチは `project/<id>/sync/` の下に作られ、種類は `register` と `exec-events` の 2 つ（`SYNC_BRANCH_KINDS`）。どちらも個票・イベント・実行記録だけを commit する。
- 飛ばすのは `index-build`・`register-build`・`catalog-validate` の 3 つだけにする。`markdown`・`evidence-secret-scan`・`commit-msg` は 1 秒未満なので残す。
- `register-build` と `catalog-build` は、生成物（gitignore 済み）を作り直すだけで commit に入らない。`catalog-build` は個票を対象にしないので、そのままにする。
- 反映は executor が行わず、変更案だけを書く。

### 5.2. 変更案の全文

`lefthook.yml` の `pre-commit.commands` の次の 3 つに `skip` を足す。ほかの行は変えない。

```yaml
register-build:
  glob: "docs/**/project-register/*.md"
  # 専用ブランチでは CLI が commit の前に作り直しを済ませている（PJR-25TB）。
  skip:
    - ref: project/*/sync/*
  run: npx tsx src/specdojo.ts register build

catalog-validate:
  glob: "docs/ja/projects/**"
  # 専用ブランチでは CLI が commit の前に個票とイベントを検証している（PJR-25TB）。
  skip:
    - ref: project/*/sync/*
  run: node --import tsx tools/catalog-validate-if-configured.mjs

index-build:
  glob: "docs/**"
  # 専用ブランチは索引を使わない（PJR-25TB）。
  # doc-index.json も gitignore 済みの生成物。再生成のみ行い commit に含めない。
  skip:
    - ref: project/*/sync/*
  run: npx tsx src/specdojo.ts index build
```

差分の要点は、3 つのコマンドそれぞれに `skip` の 3 行（コメントを除く 2 行）が増えることだけである。lefthook の `ref` は現在のブランチ名を glob で照合する。

反映前に確かめること。

- 使っている lefthook の版で `skip` の `ref` の glob が使えること（`npx lefthook version`）。
- 専用ブランチの worktree がブランチを checkout していること（detached HEAD だと `ref` が一致しない）。

### 5.3. 飛ばす条件と検査が抜けない理由

飛ばす条件は、commit するブランチ名が `project/*/sync/*` に一致することである。develop・feature・exec のブランチでは今のまま 3 つとも流れる。

検査が抜けない理由は次のとおり。

- 専用ブランチの commit は `register add` / `update` / `close` などの `--commit` だけが作る。CLI は commit の前に `rebuildRegisterViews` で個票・`derived_from`・依存・イベントを検証し、生成物を作り直す。`register-build` の hook はこの繰り返しになる。
- `catalog-validate` が見る個票とイベントは、同じ CLI の検証が済んでいる。専用ブランチでは catalog の定義（`dct-*.yaml`）を変えない。
- `index-build` が作る索引は gitignore 済みで、専用ブランチの commit に含まれず、専用ブランチでは使わない。
- 専用ブランチの内容は、`register branch-merge` などで develop へ統合するときに、develop 側の hook（飛ばさない）が改めて検査する。
- 3 つを飛ばしても、`markdown`（prettier と markdownlint）、`evidence-secret-scan`（認証情報の検査）、`commit-msg` は専用ブランチでも流れる。

残る危険は、CLI を通さず専用ブランチで手で commit した場合に、catalog の検査が抜けることである。統合時の develop 側の hook が拾うので、許容する。

### 5.4. 反映後の測り直しの手順

オーケストレーターが、`lefthook.yml` を反映した後に、ホストの側で本体リポジトリ（develop）から流す。比較は PJR-4EFH の結果（hook の全体 11.7〜16.3 s）に対して行う。

1. 反映前の時間を、PJR-4EFH の「通しの測り直し」と同じ 3 コマンド（add・update・reject）で 1 回測る。
2. `lefthook.yml` を反映して develop へ commit する。
3. 同じ 3 コマンドをもう一度測る。測定用の項目は reject で片づける。

```sh
GIT_TRACE2_PERF=/tmp/pjr25tb-add.trace time npx specdojo register add --project prj-0001 --type todo --title "PJR-25TB の測定用の項目" --commit
GIT_TRACE2_PERF=/tmp/pjr25tb-update.trace time npx specdojo register update --project prj-0001 --id PJR-XXXX --priority low --commit
GIT_TRACE2_PERF=/tmp/pjr25tb-reject.trace time npx specdojo register reject --project prj-0001 --id PJR-XXXX --conclusion "PJR-25TB の測定が済んだため" --commit
```

確かめること。

- 専用ブランチの commit の出力に、lefthook の `index-build`・`register-build`・`catalog-validate` が `skip` と出る。
- 1 件の所要時間が、反映前より 11〜16 s 短くなる（見込み）。差が小さければ `GIT_TRACE2_PERF` から hook の時間を見る。
- develop の commit では 3 つが今までどおり流れる。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 行の文案: 登録簿の専用ブランチ（`project/*/sync/*`）の commit で、`index-build`・`register-build`・`catalog-validate` の hook を飛ばし、記帳 1 件の時間を減らした。

### 5.6. 残課題

- `lefthook.yml` への反映は、indie の承認のもと、オーケストレーターが行う。

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|登録簿運用ガイド]]: 専用ブランチと `--commit` の運用。
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]: 専用ブランチの位置づけ。
