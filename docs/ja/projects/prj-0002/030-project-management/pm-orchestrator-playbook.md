---
specdojo:
  id: prj-0002:pm-orchestrator-playbook
  type: project
  status: draft
  rulebook: specdojo:pm-orchestrator-playbook-rulebook
  supersedes: []
---

# prj-0002 のオーケストレーター運用メモ

## 1. 目的と適用範囲

prj-0002 は、specdojo-lp（`../specdojo-lp`）を作り、公開し、保つためのプロジェクトである。本書は、配布されたオーケストレーターの指示の本文に、prj-0002 に固有の決まりを足す。一般的な進め方は本文に従い、ここでは再掲しない。

- 扱う範囲と扱わない範囲は「prj-0001 との分担」に書く。
- 2026-11-29 に indie が決めた分担をもとに書いた。分担を変えるとき、または specdojo-assets の project ができたときに書き直す。
- 「リリースの手順」は、2026-11-29 に indie が決めた進め方をもとに書いた。
- 「prj-0001 との分担」と「リリースの手順」のほかの章は、まだ書いていない。

## 2. agent の使い分けと癖

_TODO_: 難しさごとの既定の振り分けの正本（設定ファイル）を参照し、使わない agent とその理由を書く。値は再掲しない。

| agent            | 癖・制約 | 対応   |
| ---------------- | -------- | ------ |
| _AGENT_NICKNAME_ | _TODO_   | _TODO_ |

## 3. 実行の運び方

_TODO_: 列の組み方を書く。起動の例を 1 つ示す。

```bash
_TODO_
```

- _TODO_: 並べる本数の上限と根拠、直列にする作業（文書サイトのビルド、grade など）、列の予約の仕方を書く。回避策には直す側の項目 ID を添える。

## 4. 止まったときの再開

| 止まり方 | 原因の例 | 再開の仕方 |
| -------- | -------- | ---------- |
| _TODO_   | _TODO_   | _TODO_     |

## 5. close の前の確かめ方

_TODO_: 統合の後に自分で確かめることを、対象の項目の条件・流すもの・見る結果の組で書く。executor が `requires_human` と報告した検証の扱いを含める。

## 6. 保護された設定の扱い

_TODO_: agent が書けない設定の範囲（正本の設定を参照）と、変更が要るときの経路（変更案の置き場所、承認、反映の仕方）を書く。

## 7. 登録簿項目の完了条件の書き方

_TODO_: 任意。並べて流すときの衝突を避ける完了条件の書き方の決まりを書く。書くことがなければ章を消し、番号を詰める。

## 8. 落とし穴

- _TODO_: 任意。ほかの章に属さない、起きた事例と避け方を書く。書くことがなければ章を消し、番号を詰める。

## 9. リリースの手順

LP のリリースとは、specdojo-lp の `develop` を `main` へ取り込み、本番へ配置することである。prj-0001 と同じく、リリースごとに todo を起票し、`exec run --register` で流す（indie の決定、2026-11-29）。CHANGELOG の書き方と、`develop`・`main` の運用は specdojo-lp の README を正とし、ここでは繰り返さない。

1. 公開する項目がすべて close されていることを確かめ、利用者が specdojo-lp の `develop` を push する。
   - 次へ進む条件: `origin/main..origin/develop` に、公開する変更だけがある。
2. オーケストレーターが PR の本文を作り、PR を作るコマンドを利用者に渡す。利用者が PR を作り、`main` へ merge する。
   - 次へ進む条件: 利用者から、PR の番号と、本番への配置が終わった日（公開日）を受け取る。
3. リリースの todo を起票する。タイトルは「specdojo-lp の公開済み変更を CHANGELOG の `<公開日>` 節へ移す」、優先度は medium、難しさは easy、担当は BA とする。完了条件は PJR-0YVR に倣い、次を含める。
   - 公開済みの範囲は、PR の merge commit と照らして確かめる。公開日は利用者から受け取った日を使い、commit の日から推測しない。
   - 変えてよいのは、LP の `CHANGELOG.md` と個票の対応結果だけとする。LP で `npm run lint:md` と `npm run format:check` が通る。
4. `exec run --register <PJR-XXXX> --worktree` で流す。
   - 次へ進む条件: 統合した後の CHANGELOG の差分が、移した項目と空の `## Unreleased` だけで、検査が通る。オーケストレーターが確かめてから close する。
5. 利用者が specdojo-lp の `develop` を push する。CHANGELOG を移した変更は、次のリリースで `main` に入る。

## 10. prj-0001 との分担

prj-0002 の作業ツリーは specdojo 本体のリポジトリにあるが、prj-0002 で変えるのは specdojo-lp と prj-0002 の記録だけとする（indie の決定、2026-11-29）。

| 対象                                                                                                                     | 扱う project                             |
| ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| specdojo-lp の変更                                                                                                       | prj-0002                                 |
| prj-0002 の登録簿・実行の記録・prj-0002 だけに効く設定（`specdojo.config.json` の prj-0002 の項など）                    | prj-0002                                 |
| specdojo 本体の修正（`src`・`tests`・`docs/ja/specdojo` 配下・README・`package.json`・共有の `exec-defaults.yaml` など） | prj-0001                                 |
| specdojo-assets の変更                                                                                                   | 別に作る project（できるまでは扱わない） |

- prj-0002 の作業で specdojo 本体の修正が要るとわかったら、prj-0002 の側では直さず、prj-0001 の登録簿へ `register add --project prj-0001 --commit` で起票する。
- prj-0001 の同期ブランチの設定は prj-0002 を知らないため、起票で `--from prj-0002:<PJR-XXXX>` は使えない。由来は起票の入力に書く。
- prj-0001 で直した本体の変更は、prj-0001 の develop を prj-0002 の develop へ取り込んで受け取る。
- `specdojo.config.json` の prj-0002 の `repos` に specdojo-assets が残っていても、prj-0002 では specdojo-assets を変えない。`repos` から外すかは、specdojo-assets の project を作るときに決める。
- 本体の修正にあたる項目を prj-0002 で起票していたら、prj-0001 に起票し直し、prj-0002 の項目は移した先を書いて reject する。
