---
specdojo:
  id: prj-0001:pjr-f2hr-opd-sample-deprecate
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:22:33Z"
  derived_from:
    - PJR-790V
---

# PJR-F2HR 書き直し前の形が残った opd-sample を非推奨にする

## 1. 概要

opd-rulebook が分冊の sample を宣言するようになり、単冊の形の opd-sample は rulebook から宣言されないまま配布物に残っている。非推奨にし、カタログと型の schedule の参照を整理する

## 2. 入力

- PJR-790V の対応結果の opd-sample の扱いの案を採る（2026-12-02 の利用者の判断）。rulebook に宣言し直す案は、分冊の sample と内容が重なるため採らない
- 参照しているもの: dct-kata.yaml の opd-sample の項目、型の schedule の kata-review-all の strategy と track

## 3. 完了条件

- `docs/ja/specdojo/samples/opd-sample.md` を、ID とファイル名の標準の非推奨化の規則（id は変えず、`status: deprecated` にして trash へ移す）に従って非推奨にする。kata に trash の置き場の決まりが無い場合は、標準と `deliverable trash` の実装を確かめて置き場を決め、理由を個票の対応結果に書く。
- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-kata.yaml` の `opd-sample` の項目を、カタログの非推奨の扱いに合わせて直す。`catalog validate` を通す。
- 型の schedule の kata-review-all は終わった track のため、strategy と track は書き換えない。`exec validate` が非推奨にした sample の参照で失敗する場合だけ、最小の直しを行い、理由を対応結果に書く。
- `npm run -s lint:md`・`specdojo catalog validate`・`specdojo exec validate` を通し、親の検証を通す。
- SpecDojo 自身のリポジトリの `catalog validate` で、`opd-sample` の「no rulebook declares it」の WARN が出なくなることを確かめる。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
