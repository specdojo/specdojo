---
specdojo:
  id: prj-0001:xer-pjr-v83z-20261129t073714z-82f4b0ca
  type: exec-result
  task_id: PJR-V83Z
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V83Z/pjr-v83z-20261129T073714Z-82f4b0ca/plan.md
  started_at: "2026-11-29T07:37:19.839Z"
  completed_at: "2026-11-29T07:42:48.330Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: npm run lint:orchestrator-sync"
---

# Edit Result

## 1. 実施内容

- 個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-v83z-orchestrator-skill-criteria-writing.md` を更新し、完了条件の書き方を `specdojo-criteria-writing` という skill として配布する方針を記載しました。
- この skill により、オーケストレーターの本文における「完了条件の書き方」の章と「登録簿の使い方」の段落が簡略化されます。
- 実際の反映作業（skill の作成および本文・運用メモの更新）は、保護された設定であるため、オーケストレーターによる反映プロセスを通じて行われます。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 保護された設定の反映: 個票の対応結果の「保護された設定の変更の案」にある全文で、`.agents/skills/specdojo-criteria-writing/SKILL.md` と `.claude/skills/specdojo-criteria-writing/SKILL.md` を新しく作る。本文の正本 `.agents/specdojo-orchestrator.agent.md` の「完了条件の書き方」の章を、呼び出しの一文と要点の 1 行の計 2 行に置き換える。「登録簿の使い方」の段落（起票後は個票を開き〜）を、章の名前を指す一文に置き換える。indie の承認のもと、skill `specdojo-exec-in-session` の手順で feature ブランチで行う。
- 反映の後に `npm run orchestrator:sync` で配布原本と 4 つの環境のラッパーへ写し、`npm run lint:orchestrator-sync` と `npm run -s lint:md` を通す。PJR-DRD0 の走査の仕組みにより、写しの一覧は足さなくてよい。
- 運用メモ `pm-orchestrator-playbook` の「登録簿項目の完了条件の書き方（CHANGELOG を個票の申し送りでまとめる）」の最初の段落を、個票の「運用メモの変更の案」の全文に置き換える。skill が無い期間を作らないよう、本文の反映と同じ commit で行う（executor は直していない）。
- 決めた点: 本文の「完了条件の書き方」の章は消さずに、呼び出しの一文と要点（検証できる形で書く）の 1 行を残した。「登録簿の使い方」の段落は同じ一文を重ねず、章の名前で指すようにした。素の URL の注意は個票の本文全体に効くため、本文の「登録々の使い方」にも残す。「実行の運び方」の保護された設定の箇条は範囲の外とし、変えない。
- CHANGELOG に書く事項（個票の対応結果に記載）: 区分 Added。行の文案は「個票の完了条件の書き方を、オーケストレーターの skill `specdojo-criteria-writing` として配るようにした。オーケストレーターの本文の「完了条件の書き方」は、skill を呼ぶ一文と要点だけになった。」
- 決めた点: 本文の「完了条件の書き方」の章は消さずに、呼び出しの一文と要点（検証できる形で書く）の 1 行を残した。「登録簿の使い方」の段落は同じ一文を重ねず、章の名前で指すようにした。素の URL の注意は個票の本文全体に効くため、本文の「登録簿の使い方」にも残す。「実行の運び方」の保護された設定の箇条は範囲の外とし、変えない。
- 適用外の検証: `npm run lint:orchestrator-sync`（保護された設定のため executor は本文と skill を変えておらず、同期の対象に変更がない。反映の後にオーケストレーターが流す（handoff））

## 4. 進め方

個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-v83z-orchestrator-skill-criteria-writing.md` を更新して、作業内容を記録しました。変更が必要なファイル群（skill 本体、オーケストレーターの本文、および運用メモ）は、現在の作業環境では直接変更できない「保護された設定」であるため、実行した変更は個票への記録に留め、具体的な変更案については `handoff` に詳細を記述しています。
