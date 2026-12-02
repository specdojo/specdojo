---
specdojo:
  id: prj-0001:pjr-f2hr-opd-sample-deprecate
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
  registered_at: "2026-12-02T11:22:33Z"
  completed_at: "2026-12-02T11:28:55Z"
  conclusion: opd-sample を id を変えず deprecated にし、H1 と移行先の案内に縮小して archive/ja/specdojo/trash/ へ移した。dct-kata.yaml の path を直した。catalog validate の opd-sample の WARN が消え、exec validate が通ることを確かめた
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

| No  | 作業                                                     | 担当 | 状態 | メモ                                                                                  |
| --- | -------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------- |
| 1   | opd-sample を `status: deprecated` にして archive へ移す | DEV  | done | `archive/ja/specdojo/trash/opd-sample.md`                                             |
| 2   | dct-kata.yaml の `opd-sample` の `path` を移動先へ直す   | DEV  | done | `catalog validate` は error なし                                                      |
| 3   | 型の schedule の確認                                     | DEV  | done | strategy と track は未変更。`exec validate` は参照で失敗しない                        |
| 4   | 検証の起動                                               | DEV  | done | `lint:md`・`catalog validate`・`exec validate` を通した。親の検証は runner が実行する |

## 5. 対応結果

- `docs/ja/specdojo/samples/opd-sample.md` を、`id` を変えず `status: deprecated` にして H1 と移行先の案内だけへ縮小し、`archive/ja/specdojo/trash/opd-sample.md` へ移した。
- 置き場の理由: `deliverable trash` は `docs/ja/product/**` と `docs/ja/projects/<project-id>/**` だけを扱い、kata（`docs/ja/specdojo/**`）には trash の決まりが無い。docs-structure-guide が旧文書を `docs/` の外の `archive/` に置くと定めているため、`archive/ja/product/trash/` に倣って `archive/ja/specdojo/trash/` とした。
- dct-kata.yaml の `opd-sample` は `local_id` を維持し、`path` を `/archive/ja/specdojo/trash/opd-sample.md` に直した。
- 型の schedule の kata-review-all は書き換えていない。
- SpecDojo 自身のリポジトリの `catalog validate` で、`opd-sample` の「no rulebook declares it」の WARN が出なくなった。
- 残課題: なし。`deliverable trash` が kata の配置に対応していないため、必要なら別の項目で扱う。

### 5.1. CHANGELOG に書く事項

- 区分: Deprecated
- 文案: 単冊の形の `opd-sample` を非推奨にし、`docs/ja/specdojo/samples/` から外した。運用方針・設計の sample は分冊の `opd-index-sample` などを参照する。

## 6. 関連ドキュメント

- `specdojo:opd-sample`
- `specdojo:opd-rulebook`
