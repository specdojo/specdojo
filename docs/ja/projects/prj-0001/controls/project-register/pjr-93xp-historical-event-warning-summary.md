---
specdojo:
  id: prj-0001:pjr-93xp-historical-event-warning-summary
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
  registered_at: "2026-12-02T13:15:16Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T14:20:08Z"
  conclusion: 今の schedule に無いタスクの古いイベントの warning を、件数・タスクの数・例と一覧を見るコマンドの 1 行にまとめた。docs:dev で 1 行になることを確かめた
---

# PJR-93XP 今の schedule に無いタスクの古いイベントの warning を件数の 1 行にまとめる

## 1. 概要

状態を作るときに、今の sch-*.yaml に無いタスクの古いイベントを 1 件ずつ warning に出すため、docs:dev などで 34 行が並ぶ。件数とタスクの数の 1 行にまとめ、詳しい一覧は別の手段で出せるようにする

## 2. 入力

- 2026-12-02 の docs:dev の起動で、`task_id` ... not found in current `sch-*.yaml;` the historical event will be ignored when building state が 34 行出た
- v0.12.0 の後でもよいが、利用者の指示で今流す（2026-12-02）

## 3. 完了条件

- `src/exec/schedule/schedule.ts` で、今の `sch-*.yaml` に無いタスクの古いイベントを読み飛ばすときの warning を、1 件ごとの行ではなく、イベントの件数とタスクの数と、例を数件だけ示す 1 行にまとめる。読み飛ばす動き自体は変えない。
- 一覧をすべて見たいときの手段（既存のコマンドの詳細の出力か、オプション）を用意し、warning の行にその手段を書く。
- ほかの warning（track と strategy の食い違いなど）の出し方は変えない。
- 単体テストで、まとめた 1 行の中身（件数・タスクの数・例・一覧を見る手段）と、0 件のときに出ないことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                             | 担当 | 状態 | メモ                                                                     |
| --- | ------------------------------------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------ |
| 1   | `validateAll` で読み飛ばすイベントを集め、件数・タスクの数・例 3 件と一覧の手段の 1 行にまとめる | DEV  | done | `src/exec/schedule/schedule.ts`。読み飛ばす動きは変えていない            |
| 2   | `exec validate --list-historical-events` を追加し、1 件ずつの従来の行を出せるようにする          | DEV  | done | `src/exec/commands.ts`                                                   |
| 3   | 単体テストを追加する                                                                             | DEV  | done | `tests/src/exec/schedule/historical-event-warning.test.ts`               |
| 4   | コマンドリファレンスに挙動とオプションを書く                                                     | DEV  | done | `docs/ja/specdojo/references/command-reference.md`                       |
| 5   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通す         | DEV  | done | pipeline では親 runner が実行する。executor は対象の単体テストを実行した |

## 5. 対応結果

- `src/exec/schedule/schedule.ts` の `validateAll` は、今の `sch-*.yaml` に無いタスクのイベントを集め、`summarizeHistoricalEventWarnings` で 1 行の warning にまとめる。文面は `<件数> historical event(s) of <タスク数> task(s) not found in current sch-*.yaml will be ignored when building state (e.g. <例 3 件>, +<残り> more). List all: specdojo exec validate --list-historical-events`。0 件のときは出さない。状態を作るときの読み飛ばしと、track・strategy の食い違いなどほかの warning は変えていない。
- `validateAll` に `listHistoricalEvents` の option を足し、`specdojo exec validate --list-historical-events` で従来の 1 件ずつの行を出す。
- `tests/src/exec/schedule/historical-event-warning.test.ts` で、まとめた 1 行の中身（件数・タスクの数・例・一覧を見る手段）、一覧の option、0 件のときに出ないことを確かめた。
- prj-0001 で `exec validate --schedule-only` を流し、34 行が `34 historical event(s) of 15 task(s) ...` の 1 行になり、`--list-historical-events` で 34 行が出ることを確かめた。
- `docs/ja/specdojo/references/command-reference.md` の `exec validate` の説明に挙動とオプションを足した。

### 5.1. CHANGELOG に書く事項

- 区分: Changed
- 文案: 今の `sch-*.yaml` に無いタスクの古いイベントの warning を、件数・タスクの数・例を示す 1 行にまとめた。1 件ずつの一覧は `specdojo exec validate --list-historical-events` で出す（PJR-93XP）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]
