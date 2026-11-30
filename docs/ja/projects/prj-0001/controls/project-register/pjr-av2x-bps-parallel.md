---
specdojo:
  id: prj-0001:pjr-av2x-bps-parallel
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-30T14:33:36Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-AK5V
---

# PJR-AV2X タスク実行の並行（P-07）の BPS を作る

## 1. 概要

業務プロセス領域 P-07 の BPS（bps-parallel-required・bps-parallel-isolation-work・bps-parallel-sync-integration・bps-parallel-main-promotion）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-parallel-required`・`bps-parallel-isolation-work`・`bps-parallel-sync-integration`・`bps-parallel-main-promotion` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-07 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
