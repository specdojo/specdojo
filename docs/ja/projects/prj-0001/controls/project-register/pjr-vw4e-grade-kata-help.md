---
specdojo:
  id: prj-0001:pjr-vw4e-grade-kata-help
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-11-30T13:43:22Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-30T15:57:28Z"
  conclusion: grade の --kata の説明を、kata の名前と完全に一致するものだけを選び、前方一致はしないと分かる書き方に直した
  derived_from:
    - PJR-6AAE
---

# PJR-VW4E grade の --kata の説明を、kata の名前と完全に一致させる指定だと分かる書き方に直す

## 1. 概要

--help の「kata の名前か前置き」が、途中までの文字列でも前方一致で選べるように読めるが、実際は kata の名前（rulebook の接頭辞）と完全に一致するものだけを選ぶ

## 2. 入力

- indie の判断（2026-11-30）: 説明を直す todo を起票する。担当 DEV・期限 2026-12-10 はオーケストレーターの推奨

## 3. 完了条件

- `grade list`・`grade run` などの `--kata` の説明（`--help` とコマンドリファレンス）を、指定するのは kata の名前（rulebook の接頭辞。例: `cdfd`）で、完全に一致するものだけを選ぶことが分かる書き方に直す。途中までの文字列での前方一致はしないことも書く。
- 知らない名前を渡したときのエラー（`Unknown kata`）に、近い名前の候補を出すかは executor が決め、出す場合は単体テストで確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                        | 担当 | 状態 | メモ                                                 |
| --- | ------------------------------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | `--kata` の説明を完全一致と分かる文言へ修正 | DEV  | done | `src/grade/command-shared.ts` とコマンドリファレンス |

## 5. 対応結果

- `--help` の `--kata` の説明を、kata の名前（rulebook の接頭辞。例: `cdfd`）と完全に一致するものだけを選び、前方一致はしないと分かる文言に直した。
- コマンドリファレンスの `--kata` の説明も同様に直した。
- `Unknown kata` への近い名前の候補は出さないと判断した（完了条件が任意とし、説明の修正に範囲を絞るため）。

### 5.1. CHANGELOG に書く事項

- 区分: Changed
- 文案: `grade` の `--kata` の説明を、kata の名前と完全に一致するものだけを選ぶ指定だと分かる書き方に直した。

## 6. 関連ドキュメント

- なし
