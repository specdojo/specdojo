---
specdojo:
  id: prj-0001:pjr-4fzy-post-split-audit-cleanup
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-07T03:53:54Z"
  due_on: null
  derived_from:
    - PJR-6MVW
    - PJR-BNMA
  depends_on:
    - PJR-S3PZ
---

# PJR-4FZY 移した後でよい監査の指摘をまとめて直す

## 1. 概要

PJR-6MVW（Fable）と PJR-BNMA（sol）の再監査、PJR-R2R4 の監査で「移した後でよい」とした低・中の指摘をまとめて扱う。分割の後に `specdojo-cli`・`specdojo-specdojo` のそれぞれで直す。PJR-S3PZ の作業 26。

## 2. 入力

- 利用者が 2026-12-07 に、PJR-S3PZ の作業 26 として起票を承認した。流すのは移した後

## 3. 完了条件

1. 次の指摘を、移した後のリポジトリで直すか、直さない理由を個票の対応結果に書く。各指摘の根拠は PJR-6MVW・PJR-BNMA・PJR-R2R4 の対応結果にある。
   - NAM-08: `watch/diagnoses/`・`grade/criteria/`・`grade/pipeline/`・`conventions/` を、plan・result ライフサイクルガイドの「記録の置き場と名前の一覧」に足す。
   - NAM-10: 1,000 行を超える `src/` のファイル（10 件）を、分ける候補として一覧にする。
   - URL-05: `project-move-guide.md`・`CHANGELOG.md` に残る古い URL を直す。
   - POL-05: `SECURITY.md`・issue と PR の雛形を置くかを決める。
   - OTH-04: 技術スタックの文書（`tsd-index.md`）の版の表記を今の依存にそろえる。
   - STR-05・NEW-06: `eslint.config.js` の `srcFeatureDirectories` に `migrations`・`notice`・`test-docs`・`trace` を足し、出た違反を直す。
   - NEW-05: `packages/docs-site/.vitepress/archive-links.ts` とそのテストを消し、`config.mts` の呼び出しを外す。
   - NEW-07: plan・result ライフサイクルガイドの `2.4.6.` を `2.4.5.` の後へ移し、番号の無い H5 の見出しを直す。
   - NEW-08: `tests/src/cli-verb-taxonomy.test.ts` を、横断テストなら `tests/repo/` へ移す。
   - NEW-09: `lefthook.yml` と vitest の記述ルールに残る、存在しない `scripts/` を消す。
   - NEW-11: 配布する `command-reference.md` から prj-0001 の個票への wikilink を本文の説明に替える。
   - SOL-03: ドキュメント構成ガイドに残る job run の `execution/jobs/` の古い説明を、ライフサイクルガイドへの参照にそろえる。
   - SOL-06: カタログの `evidence_refs` が指す re-export（`src/exec/exec.ts` など）を処理の本体へ替え、hash を取り直す。
2. 量が多い指摘（NAM-10・SOL-06 など）は、別の todo に分けてよい。分けた場合はその ID を対応結果に書く。
3. 変えたリポジトリで、`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
