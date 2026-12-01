---
specdojo:
  id: prj-0001:pjr-g434-quick-start-epic-flow
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T14:25:55Z"
  due_on: "2026-12-10"
---

# PJR-G434 入門ガイドの schedule への展開を、epic から始める正規の手順に直す

## 1. 概要

入門ガイドの成果物カタログから schedule へ展開する節が、epic を経ない古い流れのままで、空のリポジトリでは strategy を作れない。epic から始める正規の手順に書き直す。

## 2. 入力

- 空のリポジトリで入門ガイドの手順を流すと、schedule strategy generate が `approach_rules`・`owner_rules` の空で止まった（2026-12-01 の確認）。正規の手順は epic から始める（2026-12-01 の利用者の指摘）。

## 3. 完了条件

- 入門ガイドの「成果物カタログから schedule へ展開する」の節を、全体概要ガイドの「schedule で一気に作る流れ」の正規の手順に書き直す。epic の起票（track と範囲）→ 子 todo の catalog-planning で成果物カタログを作る → 子 todo の strategy-planning で strategy（`approach_rules` を含む）を作る → `schedule build` → `exec run --auto --track` の順にし、各段の対話の例とコマンドを今の CLI に合わせる。
- 空のリポジトリ（`npm pack` した今の版を入れたもの）で、書き直した手順を通しで流し、strategy と track が作れて、ready のタスクが出るところまでを確かめる。agent を起動する段は、executor の sandbox で流せなければ手順の確かめに留め、何を確かめたかを個票の対応結果に書く。
- 手順の途中で CLI が止まる点（epic の無い `schedule strategy generate` が `approach_rules`・`owner_rules` の空で止まるなど）は、案内のメッセージで次にすることが分かるかを確かめ、分からなければ直す案を個票の対応結果に書く（CLI の直しは別の項目にする）。
- 英語版の入門ガイドが同じ節を持つ場合は、古くなったことを示す（翻訳の直しは別の項目にする）。
- `npm run -s lint:md`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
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
