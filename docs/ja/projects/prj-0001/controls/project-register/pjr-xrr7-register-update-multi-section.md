---
specdojo:
  id: prj-0001:pjr-xrr7-register-update-multi-section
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
  registered_at: "2026-11-29T05:29:41Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T11:57:13Z"
  conclusion: register update の --section と --section-file を繰り返し指定でき、複数の章を 1 回の記帳と commit で書けるようにした
  derived_from:
    - PJR-4EFH
---

# PJR-XRR7 register update の --section と --section-file を繰り返し指定できるようにする

## 1. 概要

register update で複数の章を 1 回の記帳・1 回の commit で書けるようにする

## 2. 入力

- indie の承認（2026-11-29）: PJR-4EFH の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- `register update` の `--section` と `--section-file` を繰り返し指定でき、指定した順に組にして複数の章を 1 回の記帳と 1 回の commit で書けるようにする（PJR-4EFH の案 4）。
- `--section` と `--section-file` の数が合わないときは、記帳の前にエラーで止まる。1 つだけ指定する今の使い方は変えない。
- 単体テストまたは統合テストで、2 つの章を 1 回で書けること、数が合わないときに止まること、1 つだけの指定が今までどおり動くことを確かめる。
- コマンドリファレンスの `register update` の記述を直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                     | 担当 | 状態 | メモ                                                         |
| --- | ---------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------ |
| 1   | `register update` の `--section` / `--section-file` を繰り返し指定にし、指定順に組にする | DEV  | done | `src/register/create-commands.ts`・`section.ts`              |
| 2   | 個票更新と topic 変更の経路で複数の章を 1 件の event に記録する                          | DEV  | done | `src/register/update.ts`・`renumber.ts`・`command-types.ts`  |
| 3   | 単体テストを足す（2 章を 1 回で書く・数の不一致・重複・途中の章のエラー）                | DEV  | done | `tests/src/register/section.test.ts`。1 組の既存テストは維持 |
| 4   | コマンドリファレンスの `register update` の記述を直す                                    | DEV  | done | `docs/ja/specdojo/references/command-reference.md`           |

## 5. 対応結果

### 5.1. 実施内容

- `register update` の `--section` と `--section-file` を繰り返し指定にし、`register add` と同じ `pairSectionOptions` で指定順に組にした。数の不一致・空の値・同じ章の重複は、章のファイルを読む前（記帳の前）にエラーで止める。
- 複数の章は個票へ指定順に適用し、1 件の event（本文が変わった章ごとの `field: section`）と 1 回の commit で記帳する。どれか 1 つの章が個票に無い・ファイルが読めない・見出しを含む場合は、どの章も書かない。`--dry-run` は章ごとに `section:` の行を出す。
- 1 組だけの指定は、出力・event の `reason`（`section "<章>" updated`）・エラーの文言（`must be specified together` を含む）とも今までどおりである。2 組以上の `reason` は `sections "A", "B" updated` とした。
- `--topic` と併用する経路（`retopicPjrItem`）も複数の章を受け取るようにした。

### 5.2. 判断した点

- 同じ章を 2 回指定した場合はエラーにした。後勝ちで黙って上書きすると、event に同じ章が 2 件残り、意図を読み違えやすいためである。`register add` には同じ制約を足していない（本項目の範囲外のため）。
- 数の不一致のエラー文言を `--section and --section-file must be specified together in pairs (got N --section and M --section-file)` にそろえた。1 つだけ指定する今のエラーの文言（`must be specified together`）を含めたまま、数を示すためである。`register add` の同じエラーも同じ文言になる。

### 5.3. CHANGELOG に書く事項

- 区分: Added
- 文案: `register update` の `--section` と `--section-file` を繰り返し指定できるようにし、複数の章を 1 回の記帳と 1 回の commit で差し替えられるようにした。数が合わない場合や同じ章を重ねた場合は記帳の前に止まる（PJR-XRR7）。

### 5.4. 残課題

- なし

## 6. 関連ドキュメント

- 起票の元: PJR-4EFH（案 4）
- 影響先: [[specdojo:command-reference|コマンドリファレンス]] の `register update`
