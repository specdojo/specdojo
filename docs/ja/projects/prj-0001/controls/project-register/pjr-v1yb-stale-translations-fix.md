---
specdojo:
  id: prj-0001:pjr-v1yb-stale-translations-fix
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-30T12:39:39Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-HTYM
---

# PJR-V1YB 古くなった英語版の翻訳 3 件を直す

## 1. 概要

PJR-4N4K の index stale-translations で見つかった、正本より古い英語版 2 件と translated_from のない 1 件を直す

## 2. 入力

- indie の判断（2026-11-30、HTYM の 5）: 直す todo を起票する。入門ガイドは日本語版の手直しの後に訳す。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- `specdojo index stale-translations` で見つかった古い翻訳を直す。`docs/en` の `civic-tech-starter-guide` と `pjr-rulebook` を正本の今の内容に合わせて訳し直し、`translated_from` を正本の今の commit にする。`docs/en/index.md` に `translated_from` を足す。
- `civic-tech-starter-guide` は、日本語版の手直し（PJR-AQJE の todo を先にする流れと、理解の負債の定義の置き換え）が済んでから訳す。
- 直した後に `specdojo index stale-translations --strict` が 3 件を出さないことを確かめる。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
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
