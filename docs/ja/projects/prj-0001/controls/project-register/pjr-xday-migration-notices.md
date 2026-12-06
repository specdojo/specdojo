---
specdojo:
  id: prj-0001:pjr-xday-migration-notices
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T00:11:20Z"
  due_on: "2026-12-24"
  block_reason: "parent validation failed: test-unit"
---

# PJR-XDAY 版に付けて配る「移行のお知らせ」を作り、当てはまる project の登録簿に起票できるようにする

## 1. 概要

npm の package に機械で読める移行のお知らせ（ID・対象の版・当てはまるかの判定・すること・完了の確かめ方）を入れ、update の後と doctor で当てはまるものを示し、自分の登録簿に todo として起票できるようにする。最初のお知らせは古い置き場の実行記録の移行（dist/migrations/migrate-run-records.js）にする

## 2. 入力

- 利用者の判断（2026-12-06）: 利用側の project に移行を伝える仕組みを、global handoff ではなく版に付けて配るお知らせとして作る。担当は DEV、期限は 12/24
- きっかけ: prj-0002 は PJR-VJK8 で古い置き場の実行記録を移した。ほかの project（0.10.0・0.13.0 で、`external_projects` に無い）にも移行を伝えたいが、相手の登録簿に書き込めず、移行が要るかも project ごとに違う
- オーケストレーターの案（利用者が了承）: お知らせの定義を package に入れる（例: templates/notices/`<id>.yaml`）。specdojo update の後と specdojo doctor で、当てはまるお知らせを project ごとに示す。specdojo notices apply --project `<id>`（名前は仮）で当てはまるお知らせを todo として起票し、お知らせの ID を個票に残して 2 回は起票しない。オーケストレーターの定義と skill specdojo-onboarding のセッションの始めの手順に、doctor を流してお知らせがあれば起票を提案することを足す

## 3. 完了条件

- お知らせの定義の形（ID・題・対象の版の範囲・当てはまるかの判定・すること・完了の確かめ方・起票する todo の題と完了条件の雛形）を決め、schema を作る。置き場は package に入る場所にし、`package.json` の `files` を変える必要があれば、保護された設定のため案を書く。
- 判定は、宣言的な条件（ファイルやディレクトリの有無、設定のキーの有無など）で書けるようにし、任意のコマンドを流す判定は持たない（配った定義から利用者の環境で勝手にコマンドを流さないため）。
- `specdojo update` の後と `specdojo doctor` で、設定の各 project について当てはまるお知らせを示す。当てはまらない project には出さない。既に起票した、または完了したお知らせは出さない（どこで見分けるかを決めて書く）。
- 当てはまるお知らせを自分の登録簿に todo として起票するコマンドを作る（名前は既存のコマンドの付け方に合わせて決め、理由を書く）。`--dry-run` で起票の中身を示す。お知らせの ID を個票に残し、同じお知らせを 2 回は起票しない。
- 最初のお知らせとして、古い置き場（`execution/exec/plans`・`results`・`evidence`）の実行記録の移行を書く。判定は古い置き場にファイルがあること、することは `node node_modules/specdojo/dist/migrations/migrate-run-records.js --project <id> --dry-run` から始める手順、完了の確かめ方は `exec validate --records-only` と、移せない記録が古い置き場に残ることの説明。
- オーケストレーターの定義（`.agents/specdojo-orchestrator.agent.md` の「セッションの始めと終わり」）と skill `specdojo-onboarding` に、`doctor` を流してお知らせがあれば起票を提案することを足す案を書く（保護された設定のため、全文の案を個票の対応結果と報告の `handoff` に書く）。
- 単体テストと統合テスト（一時的なリポジトリに古い置き場の記録を置いて、示す・起票する・2 回目は起票しない・当てはまらない project には出さない）で確かめる。
- コマンドリファレンスと、版を上げる手順のガイドに使い方を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
