---
specdojo:
  id: prj-0001:pjr-nn3c-cli-stability-labels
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
  registered_at: "2026-12-06T09:35:47Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-06T10:06:07Z"
  conclusion: 区分の正本を src/shared/command-stability.ts に置き、--help に [stable]・[experimental] を表示し、コマンドリファレンスに区分の表を足した。表と正本の一致をテストで確かめる。区分は PJR-9KF7 の案のまま入れ、確定は PJR-XFVY で行う。experimental を使っても警告は出さない
  derived_from:
    - PJR-XFVY
    - PJR-9KF7
---

# PJR-NN3C CLI のコマンドとオプションに stable と experimental の区分を表示する

## 1. 概要

PJR-XFVY の材料（PJR-9KF7）で見つかった v0.20.0 の前に足りない約束ごと: CLI のコマンドとオプションに stable と experimental の区分を表示する

## 2. 入力

- PJR-9KF7 の約束ごとの一覧で、形を確かめる手段か移行の道が足りないと分かった（2026-12-06）

## 3. 完了条件

- CLI のコマンドとオプションに安定（stable）か試し（experimental）かの区分を持たせ、`--help` とコマンドリファレンスに表示する仕組みを作る。区分の正本を 1 か所（コードまたは設定の表）に置き、リファレンスと `--help` が食い違わないことをテストで確かめる。
- 区分の初期値は PJR-9KF7 の対応結果の案（`init`・`update`・`build`・`register` など日常で使うものは stable、ほかは experimental）を使い、確定は PJR-XFVY で利用者が行う。個票の対応結果に、案のまま入れた区分の一覧を書く。
- experimental のコマンドを使ったときの知らせ方（出力に出すか、出さないか）を決め、理由を個票の対応結果に書く。
- `npm test` 相当（test-unit・test-integration・typecheck）は親の検証で確かめる。
- コマンドリファレンスを直し、CHANGELOG に書く事項を個票の対応結果に書く。

## 4. 作業内容

| No  | 作業                                                                     | 担当 | 状態 | メモ                                                         |
| --- | ------------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------ |
| 1   | 区分の正本 `src/shared/command-stability.ts` を作り、`--help` に印を出す | DEV  | done | `createProgram()`（`src/commands/cli-program.ts`）で適用     |
| 2   | コマンドリファレンスに区分の表（1.3.）を足す                             | DEV  | done | 正本との一致をテストで確認                                   |
| 3   | テスト `tests/src/shared/command-stability.test.ts` を足す               | DEV  | done | 全最上位コマンドの分類、表と正本の一致、help の印、重複なし  |
| 4   | 区分の一覧・知らせ方・CHANGELOG の事項を対応結果に書く                   | DEV  | done | 5. 参照                                                      |
| 5   | `npm test` 相当（test-unit・test-integration・typecheck）                | DEV  | open | 親の検証で確かめる。executor は対象のテストと typecheck のみ |

## 5. 対応結果

### 5.1. 実施内容

- 区分の正本を `src/shared/command-stability.ts` の `commandStability`（コマンドの経路 → `stable` / `experimental`）に置いた。サブコマンドは表にあればその区分、なければ親を引き継ぐ。オプションは属するコマンドと同じ区分とし、異なるものだけ `optionStability` に書く（現在は 0 件）。
- `specdojo.ts` の登録処理を `src/commands/cli-program.ts` の `createProgram()` へ移し、最後に `applyStabilityLabels` で説明の末尾へ `[stable]` / `[experimental]` を付ける。コマンド一覧と各コマンドの `--help` に出る。
- コマンドリファレンスに「安定度の区分」（1.3.）の表を足した。テストで、全最上位コマンド（hidden を含む）が分類済みであること、表と正本が一致すること、help に印が出ることを確かめる。

### 5.2. 案のまま入れた区分の一覧（PJR-9KF7 の案、確定は PJR-XFVY）

- stable: `init`、`update`、`build`、`register`（サブコマンドとも）、`kata`、`exec run`、`catalog validate`
- experimental: `exec`（`exec run` 以外）、`catalog`（`catalog validate` 以外）、`config`、`project`、`deliverable`、`schedule`、`index`、`test-docs`、`trace`、`routine`、`job`、`watch`、`where`、`doctor`、`playbook`、`grade`、`devcontainer`、`orchestrator`、`night-orchestrator`、`agent`、`git`、`guarded-push`、`notice`、`yaml-pages`、`dashboard`
- 案に名前のなかった `config`・`project`・`watch`・`where`・`doctor`・`playbook`・`git`・`guarded-push`・`notice`・`agent`・`devcontainer` などは、案の「ほかは experimental」に従って入れた。_ASSUMPTION_: `where`・`doctor`・`config` は日常で使うため、PJR-XFVY で stable に上げる余地がある。

### 5.3. experimental の知らせ方

- 使ったときの警告は出さない。理由: 標準出力・標準エラーの追加は、agent や hook・CI が出力を解析する経路を壊しうる。experimental を日常的に使う運用（オーケストレーター・exec）も多く、毎回の警告は雑音になる。`--help` とリファレンスの印で足りると判断した。警告が要る場合は PJR-XFVY で決める。

### 5.4. CHANGELOG に書く事項

- 追加: CLI のコマンドに stable / experimental の区分を持たせ、`--help` の説明の末尾に `[stable]` / `[experimental]` を表示する。正本は `src/shared/command-stability.ts`。コマンドリファレンスに区分の表を追加した（PJR-NN3C）。CHANGELOG 自体は executor が編集していない。

### 5.5. 残課題

- オプション単位の区分の例外は 0 件で始めた。確定は PJR-XFVY。
- `npm test` 相当は親の検証で確かめる。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[prj-0001:pjr-9kf7-contracts-inventory|PJR-9KF7]]
