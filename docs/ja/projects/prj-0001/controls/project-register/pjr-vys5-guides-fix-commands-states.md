---
specdojo:
  id: prj-0001:pjr-vys5-guides-fix-commands-states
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
  registered_at: "2026-11-29T05:10:27Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:09:22Z"
  conclusion: use-case-guide・orchestrator-operation-guide・quick-start-guide の手順・コマンド・状態の誤りを直した
  derived_from:
    - PJR-ECY2
---

# PJR-VYS5 ガイドの手順・コマンド・状態の記述の誤りを直す（use-case・orchestrator-operation・quick-start）

## 1. 概要

use-case-guide・orchestrator-operation-guide・quick-start-guide の手順・コマンド・登録簿の状態の誤りを直す

## 2. 入力

- indie の承認（2026-11-29）: PJR-ECY2 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-ECY2 の対応結果の UC-1・UC-2・UC-3・OG-1・OG-2・OG-3・QS-1・QS-2 を、`use-case-guide`・`orchestrator-operation-guide`・`quick-start-guide` で直す。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                                |
| --- | ------------------------------------------------------- | ---- | ---- | --------------------------------------------------- |
| 1   | 根拠を `init.ts`・`--help` 相当の実装で再確認する       | BA   | done | QS-1 は `src/commands/init.ts` の 293・353 行で確認 |
| 2   | use-case-guide の UC-1・UC-2・UC-3 を直す               | BA   | done | -                                                   |
| 3   | orchestrator-operation-guide の OG-1・OG-2・OG-3 を直す | BA   | done | -                                                   |
| 4   | quick-start-guide の QS-1・QS-2 を直す                  | BA   | done | -                                                   |

## 5. 対応結果

### 5.1. 実施内容

- `use-case-guide`: UC-1 `schedule build` を `build --only schedule --track <track>` に直した（本文・コマンド例）。UC-2 参照先を「導入とオーケストレーターの起動」「管理対象リポジトリと Git flow の設定」に直した。UC-3 decision の完了に `register close --status decided --conclusion` を示した。
- `orchestrator-operation-guide`: OG-1 状態遷移を実在の状態に直し登録簿運用ガイドへ誘導した。OG-2 を `pjr-<id>-<topic>.md`・`generated/pjr-index.md` に直した。OG-3 夜間・見張りの説明先を「次に読む文書」に足した。
- `quick-start-guide`: QS-1 `init` の対話例に `Kata language` と `Set up Slidev for kata?` を足し、`--kata-locale`・`--slidev` を案内した。QS-2 `note` の完了時を `done`（`conclusion` を残す）に直した。
- 洗い出しと実装が食い違う点: なし。UC-4・QS-4・OG-4・OG-5 は対象外で未着手。
- 追加リンクは wikilink で書いた。`orchestrator-operation-guide` の既存の Markdown リンクは変えていない。

### 5.2. CHANGELOG に書く事項

なし（ガイドの記述修正のみ）。

## 6. 関連ドキュメント

- `specdojo:quick-start-guide`
- `specdojo:use-case-guide`
- `specdojo:orchestrator-operation-guide`
- `prj-0001:pjr-ecy2-guides-audit-intro`
