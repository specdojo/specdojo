---
specdojo:
  id: prj-0001:xer-pjr-r2j1-20261129t032900z-6ef7bcce
  type: exec-result
  task_id: PJR-R2J1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R2J1/pjr-r2j1-20261129T032900Z-6ef7bcce/plan.md
  started_at: "2026-11-29T03:29:05.598Z"
  completed_at: "2026-11-29T03:34:29.500Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 個票 PJR-R2J1 の対応結果に、skill に切り出す基準と候補の表（名前・使う場面・今の記述の場所・呼び出しの一文・配布・使うコマンド・行数の見込み）、既存の skill の配り方と 4 つの環境での呼び出し、実装の todo の分け方、onboarding で聞く項目と順番、決めた点、CHANGELOG に書く事項（なし）を書いた。作業内容の 1〜3 を done にし、4 はオーケストレーターの起票が要るので open のまま理由を書いた。個票以外は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 決めた点: セッションの始めと終わりは切り出さない（毎回使い 7 行と短い）。リリースは prj-0001 専用の skill `prj-0001-release` にし、templates と `SKILL_COPIES` に入れない。close の前の確かめ方は切り出し、事故に直結する 1 行は本文に残す。配る skill は名前を `specdojo-` で、prj-0001 専用は `prj-0001-` で始める。
- 実装の todo は 土台（`tools/validate-orchestrator-sync.mjs` の `SKILL_COPIES`・本文冒頭の『同じ名前の Skill を探して読まない』の文・運用ガイド）→ `specdojo-onboarding` → `specdojo-exec-recover` と `specdojo-close-check` → `specdojo-criteria-writing` の順に 1 件ずつ流す。`prj-0001-release` は土台の後なら並べてよい。どれも保護された設定（`.agents/skills/`・`.claude/`）を変えるため、`specdojo-exec-in-session` の手順で利用者の承認のもと feature ブランチで行う。
- 作業内容 4（実装の todo の起票と indie への提示）は登録簿の記帳で executor の範囲の外のため open のまま。オーケストレーターが個票の対応結果の『実装の todo の分け方』に従って起票する。
- Antigravity がワークスペースの `.agents/skills/` を読むことは公式の文書の検索結果で確かめただけで、agy の実物では確かめていない。土台の todo で agy から skill を呼べるかを確かめる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
