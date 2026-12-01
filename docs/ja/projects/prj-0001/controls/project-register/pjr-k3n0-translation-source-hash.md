---
specdojo:
  id: prj-0001:pjr-k3n0-translation-source-hash
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T13:52:55Z"
  due_on: "2026-12-10"
  block_reason: "parent validation failed: lint-fm-changed, test-docs, test-unit"
---

# PJR-K3N0 翻訳の古さの判定を、commit のハッシュから正本の中身のハッシュに置き換える

## 1. 概要

translated_from.commit は履歴を移す・消すと判定できなくなる。翻訳した時点の正本の中身のハッシュと日付で古さを判定し、commit のハッシュに頼らないようにする。

## 2. 入力

- なるべく git の commit のハッシュに頼らない設計にする（2026-12-01 の利用者の方針）。判定に commit のハッシュを使っているのは翻訳の古さの判定だけで、ほかの記録は参照が読めなくなるだけである（2026-12-01 の調べ）。

## 3. 完了条件

- 翻訳の古さの判定を、commit のハッシュから正本の中身のハッシュに置き換える。翻訳の frontmatter の `translated_from` に、翻訳した時点の正本の本文のハッシュ（例 `source_hash`、SHA-256）と日付を記録し、`index stale-translations` は正本の今のハッシュと比べて古さを判定する。ハッシュの範囲（frontmatter を含めるか）は、grade の `content_hash` と揃えるかを executor が決め、理由を書く。
- 既にある `translated_from.commit` だけの翻訳も読めるようにする。移行のため、今の正本と同じ中身なら `source_hash` を書き足す道具（または `--write` などの指定）を用意するかを executor が決める。prj-0001 の翻訳 67 件の扱い（書き足すか）を個票の対応結果に書く。
- 古いと判定したときの案内は、git の差分の代わりに、翻訳した日付から後の正本の変更を見る方法を示す。
- 文書メタ情報の標準と schema の `translated_from` の定義、翻訳の運用を書いたガイドを直す。
- 記録に残す commit のハッシュ（登録簿のイベントの `legacy_commit`、統合の記録の `commit`、exec の試行の比較の `base_commit` など）について、ハッシュだけでなく日付と登録簿の項目 ID（`Refs:`）でもたどれるかを調べ、足りないものを個票の対応結果に書く（直すのは翻訳の判定だけとし、ほかは案に留める）。
- 単体テストで、中身が同じ・変わった・`source_hash` の無い古い翻訳の 3 つの場合を確かめる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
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
