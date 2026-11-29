---
specdojo:
  id: prj-0001:pjr-r85p-guides-fix-branch-workflow
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-29T05:21:38Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:11:58Z"
  conclusion: branch-workflow-guide に登録簿の同期と guarded-push を反映し、本体固有の記述を利用者の環境で読める書き方にした
  derived_from:
    - PJR-X250
---

# PJR-R85P branch-workflow-guide に登録簿の同期と guarded-push を反映する

## 1. 概要

branch-workflow-guide に register_sync の専用ブランチと guarded-push の運用を反映する

## 2. 入力

- indie の承認（2026-11-29）: PJR-X250 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-X250 の対応結果の T3（B1・B2・B3・B5）を、`branch-workflow-guide` で直す。
- 配布するガイドが SpecDojo 本体の script や prj-0001 の id を指す箇所は、利用者の環境で読める書き方に直す。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                  | 担当 | 状態 | メモ                           |
| --- | --------------------- | ---- | ---- | ------------------------------ |
| 1   | B1・B2・B3・B5 の修正 | BA   | done | `branch-workflow-guide` を修正 |

## 5. 対応結果

`branch-workflow-guide`（日本語版のみ）を次のとおり直した。根拠は `package.json`（`worktree:sync` は `tools/worktree/sync.sh`、配布物に含まれない）、`register-operation-guide` の `専用ブランチへの同期（v0.10.0）`、`git-branching-standard`、`orchestrator-operation-guide` の guarded-push 節、`.github/CODEOWNERS` で確かめた。食い違いはなかった。

- B1: `SpecDojo execを実行する` に、`sync.enabled` の project では個票とイベントが `sync/register`・`sync/exec-events` に載り、`register branch-merge` で develop へ入る経路を追記した。`project developをmainへ統合する` の手順 1 に、昇格前の `register branch-merge` と未統合の確認を足した。
- B2: `worktree:sync` を `git fetch` と `git merge origin/project/<id>/develop` に置き換えた。`worktree:sync` は本体の開発者向けで配布物に含まれない旨を明記した。
- B3: 前提と全体像に、人が手で push する手順とオーケストレーターの `guarded-push` を分けて書いた。
- B5: `@naoji3x` を `<code-owner>` に置き換えた。
- 追加した文書への参照は wikilink で書いた。

### 5.1. CHANGELOG に書く事項

- 区分: Changed（ドキュメント）
- 文案: `branch-workflow-guide` に専用ブランチへの同期と guarded-push の運用を反映し、配布物に含まれない `worktree:sync` と固有の Code Owner 名の記述を `git` の手順と `<code-owner>` に置き換えた。

### 5.2. 判断した点

- `worktree:sync` は削除せず、`git merge` の手順を主にして本体の開発者向けと注記した。
- 「実践の型」などの言い方と英語版は変えていない。

## 6. 関連ドキュメント

- [[specdojo:branch-workflow-guide]]
- [[specdojo:register-operation-guide]]
- [[specdojo:orchestrator-operation-guide]]
