---
specdojo:
  id: prj-0001:pjr-b9fc-denial-detection-false-positive
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T11:52:20Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-WG00
---

# PJR-B9FC executor の出力に引用した文書の行を、ツールの権限の拒否と誤って判定して run を止める

## 1. 課題内容

runner は executor の出力の各行を権限の拒否の文言のパターンと照らすため、executor が grep の結果などで文書の行（拒否の文言の説明を含む行）を出力に貼ると、拒否が起きていなくても run を waiting にする。PJR-WG00 の 1 回目がこれで止まった。provider の実際の拒否だけを数えるよう直す

## 2. 入力

- 利用者の判断（2026-12-05）: WG00 で起きた権限の拒否の誤検知を直す issue を起票する。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: WG00 の 1 回目は「1 tool permission denial(s) in executor output (first: docs/ja/specdojo/guides/exec-config-guide.md:704:- edit の executor が `complete` と報告しても、…)」で waiting になった。executor が grep の結果として貼ったガイドの行で、実際の拒否ではない
- 検出の実装: src/exec/executor-outcome-checks.ts の toolPermissionDenials が、報告の封筒（`specdojo_executor_evidence`）を除いた出力を行ごとに `PERMISSION_DENIAL_PATTERNS`（opencode の deny、Claude Code の「Permission to use … has been denied」「requested permission … but you haven't granted it」）と照らす。行がどこから来たか（provider の実際のツール結果か、ファイルの中身や grep の結果か）を区別しない
- 似た誤検知の前例: rate limit の検出が成果物の本文の「rate limit」などで誤検知した（オーケストレーターのメモ）。今回は権限の拒否で同じ種類の問題が起きた

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                  |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 権限の拒否の検出が、executor の出力のどの行でもパターンに合えば拒否と数え、ファイルの中身や grep の結果を引用した行と、provider の実際の拒否を区別しない                                                              |
| 対応策   | provider の実際のツール結果に出た拒否だけを数える。構造化された出力（JSON の stream など）がある provider はそこから判定し、無い provider は引用の行（`path:line:` で始まる grep の結果、コードの書式の中など）を除く |
| 依存事項 | なし                                                                                                                                                                                                                  |
| 完了条件 | 下の一覧                                                                                                                                                                                                              |

完了条件:

- provider ごと（claude・codex・opencode・copilot・antigravity）に、executor の出力のどこに実際の権限の拒否が出るかを調べて表にし、個票の対応結果に書く。`exec-defaults.yaml` の command_template が出力の形（`--output-format` など）をどう決めているかも書く。
- `toolPermissionDenials` を、実際の拒否だけを数えるよう直す。構造化された出力から判定できる provider はそれを使い、できない provider では引用の行（`<path>:<行番号>:` で始まる grep の結果、Markdown のコードの書式の中、ファイルの中身として貼った部分など）を除く。実際の拒否を見逃さないことを優先し、除く条件は狭くする。
- 単体テストで次を確かめる。PJR-WG00 の 1 回目と同じ形（grep の結果として貼ったガイドの行）は数えない。PJR-08EK などで観測した実際の opencode・Claude Code の拒否の行は今までどおり数える。
- rate limit の検出にも同じ種類の誤検知の経路が残っていないかを確かめ、残っていれば同じ考え方で直すか、別の項目にする案を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
