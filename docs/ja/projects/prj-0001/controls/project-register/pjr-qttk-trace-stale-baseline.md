---
specdojo:
  id: prj-0001:pjr-qttk-trace-stale-baseline
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-05T04:58:09Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T05:30:06Z"
  conclusion: evidence_refs に任意の symbol（トップレベルの関数・クラスなど、TypeScript・JavaScript だけ）を足し、prettier の typescript-estree で整形を除いた構文の単位のハッシュを取る。照らした版の記録（evidence_baseline）を grade の結果に置き、grade の pass と trace confirm（理由と --by を残す）で更新する。trace stale が、変わった・足した・外した根拠と、その後に根拠を変えた commit を一覧にする。今のリポジトリでは記録はまだ 0 件（no-baseline 66）
  derived_from:
    - PJR-BEQ7
---

# PJR-QTTK 照らした版の記録と、古くなった文書の一覧（trace stale）を作る（BEQ7 の 1）

## 1. 概要

evidence_refs に任意の項目 symbol を足し、文書を照らしたとき（grade の pass・人の確認）に根拠の内容のハッシュを記録して、今の実装と比べて根拠が変わった文書を一覧にするコマンドを作る

## 2. 入力

- 利用者の判断（2026-12-05）: BEQ7 を推奨どおり決め、実装を 2 件の todo に分けて v0.13.0 に含める。担当は ARC、期限は 12/17
- BEQ7 の決定: 対応はカタログの `evidence_refs` を正本とし、要素に任意の項目 symbol を足して範囲を絞る（path#symbol は採らない）。別のリポジトリの実装は path: `<repo>`:`<path>` と symbol の組。照らした版の記録は grade の結果に足す案を第一とし、grade の pass または人の確認（理由を残す確認のコマンド）で更新する。TypeScript は関数・クラスの単位でハッシュを取り、整形だけの変更は無視する。コード以外はファイル全体のハッシュ
- PJR-KGZY で共通の解決（src/shared/repo-ref.ts・repo-resolver.ts）を実装済み。`evidence_refs` の `<repo>`:`<path>` の存在と re-export の検査は宣言したリポジトリの中で行う。手元に無いリポジトリは requireAvailable で誤りにする。宣言したリポジトリの文書の grade の結果の参照は KGZY で据え置いた

## 3. 完了条件

- 成果物カタログの schema（`dct.schema.yaml` の `EvidenceRef`）に任意の項目 `symbol` を足す。`catalog validate` は、`symbol` があるとき、そのファイル（`<repo>:<path>` を含む）に該当の関数・クラス・export があるかを確かめ、無ければ誤りにする。TypeScript 以外のファイルに `symbol` を書いた場合の扱いを決めて書く。
- 文書を照らしたときの記録（baseline）を残す。記録には、文書の `content_hash` と、各 `evidence_refs` の根拠のハッシュ（`symbol` があればその部分、TypeScript は整形を除いた構文の単位、それ以外はファイル全体）、照らした時刻と手段（grade の run id か、人の確認と理由）を持たせる。置き場は grade の結果を第一とし、別に置く場合は理由を書く。
- grade が pass を出したときに記録を更新する。人が「文書は直さなくてよい」と判断したときに、理由を残して記録を更新するコマンドを作る（名前は既存のコマンドの付け方に合わせて決める）。
- 記録と今の実装を比べ、根拠が変わった文書を一覧にするコマンド（例: `trace stale`）を作る。一覧には、文書・変わった根拠（ファイルと symbol）・記録の時刻と、その後に根拠を変えた commit を出す。記録の無い文書は別に数える。
- 単一のリポジトリと、宣言したリポジトリ（`<repo>:<path>`）の両方で動くことを、単体テストと統合テスト（実際の Git の変更で一覧に出ること・整形だけの変更では出ないこと）で確かめる。
- コマンドリファレンス・dct の rulebook（`evidence_refs` の書き方）・関係するガイドに、`symbol` と記録と一覧の使い方を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` を通し、親の検証を通す。保護された設定を変える必要があれば、案を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                                                            | 担当 | 状態 | メモ                                                                                            |
| --- | ------------------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------- |
| 1   | `EvidenceRef` に任意の `symbol` を足し、`catalog validate` で宣言の有無・re-export・ファイルの種類を確かめる                    | ARC  | done | `dct.schema.yaml`・`src/catalog/build.ts`・`src/shared/evidence-hash.ts`                        |
| 2   | 根拠のハッシュ（TypeScript・JavaScript は構文木、`symbol` はその宣言、ほかはファイル全体）と baseline を grade の結果に持たせる | ARC  | done | `src/shared/evidence-baseline.ts`・`grade-result.schema.yaml`・`src/shared/grade-result.ts`     |
| 3   | grade の `pass` で baseline を更新し、`trace confirm` で人の確認を理由つきで記録する                                            | ARC  | done | `src/grade/apply.ts`・`src/grade/run.ts`・`src/trace/stale.ts`・`src/trace/command.ts`          |
| 4   | `trace stale` で根拠が変わった文書・根拠・baseline の時刻・その後の commit を一覧にし、baseline の無い文書を別に数える          | ARC  | done | `src/trace/stale.ts`                                                                            |
| 5   | 単一のリポジトリと宣言したリポジトリで、単体テストと統合テスト（実際の Git の変更・整形だけの変更）を足す                       | ARC  | done | `tests/src/shared/evidence-hash.test.ts`・`tests/src/trace/`・`tests/src/catalog/build.test.ts` |
| 6   | コマンドリファレンス・dct の rulebook・レビューガイドに書く                                                                     | ARC  | done | 「trace」の章、`evidence_refs` の記述ガイド、grade の鮮度の段落                                 |
| 7   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` と親の検証を通す   | ARC  | open | executor の sandbox では親の検証の対象を走らせない規約のため、親の runner の結果で確かめる      |

