---
specdojo:
  id: prj-0001:pjr-pme9-guarded-push-expect-tip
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
  registered_at: "2026-12-02T11:56:43Z"
  due_on: "2026-12-10"
---

# PJR-PME9 guarded-push に送ってよい先端を指定するオプションを足す

## 1. 概要

guarded-push は実行した時点の先端を送るため、dry-run と承認の後に run の統合が commit されると、承認していない commit まで送る。送ってよい先端を指定し、違えば送らずに止まるオプションを足す

## 2. 入力

- 2026-12-02 に、承認した範囲（4dd90bf7bd..074699828c の 43 件）を確かめた直後に EKEJ・ABQ3 の統合が develop に commit され、guarded-push が 636e48077e まで 54 件を送った（確かめる前の 11 件を含む）

## 3. 完了条件

- `src/commands/guarded-push.ts` に、送ってよい先端の commit を指定するオプション（名前は実装で決める。例 `--expect <sha>`）を足す。指定した値と、送る直前のローカルのブランチの先端が一致しないときは、送らずに終了コード 1 で止まり、指定した値と今の先端と、その間の commit の件数を出す。
- 先端の確かめと送信の間に先端が動かないように、確かめは lifecycle の枠（今の guarded-push が取るロック）の中で行い、push には確かめた commit をそのまま渡す（ブランチ名ではなく、確かめた sha を送る）。
- `--dry-run` の出力に、そのまま `--expect` に渡せる先端の sha を出す。
- オプションを付けない場合の動きは今のまま変えない。
- 単体テストまたは統合テストで、一致するときに送ること、一致しないときに送らずに止まること、dry-run が先端の sha を出すことを確かめる。
- コマンドリファレンスの `guarded-push` の説明と、オーケストレーターの指示の push の手順の案（dry-run の sha を `--expect` に渡す）を書く。オーケストレーターの指示（`.agents/` など）は保護された設定のため変えず、案を個票の対応結果に書く。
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
