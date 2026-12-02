---
specdojo:
  id: prj-0001:pjr-fkaa-docs-dev-lock-file-crash
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T12:08:35Z"
  due_on: "2026-12-10"
  block_reason: "parent validation failed: typecheck"
---

# PJR-FKAA docs:dev が実行中の run のロックのファイルを写そうとして落ちる

## 1. 概要

docs:dev の監視が execution/exec/.locks の一時ファイルの変化を kata-staging の syncFile に渡し、写す前にファイルが消えると copyFileSync の ENOENT で開発サーバごと落ちる。syncFile に起動時と同じ複製の除外規則を当て、消えたファイルで落ちないようにする

## 2. 入力

- 2026-12-02 に利用者が npm run docs:dev でページを開くと、ENOENT: copyfile execution/exec/.locks/change-scopes/registry.lock/owner.json → .vitepress/kata-staging/... で落ちた（PJR-03EC の run の実行中）
- v0.12.0 に入れる（2026-12-02 の利用者の判断。PJR-EKEJ の表示の確かめにも要る）

## 3. 完了条件

- `packages/docs-site/.vitepress/kata-staging.ts` の `syncFile` に、起動時の一括の複製と同じ除外の規則（`isStagingSkippedFile`）を当て、実行の記録やロックのファイル（`execution/` の下の `.json`・`.log` など）は閲覧用のツリーへ写さない。
- `syncFile` で、写す前や写す間に元のファイルが消えた（`ENOENT`）ときは落ちずに、消えたものとして閲覧用のツリーからも消す。`ENOENT` 以外のエラーは握りつぶさない。
- mermaid と d2 の監視から呼ばれる経路の両方で、上の扱いが効くようにする。
- 単体テストで、実行の記録の `.json` を写さないこと、写す前に消えたファイルで落ちず閲覧用のツリーからも消えること、ふつうの `.md` は今までどおり写すことを確かめる。
- 作業を終える前に `npm --prefix packages/docs-site run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。`docs:dev` での確かめは、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