## 5. 対応結果

### 5.1. 実施内容

- 成果物カタログの `evidence_refs` に任意の `symbol` を足した。書けるのは、トップレベルの関数・クラス・interface・type・enum・変数・export の名前（既定の export は `default`）と `Class.member` である。`catalog validate` は、宣言の無い `symbol`、転送（re-export）だけの `symbol`、ディレクトリの `symbol` をエラーにする。同じファイルは `symbol` 違いなら並べて書ける。
- TypeScript 以外のファイルの扱い: TypeScript・JavaScript（`.ts` `.tsx` `.mts` `.cts` `.js` `.jsx` `.mjs` `.cjs`）以外のファイルに `symbol` を書くと `catalog validate` のエラーにする。範囲を絞れない根拠を絞ったように見せないためである。それらのファイルはファイル全体を根拠にする。
- 構文の解析には、実行時の依存にある prettier の TypeScript パーサー（typescript-estree）を使った。`typescript` は devDependency のため使わず、依存も足していない。ハッシュは構文木から位置・コメント・リテラルの綴り（`raw`）を除いて取るため、空白・改行・コメント・引用符・末尾のカンマ・セミコロン・余分な括弧の違いでは変わらない。
- baseline（`evidence_baseline`）は grade の結果に置いた。照らした時刻・手段（`grade` か `confirm`）・grade の run id か確認した人と理由・文書の `content_hash`・根拠ごとのハッシュを持つ。grade の `pass` で更新し、`pass` 以外では前の baseline を残す。根拠のリポジトリが手元に無いときは警告して前の baseline を残し、grade の結果は書く。
- 人の確認のコマンドは `trace confirm <path> --reason <text> --by <name>` とした。`trace specs` と同じ `trace` のグループにまとめ、`--by` は exec などと同じ付け方にした。grade の結果が無い文書は先に grade するよう求めてエラーにする。
- `trace stale` は、変わった根拠（`changed`）、カタログに足した根拠（`added`）、外した根拠（`removed`）を、baseline の時刻・手段と、その後に根拠のファイルを変えた commit（根拠のリポジトリの `git log --since`）とともに出す。baseline の無い文書（`no-baseline`）、まだ書かれていない文書（`not-created`）、リポジトリが手元に無く比べられない文書（`unavailable`）は別に数える。`--json`・`--verbose`・`--fail-on-stale` を持つ。
- このリポジトリで `trace stale --project prj-0001` を試し、`checked=0 stale=0 no-baseline=66 not-created=54 unavailable=1` になった。baseline はこれからの grade の `pass` と `trace confirm` で溜まる。`unavailable` の 1 件は `specdojo.id` の無い `.github/instructions/typescript.instructions.md` で、grade の結果を持てない。

### 5.2. 成果物

- 実装: `src/shared/evidence-hash.ts`（新規）・`src/shared/evidence-baseline.ts`（新規）・`src/trace/stale.ts`（新規）・`src/trace/command.ts`・`src/catalog/build.ts`・`src/grade/apply.ts`・`src/grade/run.ts`・`src/grade/targets.ts`・`src/shared/catalog-render.ts`・`src/shared/grade-result.ts`
- schema: `docs/specdojo/schemas/v1/dct.schema.yaml`（`EvidenceRef.symbol`）・`docs/specdojo/schemas/v1/grade-result.schema.yaml`（`evidence_baseline`）
- テスト: `tests/src/shared/evidence-hash.test.ts`・`tests/src/trace/stale.test.ts`・`tests/src/trace/stale.integration.test.ts`・`tests/src/catalog/build.test.ts`
- 文書: [[specdojo:command-reference|コマンドリファレンス]]（「trace」）・[[specdojo:dct-rulebook|dct rulebook]]（`evidence_refs`）・[[specdojo:review-guide|レビューガイド]]（grade の鮮度）

### 5.3. 残課題

- `trace stale` の commit はファイルの単位で出す。`symbol` に関係しない commit も含む（`git log -L` で宣言の単位に絞るのは重いため採らなかった）。
- 宣言したリポジトリの文書の grade の結果は、既存の `gradeResultPathForDocument` の置き場（`results/<repo>/`）を使った。KGZY で据え置いた参照の整理は扱っていない。
- 保護された設定の変更は要らなかった。
- `src/grade/apply.ts` の `applyGradeSubmission` は以前から `max-lines-per-function` の警告（215 行）があり、baseline の呼び出しで 216 行になった。処理は別の関数に出してある。

### 5.4. CHANGELOG に書く事項

- 区分: 追加
- 文案: `trace stale` と `trace confirm` を足しました。成果物カタログの `evidence_refs` に任意の `symbol` を書いて根拠を関数・クラスの単位に絞れ、grade の `pass` または `trace confirm`（理由を残す人の確認）で根拠のハッシュを grade の結果に記録します。`trace stale` は記録と今の実装を比べ、根拠が変わった文書と、その後に根拠を変えた commit を一覧にします。TypeScript・JavaScript は構文木で比べるため、整形だけの変更では一覧に出ません。宣言したリポジトリ（`<repo>:<path>`）の根拠にも使えます（PJR-QTTK）。

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-beq7-doc-impl-staleness-detection]]
- 共通の解決: [[prj-0001:pjr-kgzy-repo-docid-common-resolver]]
- 使い方: [[specdojo:command-reference|コマンドリファレンス]]・[[specdojo:dct-rulebook|dct rulebook]]・[[specdojo:review-guide|レビューガイド]]
