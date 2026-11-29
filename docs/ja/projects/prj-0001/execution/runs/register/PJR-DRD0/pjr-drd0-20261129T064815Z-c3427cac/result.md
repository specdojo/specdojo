---
specdojo:
  id: prj-0001:xer-pjr-drd0-20261129t064815z-c3427cac
  type: exec-result
  task_id: PJR-DRD0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DRD0/pjr-drd0-20261129T064815Z-c3427cac/plan.md
  started_at: "2026-11-29T06:48:20.099Z"
  completed_at: "2026-11-29T06:57:08.700Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- skill の写しの対象を一覧（`SKILL_COPIES`）から `specdojo-` で始まるディレクトリの走査に変え、ORPHAN・UNPAIRED・SKILL CALL の検査、テスト、運用ガイドの記述を足した。保護された設定（本文の冒頭の文・`lefthook.yml` の glob）は変えず、全文の案を個票と handoff に書いた。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更、+8 / -1 行
- `tests/tools/validate-orchestrator-sync.test.ts`: 変更、+125 / -24 行
- `tools/generate-orchestrator-wrappers.mjs`: 変更、+12 / -4 行
- `tools/validate-orchestrator-sync.mjs`: 変更、+130 / -26 行

## 3. 申し送り

- 本文の正本 `.agents/specdojo-orchestrator.agent.md` の 5 行目を次の全文に置き換える案: 「この文書がオーケストレーターへの指示の本体である。自分と同じ名前の agent の定義や Skill（`SKILL.md`）を別に探して読まない。本文が skill の名前と正本のパス（`.agents/skills/&lt;name&gt;/SKILL.md`）を挙げた場面では、そのパスの skill を読んで従う。そのパスに無いときは、skill が無いことを利用者に伝え、`npx specdojo config scaffold --provider &lt;name&gt;` での導入を案内し、本文の要点で進める。」 反映は indie の承認のもと feature ブランチで行い（skill `specdojo-exec-in-session` の手順）、反映後に `npm run orchestrator:sync` と `npm run lint:orchestrator-sync` を通す。
- `lefthook.yml` の `orchestrator-sync` の glob を次の全文に置き換える案（今は `specdojo-exec-in-session` の 2 ファイルだけを見ており、skill を足すと hook の自動の同期が働かない）: glob: `"{.agents/specdojo-orchestrator.agent.md,.claude/agents/specdojo-orchestrator.md,.github/agents/specdojo-orchestrator.md,.codex/agents/specdojo-orchestrator.toml,.opencode/agents/gemma-orchestrator.md,.opencode/agents/qwen-orchestrator.md,templates/*/agents/specdojo-orchestrator.*,.agents/skills/**,.claude/skills/**,templates/agent-skills/**,templates/claude/skills/**}"`
- 決めた点: 一覧に足す方式ではなくディレクトリの走査にした（一覧・テスト・glob の書き足し漏れを無くすため）。配らない skill は PJR-R2J1 で決めた名前の決まり（`specdojo-` は配る、`prj-0001-` は配らない）を使い、接頭辞で除く。skill のディレクトリの全ファイルを写す（init が `templates/agent-skills/**` を丸ごと配るため）。正本から消えた skill の写しは `orchestrator:sync` が消す。呼び出しの一文の検査は 1 行の中で見る。
- 人の確認が要る: agy から `.agents/skills/` の skill を呼べるかを実際の agy で確かめる（作業内容の 5、`open`）。
- CHANGELOG の文案（区分 Changed）: `npm run lint:orchestrator-sync` と `npm run orchestrator:sync` が、配る skill を一覧ではなく `.agents/skills/` と `.claude/skills/` の `specdojo-` で始まるディレクトリの走査で決めるようにした。正本から消えた skill の写し、正本とラッパーの片方しかない skill、本文の呼び出しの一文に正本のパスが無いことも検出する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
