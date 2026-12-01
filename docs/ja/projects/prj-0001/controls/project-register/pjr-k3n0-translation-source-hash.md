---
specdojo:
  id: prj-0001:pjr-k3n0-translation-source-hash
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T13:52:55Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T16:13:04Z"
  conclusion: 翻訳の古さの判定を、translated_from の正本の中身のハッシュと日付で行うようにし、commit のハッシュに頼らないようにした。古い commit だけの翻訳も読める。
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

| No  | 作業                               | 担当 | 状態 | メモ                              |
| --- | ---------------------------------- | ---- | ---- | --------------------------------- |
| 1   | 鮮度判定と単体テスト               | DEV  | done | 正本全体の SHA-256 と翻訳日を使用 |
| 2   | schema・標準・運用の更新           | DEV  | done | 旧形式を受理し判定不能として表示  |
| 3   | 他の commit 記録の追跡可能性の調査 | DEV  | done | 下記に不足と改善案を記録          |

## 5. 対応結果

- grade の `content_hash` と同じファイル全体をハッシュ化する。frontmatter の変更も翻訳に影響し得て、既存の算出範囲と一致するため。作業中の未コミット変更も比較する。
- 旧 `commit` のみの翻訳は読み込むが鮮度不明とする。自動移行道具は設けず、prj-0001 の翻訳 67 件にも書き足さない。現在の正本のハッシュを無条件に記録すると未反映の変更を見逃すため、翻訳内容を確認・更新した際に記録する。
- 登録簿イベントの `legacy_commit` はイベントの `ts` と項目別ファイルから日付・ID をたどれるが、旧 commit の差分自体は履歴が失われると復元できない。必要なら移行時に変更内容の要約を保存する案がある。
- プロダクト統合の記録は result の表に項目の trace key、記録日、commit があり、関連 commit に `Refs:` を付ける。ただし履歴消失後に commit の内容は復元できない。必要なら統合時の変更概要を別途保存する案がある。
- exec 比較の `base_commit` は比較記録の `created_at` と `task_id` から日時・対象をたどれるが、基準の正確な内容は commit が失われると再現できない。必要なら基準の内容ハッシュやスナップショットを保存する案がある。これらの案は本件では実装しない。
- 保護された設定の変更は不要。
- 旧 integration test は Git 履歴を使う判定が不要になったため削除し、中身が同じ・異なる・旧形式の場合と正本欠落、ロケール選択、案内の検証を `tests/src/docs/translation-staleness.test.ts` に移した。

### CHANGELOG に書く事項

- Changed: 翻訳の鮮度判定を正本の SHA-256 に変更し、旧形式は確認が必要な翻訳として表示する。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]
