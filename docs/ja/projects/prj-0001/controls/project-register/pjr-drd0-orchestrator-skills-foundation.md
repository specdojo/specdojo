---
specdojo:
  id: prj-0001:pjr-drd0-orchestrator-skills-foundation
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T05:32:22Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T22:19:40Z"
  conclusion: skill を足す仕組みとして、配る skill を走査で決める同期の道具、本文が挙げた skill を読む決まり、skill 全体を見る同期の hook を入れた
  derived_from:
    - PJR-R2J1
---

# PJR-DRD0 オーケストレーターの skill を足す仕組みを整える

## 1. 概要

skill を足すたびに必要な写し・検査・本文の呼び出しの書き方を整える

## 2. 入力

- indie の承認（2026-11-29）: PJR-R2J1 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-R2J1 の対応結果の「実装の todo の分け方」の 1（土台）を行う。`tools/validate-orchestrator-sync.mjs` の skill の写しの一覧をディレクトリの走査にするか一覧に足すかを決め、本文の呼び出しの一文の書き方（skill の名前と正本のパスの両方）を本文の冒頭の決まりと食い違わないように整える。
- オーケストレーターの本文・skill・`.claude/`・`.agents/` は保護された設定のため、executor は変えない。executor が流す場合は、変更の全文の案を個票の対応結果と報告の `handoff` に書く。反映は indie の承認のもと、オーケストレーターが feature ブランチで行う（skill `specdojo-exec-in-session` の手順）。
- 本文の正本と 4 つの環境のラッパーは、`npm run orchestrator:sync` で写し、`npm run lint:orchestrator-sync` を通す。
- `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                           | 担当         | 状態 | メモ                                                                                       |
| --- | -------------------------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------------ |
| 1   | skill の写しの対象をディレクトリの走査に変え、検査を足す       | ARC          | done | `tools/validate-orchestrator-sync.mjs`・`tools/generate-orchestrator-wrappers.mjs`         |
| 2   | 同期の検査のテストを走査の仕組みに合わせて直す                 | ARC          | done | `tests/tools/validate-orchestrator-sync.test.ts`                                           |
| 3   | オーケストレーター運用ガイドの「設定ファイルの構成」を直す     | ARC          | done | skill の足し方・検査の内容・呼び出しの一文の形                                             |
| 4   | 本文の冒頭の文と hook の glob を直す                           | orchestrator | open | 保護された設定のため executor は変えない。全文の案は対応結果の「保護された設定の変更の案」 |
| 5   | agy から `.agents/skills/` の skill を呼べるかを実物で確かめる | indie        | open | 実際の agy の起動が要り、executor の sandbox では確かめられない                            |

## 5. 対応結果

PJR-R2J1 の対応結果の「実装の todo の分け方」の 1（土台）を行った。

### 5.1. 実施内容

- `tools/validate-orchestrator-sync.mjs` の `SKILL_COPIES`（一覧）を、置き場（`SKILL_ROOTS`: `.agents/skills` → `templates/agent-skills`、`.claude/skills` → `templates/claude/skills`）の走査に変えた。`specdojo-` で始まるディレクトリの全ファイル（`SKILL.md` 以外の付属のファイルを含む）を写す。対象は `listSkillCopies(rootDir)` で返す。
- 検査に次を足した。
  - `ORPHAN`: 配布原本にあるが正本に無いファイル。`npm run orchestrator:sync` が配布原本から消す。
  - `UNPAIRED`: 配る skill の `.agents/skills/<name>/SKILL.md` と `.claude/skills/<name>/SKILL.md` の片方しかない。
  - `SKILL CALL`: 本文の正本の中で skill を呼ぶ行（`` skill `<name>` `` を含む行）に正本のパス `` `.agents/skills/<name>/SKILL.md` `` が無い、`specdojo-` で始まらない skill を呼ぶ、または正本が無い。
- テストを走査の仕組みに合わせて直し、skill の追加・配らない skill・`ORPHAN`・`UNPAIRED`・`SKILL CALL` の場合を足した。
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]] の「設定ファイルの構成」に、skill の足し方、検査の内容、呼び出しの一文の形を書いた。
- 今のリポジトリで `npm run orchestrator:sync` と `npm run lint:orchestrator-sync` は通る（12 targets、写しの更新なし）。本文の既存の呼び出しの一文（`specdojo-exec-in-session`）は新しい検査を通る。

### 5.2. 決めた点

- 一覧に足す方式ではなく、ディレクトリの走査にした。skill を足すたびに一覧・テスト・hook の glob の 3 か所を直す手間と漏れを無くすため。配らない skill は PJR-R2J1 で決めた名前の決まり（配る skill は `specdojo-`、prj-0001 専用は `prj-0001-`）を使い、接頭辞で除く。除く一覧を別に持たずに済む。
- 写すのは `SKILL.md` だけでなく skill のディレクトリの全ファイルにした。`init` は `templates/agent-skills/**` を丸ごと配るため、付属のファイルを持つ skill でも写し漏れが起きないようにした。
- 正本から消えた skill の写しは `orchestrator:sync` が消す。配布原本は手で直さない決まりのため、正本に対応の無いファイルは古い写しとみなした。空になったディレクトリは git が扱わないため消さない。
- 本文の呼び出しの一文の検査は 1 行の中で見る。本文は 1 つの箇条や段落を 1 行で書いているため。名前とパスを同じ行に書く決まりは PJR-R2J1 の「skill の配り方と 4 つの環境での呼び出し」に合わせた。
- 本文の冒頭の文（同じ名前の `SKILL.md` を別に探して読まない）は、オーケストレーター自身の定義を重ねて読まないための文として残し、本文が名前とパスを挙げた skill は読むことを足す案にした（下の案）。

### 5.3. 保護された設定の変更の案

オーケストレーターが indie の承認のもと、feature ブランチで skill `specdojo-exec-in-session` の手順で反映する。反映の後に `npm run orchestrator:sync` と `npm run lint:orchestrator-sync` を通す。

本文の正本 `.agents/specdojo-orchestrator.agent.md` の 5 行目（冒頭の 2 段落目）を、次の全文に置き換える。

```markdown
この文書がオーケストレーターへの指示の本体である。自分と同じ名前の agent の定義や Skill（`SKILL.md`）を別に探して読まない。本文が skill の名前と正本のパス（`.agents/skills/<name>/SKILL.md`）を挙げた場面では、そのパスの skill を読んで従う。そのパスに無いときは、skill が無いことを利用者に伝え、`npx specdojo config scaffold --provider <name>` での導入を案内し、本文の要点で進める。
```

`lefthook.yml` の `orchestrator-sync` の `glob` を、skill の置き場の全体を見る次の全文に置き換える。今の glob は `specdojo-exec-in-session` の 2 つのファイルだけを見ており、skill を足すと hook の自動の同期が働かない。

```yaml
glob: "{.agents/specdojo-orchestrator.agent.md,.claude/agents/specdojo-orchestrator.md,.github/agents/specdojo-orchestrator.md,.codex/agents/specdojo-orchestrator.toml,.opencode/agents/gemma-orchestrator.md,.opencode/agents/qwen-orchestrator.md,templates/*/agents/specdojo-orchestrator.*,.agents/skills/**,.claude/skills/**,templates/agent-skills/**,templates/claude/skills/**}"
```

### 5.4. 残課題

- 作業内容の 4（本文の冒頭の文と hook の glob）は保護された設定のため `open` のまま残す。上の案で反映する。
- 作業内容の 5（agy での確かめ）は実際の agy の起動が要るため `open` のまま残す。PJR-R2J1 の申し送りのとおり、agy から `.agents/skills/` の skill を呼べるかを確かめる。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 行の文案: `npm run lint:orchestrator-sync` と `npm run orchestrator:sync` が、配る skill を一覧ではなく `.agents/skills/` と `.claude/skills/` の `specdojo-` で始まるディレクトリの走査で決めるようにした。正本から消えた skill の写し、正本とラッパーの片方しかない skill、本文の呼び出しの一文に正本のパスが無いことも検出する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2j1-orchestrator-skills-extraction|PJR-R2J1 オーケストレーターの本文から skill に切り出す機能を洗い出す]]: 実装の todo の分け方の元
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]: skill の写しと検査の決まり
