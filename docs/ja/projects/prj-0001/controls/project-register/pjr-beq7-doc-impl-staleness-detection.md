---
specdojo:
  id: prj-0001:pjr-beq7-doc-impl-staleness-detection
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-05T00:46:19Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-PSXJ
---

# PJR-BEQ7 実装が変わったときに古くなった文書に気づく仕組みと、文書と実装の対応の書き場所を決める

## 1. 背景

文書と実装の対応はカタログの evidence_refs を正本とし path#symbol で範囲を絞れるようにする案と、照らした版の記録・古くなった文書の一覧・警告の仕組みを決める（PJR-PSXJ の案 C の続き）

## 2. 入力

- 利用者の依頼（2026-12-05）: 実装が変わったときに古くなった文書に気づきたい。`evidence_refs` に対応を書くやり方が適切か、ソースコードのコメントに埋め込む案もあるが、成果物がソースコードに限られない場合もあるので悩ましい
- 利用者の判断（2026-12-05）: オーケストレーターの案の方向（書き場所は `evidence_refs` を正本に path#symbol を足し、将来コメントを任意の補助にする。照らした版の記録・一覧・警告を作る）で decision を起票する。担当は ARC、期限は 12/17
- これまでの決定: PJR-PSXJ（2026-11-03）は案 A（`evidence_refs` の存在しないパスと re-export を警告、カタログの見直しで本体を確認）を採り、案 B（参照の置き換え）と案 C（照合した版の記録と根拠が変わった文書の一覧）を後に回した。PJR-ABBM・PJR-VEQ4 で A と陳腐化の検知を実装済み。PJR-RJV2 でトレースの表は生成のビューにすると決め、要求→仕様（trace specs）と要求→テスト（test-docs generate）を実装済み
- オーケストレーターの調べ（2026-12-05）: `evidence_refs` はカタログで 140 か所、kind は implementation。schema（dct.schema.yaml）では retrofit のタスクが読む根拠として定義され、ファイル単位。文書どうしの関係は frontmatter（`based_on`・relations.satisfies）にある。grade の結果は文書の `content_hash` を持つ

## 3. 検討した選択肢

| 選択肢 | 内容   | 利点   | 懸念   |
| ------ | ------ | ------ | ------ |
| A      | _TODO_ | _TODO_ | _TODO_ |

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
