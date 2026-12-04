---
specdojo:
  id: prj-0001:pjr-790v-bundled-sample-warn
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
  registered_at: "2026-12-02T10:51:24Z"
  completed_at: "2026-12-02T11:16:40Z"
  conclusion: 利用者のリポジトリでは配布物の sample の WARN を出さないようにした（判定は isBundledPackagePath に共通化）。空のリポジトリで catalog validate・exec refresh の WARN が 0 件になり、SpecDojo 自身のリポジトリでは 4 件出ることを確かめた
  derived_from:
    - PJR-G434
---

# PJR-790V rulebook が宣言しない配布物の sample の WARN を利用者のリポジトリで出さない

## 1. 概要

rulebook が宣言しない sample を知らせる `WARN:`（`src/catalog/build.ts`）は、npm package の中の sample も対象にしている。そのため、利用者が直せない配布物の sample の WARN が、利用者のリポジトリの `catalog validate`・`exec run`・`exec refresh` のたびに出る。利用者のリポジトリでは、利用者のリポジトリにある sample（eject したものと project が書いたもの）だけを対象にする。

## 2. 入力

- 2026-12-02 に空のリポジトリで入門ガイドの第5章を通したとき、npm package の sample の WARN が利用者の操作のたびに出た（PJR-G434 の確かめ）

## 3. 完了条件

- rulebook が宣言しない sample の `WARN:` を、利用者のリポジトリでは npm package から読む sample について出さない。利用者のリポジトリにある sample（eject したもの、project が書いたもの）は、これまでどおり対象にする。
- SpecDojo 自身のリポジトリ（package root と repository root が同じ）では、これまでどおりすべての sample を対象にし、WARN を出す。配布物の sample の不整合は、ここで見つける。
- 配布物かどうかの判定は、PJR-QQYH で `src/schedule/approach.ts` に入れた判定と同じ考え方にする。共通にできるなら共通の関数にまとめてよい。
- 単体テストで、利用者のリポジトリでの配布物の sample（出さない）、利用者のリポジトリにある宣言の無い sample（出す）、SpecDojo 自身のリポジトリ（出す）の 3 つを確かめる。
- 今 WARN が出ている 4 つの sample（`cdfd-uc-lanes-sample`・`cdfd-lanes-sample`・`cdfd-overview-lanes-sample`・`opd-sample`）は、この項目では消したり宣言したりしない。レーンの比較版の 3 つは PJR-JH69 の判断待ちで、`opd-sample` は扱いを調べて個票の対応結果に案を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- 空のリポジトリでの確かめは、executor の sandbox で流せなければ流さず、統合の後にオーケストレーターが行う。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                                                    |
| --- | ---------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------- |
| 1   | 配布物の sample を WARN の対象から外す判定を実装する | DEV  | done | 判定を `isBundledPackagePath`（`src/shared/package-paths.ts`）へ共通化し、`src/catalog/build.ts` で使う |
| 2   | 単体テストで 3 つの場合を確かめる                    | DEV  | done | `tests/src/kata/kata.test.ts` に 3 件、`tests/src/shared/package-paths.test.ts` に判定の 3 件を足した   |
| 3   | `opd-sample` の扱いを調べ、案を対応結果に書く        | DEV  | done | 対応結果の「`opd-sample` の扱いの案」に書いた                                                           |
| 4   | 検査と親の検証を通す                                 | DEV  | done | 対象のテストを `npx vitest run` で通した。typecheck・lint:ts・test:unit・lint:md は親の runner が流す   |

## 5. 対応結果

### 5.1. 実施内容

- PJR-QQYH で `src/schedule/approach.ts` に入れた配布物の判定（`isBundledKataPath`）を、`src/shared/package-paths.ts` の `isBundledPackagePath` へ移して共通にした。package root と repository root が同じとき（SpecDojo 自身のリポジトリ）は配布物とみなさず、そうでなければ package root の下にあるパスを配布物とみなす。`approach.ts` はこの関数を使う。
- `validateRulebookKata`（`src/catalog/build.ts`）の「sample をどの rulebook も宣言していない」の `WARN:` を、配布物の sample には出さないようにした。利用者のリポジトリにある sample（eject したもの、project が書いたもの）は、これまでどおり対象にする。eject した sample は利用者のリポジトリ側が先に列挙されるため、同じ名前の配布物の sample より先に判定される。
- rulebook が宣言しないファイルの WARN のうち、ほかの種類（recipe・template、宣言の先が無いもの）は完了条件の範囲外のため変えていない。
- 4 つの sample（`cdfd-uc-lanes-sample`・`cdfd-lanes-sample`・`cdfd-overview-lanes-sample`・`opd-sample`）は消しも宣言もしていない。SpecDojo 自身のリポジトリでは、これまでどおり WARN が出る。

### 5.2. 確かめたこと

- `tests/src/kata/kata.test.ts`: 利用者のリポジトリでの配布物の宣言の無い sample（出さない）、利用者のリポジトリにある宣言の無い sample（出す）、SpecDojo 自身のリポジトリ（出す）の 3 件を足した。
- `tests/src/shared/package-paths.test.ts`: `isBundledPackagePath` の 3 件（package の下・利用者のリポジトリ・package root と repository root が同じ）を足した。
- `npx vitest run tests/src/kata/kata.test.ts tests/src/shared/package-paths.test.ts tests/src/schedule` は 107 件すべて通った。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` は、親の runner が流す。
- 空のリポジトリでの確かめ（入門ガイドの第5章を通して WARN が出ないこと）は sandbox で流していない。統合の後にオーケストレーターが行う。

### 5.3. `opd-sample` の扱いの案

- 経緯: `opd-rulebook` は T-KATA-SLIM-2（commit `f7f28d7b92`）で運用ドメインごとの分冊（`opd-<term>`）を定める内容に書き直され、`sample` の宣言は `specdojo:opd-sample` から分冊の sample（`opd-access-control-sample`・`opd-incident-management-sample`・`opd-monitoring-sample`）へ替わった。index の sample は `opd-index-rulebook` の側にある。
- 現状: `opd-sample.md` の章立て（目的と適用範囲・入力情報・記述内容・最小記述例・未解決事項）は、今の `opd-rulebook` の本文構成（概要・差分を持つ章・関連ドキュメント導線）と合わない。書き直し前の単冊の形が残ったものと見られる。
- 案: `docs/ja/specdojo/samples/opd-sample.md` を消し、`dct-kata.yaml` の `opd-sample` の項目と、それを参照する schedule の定義を合わせて外す。rulebook に宣言し直す案は、分冊の sample と内容が重なるため採らない。別の登録簿項目で扱う。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: 利用者のリポジトリで、rulebook が宣言しない npm package の sample について `catalog validate`・`exec run`・`exec refresh` のたびに `WARN:` を出していたのを止めた。利用者のリポジトリにある sample は、これまでどおり知らせる。

## 6. 関連ドキュメント

- PJR-G434（入門ガイドの確かめで本項目を見つけた）
- PJR-QQYH（配布物の判定を入れた項目）
- PJR-JH69（レーンの比較版の sample の判断）
- [[specdojo:opd-rulebook|運用方針・設計 作成ルール]]
