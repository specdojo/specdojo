---
specdojo:
  id: prj-0001:pjr-gwqj-grade-run-stop-signal
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-06T04:38:37Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-SG6X
---

# PJR-GWQJ grade run が中断の合図で済んだ文書を取り込んでから止まるようにする

## 1. 概要

grade run（worktree）が exec stop などの中断の合図を見ず、強制終了後は同じ --run-id の再実行が要る。合図を受けたら済んだ文書の分を取り込んでから止まるようにする

## 2. 入力

- SG6X の完了条件のうち、中断の合図で止まったときの取り込みが未実装のまま残った（2026-12-06、SG6X を close して別に起票すると利用者が判断）

## 3. 完了条件

- `grade run`（worktree・in-place の両方）が、文書と文書の間で `exec stop` の停止の要求（exec run と同じ stop-request の仕組み）を確かめる。要求があれば新しい文書の評価を始めず、済んだ文書の分を取り込んでから、exec run と同じ終了コード 76 で終わる。
- `exec queue` の段として流れている grade run は `exec stop --queue` で止まる。単独で流している grade run を止める指定（例: `exec stop --grade <run-id>`）を足すかどうかを決め、理由を個票の対応結果に書く。
- SIGINT・SIGTERM を受けたときも、走っている agent を止め、済んだ文書を取り込んでから終わる。取り込みの途中では止めない。2 回目の合図ではすぐに終わり、残りは同じ `--run-id` で再開する。
- 評価の途中だった文書は結果を残さず、再開のときに最初から評価する。
- 止まった理由と済んだ文書の数を、取り込みの commit のメッセージか停止の記録に残す。
- 統合テスト（実際の Git）で、2 本目の評価中に停止の要求を出すと 1 本目だけが取り込まれ、終了コードが 76 になり、本体の作業ツリーが clean のままであること、同じ run id で再開すると 2 本目が取り込まれること、SIGTERM でも同じに動くことを確かめる。agent は既存のテストの差し替えの形を使う。
- コマンドリファレンスの `grade run`・`exec stop` と、運用のガイドに書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
