---
specdojo:
  id: prj-0001:pjr-v1yb-stale-translations-fix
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
  registered_at: "2026-11-30T12:39:39Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-30T15:29:46Z"
  conclusion: 英語版の civic-tech-starter-guide と pjr-rulebook を正本の今の内容で訳し直し、docs/en/index.md に translated_from を足した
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

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                                                                                               |
| --- | ---------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 英語版 3 件の `translated_from` 更新と本文の訳し直し | BA   | done | `civic-tech-starter-guide` は本文を訳し直し、`pjr-rulebook` は本文が既に合っており commit のみ更新、`docs/en/index.md` は `translated_from` を追加 |

## 5. 対応結果

- `docs/en/specdojo/guides/civic-tech-starter-guide.md`: 日本語版の手直し（用語表、理解の負債の定義の置き換え、まず todo 1 件から始める流れ、`Creating several kata together` の節）に合わせて訳し直し、`translated_from` を `eff0b0e530` にした。
- `docs/en/specdojo/rulebooks/pjr-rulebook.md`: 本文は既に日本語版の `note` の終端の変更を反映していたため、`translated_from` を `c48c3df0d6` に更新した。
- `docs/en/index.md`: `translated_from`（`2e517bd24d`）を持つ frontmatter を追加した。
- `specdojo index stale-translations --strict` は、対象 3 件を出さなくなった。別件の `quick-start-guide`（英語版が日本語版より古い）が 1 件残る。本 todo の範囲外のため直していない。
- 保護された設定は変更していない。

### 5.1. CHANGELOG に書く事項

- 区分: Documentation
- 文案: 英語版の `civic-tech-starter-guide`・`pjr-rulebook` を日本語版に合わせて更新し、`docs/en/index.md` に翻訳元の情報を追加した。

## 6. 関連ドキュメント

- [[specdojo:civic-tech-starter-guide]]
- [[specdojo:pjr-rulebook]]
