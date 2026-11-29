---
specdojo:
  id: prj-0001:pjr-r2j1-orchestrator-skills-extraction
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  registered_at: "2026-11-29T03:11:49Z"
---

# PJR-R2J1 オーケストレーターの本文から skill に切り出す機能を洗い出す

## 1. 概要

オーケストレーターの本文の肥大化を避けるため、onboarding やリリースの手順など skill に切り出す候補と基準、配り方、実装の todo の分け方をまとめる（調査だけ）

## 2. 入力

- indie の提案（2026-11-29）: onboarding のときに、todo の起票の状況などから repos の設定を促し、specdojo.config.json を利用者に色々聞いて整えるようにしたい。agent.md に書くと肥大化するため、skill にしてオーケストレーターから呼び出したい
- indie の提案（2026-11-29）: リリースの手順などもオーケストレーターの手順にしたい。skill に切り出したほうがよい機能を洗い出してほしい
- 2026-11-29 の時点で、オーケストレーターの本文（.agents/specdojo-orchestrator.agent.md）は 266 行。配っている skill は specdojo-exec-in-session の 1 つ
- 担当・期限は未定

## 3. 完了条件

- 対話型オーケストレーターの本文（SSOT と 4 つの環境のラッパー）と、prj-0001 のオーケストレーター運用メモを読み、skill に切り出す候補を洗い出す。
- 切り出すかどうかの基準を先に決めて個票の対応結果に書く（例: 特定の場面でだけ使う、手順が長い、利用者に順に聞いていく、毎回のセッションでは要らない）。本文に残すべきもの（どの場面でも守る方針・禁止事項など）の基準も書く。
- 候補ごとに、名前の案・使う場面（呼び出すきっかけ）・今の記述の場所・本文に残す呼び出しの一文・配布するか（全利用者向けか、prj-0001 だけのものか）・使う specdojo のコマンド・本文の行数の減り方の見込みを、個票の対応結果に表で書く。
- 次の候補は必ず検討する。
  - onboarding（登録簿の起票の状況から、`repos` などの設定を利用者に順に聞いて促し、`specdojo.config.json` を整える）
  - リリースの手順（prj-0001 の運用メモのリリースの手順）
  - セッションの始めと終わり（handoff の受け取りと起票）
  - close の前の確かめ方
  - 止まったときの対処
  - 完了条件の書き方
- 既存の skill（`specdojo-exec-in-session`）の配り方（`templates/agent-skills/`・`templates/claude/skills/` と init での導入）を調べ、4 つの環境（Claude Code・Codex・Copilot・Antigravity）で skill を呼び出せるかと、呼び出せない環境での扱いを書く。
- 切り出しの実装を todo に分ける案（順番と、まとまりごとの対象）を個票の対応結果に書く。onboarding の skill は、利用者に聞く項目と順番の案も書く。
- 変えるのはこの個票だけとする。オーケストレーターの本文・skill・templates・運用メモは変えない（保護された設定を含むため）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                    | 担当         | 状態 | メモ |
| --- | ------------------------------------------------------- | ------------ | ---- | ---- |
| 1   | 切り出しの基準を決め、候補を表に洗い出す                | ARC          | open | -    |
| 2   | skill の配り方と 4 つの環境での呼び出しを調べる         | ARC          | open | -    |
| 3   | 実装の todo の分け方と、onboarding で聞く項目の案を書く | ARC          | open | -    |
| 4   | 結果から実装の todo を起票し、indie に見せる            | orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
