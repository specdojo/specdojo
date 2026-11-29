---
specdojo:
  id: prj-0001:pjr-8at2-register-speed-lock-batch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T23:04:03Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-4EFH
---

# PJR-8AT2 register の記帳を、ロックを分けることと複数の項目をまとめることでさらに速くする

## 1. 概要

00EK・XRR7・25TB・M1SQ の後も、run の統合と重なったときのロックの待ちと、1 件ごとの commit と push が残る。内訳を測り直し、ロックを分ける・複数の項目をまとめて記帳する、などで速くする

## 2. 入力

- indie の依頼（2026-11-30）: 他に register を高速化する対策はないか。オーケストレーターの案 1〜5 のうち推奨（測り直してから 1・2 を先に）で進める
- オーケストレーターの観測（2026-11-29）: run の統合と重なった記帳で、commit の前に約 2 分待った。13 件の close では 1 件ごとに約 40 秒かかった
- 担当 DEV・期限 2026-12-10 は推奨で、indie が承認した

## 3. 完了条件

- 今の `register ... --commit` の 1 件の時間を、PJR-4EFH と同じ測り方（`GIT_TRACE2_PERF` と経過時間）で、run が動いていないときと、run の統合と重なったときの 2 つで測り直し、内訳（ロックの待ち・hook・status・一覧の作り直し・push・ファイルの操作）を個票の対応結果に表で書く。
- 次の 2 つを実装する。1 つ目は、登録簿の専用ブランチへの記帳が、run の統合と同じロックを待たないようにすること（専用ブランチは develop を触らないため）。分けても安全な理由と、同じロックが要る場面（develop への取り込みなど）を書く。2 つ目は、複数の項目の同じ種類の記帳（例: 複数の ID の close）を 1 回の commit と 1 回の push で行えるようにすること。コマンドの形は executor が決める。
- 次の 3 つは、測った内訳で効き目が大きいものだけを実装し、残りは案として個票の対応結果に書く。push を後にまとめる（または裏で送る）、専用 worktree の置き場を設定で変えられるようにする、一覧の作り直しを変わった項目の分だけにする。
- 単体テストまたは統合テストで、ロックを分けても記帳と統合が壊れないこと、まとめた記帳で全件が 1 回の commit に入り、1 件でも失敗すればどれも書かないことを確かめる。
- 実装の後に同じ測り方で測り直し、前後の時間を個票の対応結果に書く。
- コマンドリファレンスと登録簿運用ガイドの記述を直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
