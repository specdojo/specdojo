---
specdojo:
  id: prj-0002:pjr-5pm4-lp-changelog-release-2026-11-29
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: easy
  owner: BA
  registered_at: "2026-11-29T02:59:41Z"
  completed_at: "2026-11-29T03:14:14Z"
  conclusion: LP の CHANGELOG の Unreleased の 11 件を 2026-11-29 の節へ移し、空の Unreleased を残した
---

# PJR-5PM4 specdojo-lp の公開済み変更を CHANGELOG の 2026-11-29 節へ移す

## 1. 概要

PR #4 の本番公開を受け、LP の CHANGELOG の Unreleased にある 11 件を 2026-11-29 の節へ移し、次の Unreleased を残す。

## 2. 入力

- PR #4（develop → main）は 2026-11-29T11:37:20+09:00 に merge commit で main へ取り込まれ、マージコミットは 067906c0d726e7201170231aa8b539baef36f869 である。main と develop の tree は同じ（29731e0a59）。
- PO の決定により、公開日は日本時間の 2026-11-29 とする。
- 公開した変更は CHANGELOG の Unreleased の「変更」にある 11 件（PJR-9GB9 の LP のメッセージの書き直し）である。
- CHANGELOG の更新は specdojo-lp の README の「変更履歴の更新」の決まりに従う。前例は PJR-0YVR。

## 3. 完了条件

- specdojo-lp の `CHANGELOG.md` の `Unreleased` にある公開済みの 11 件を、内容と分類（「変更」）を保って `## 2026-11-29` の節へ移す。公開済みの範囲は、PR #4 の merge commit（`067906c`）に含まれる変更と照らして確かめ、未公開の項目が見つかれば `Unreleased` に残す。
- `## 2026-11-29` の節は既存の `## 2026-11-25` より上に置き、その上に次の変更を記録できる空の `## Unreleased` を残す。公開日には決定済みの 2026-11-29 を使い、SpecDojo 本体や `package.json` の版と結び付けない。
- 変更してよいのは、LP の `CHANGELOG.md` と本個票の対応結果だけとする。`## 2026-11-25` より前の節、画面、設定、依存関係、README は変えない。`main` への統合、`git push`、PR の作成は行わない。
- LP で `npm run lint:md` と `npm run format:check` が成功する。runner に設定された親の検証を通す。
- 公開範囲の根拠、変更内容、検証結果、残課題を本個票の対応結果に残す。pipeline で申し送りがあれば `handoff` にも書く。

## 4. 作業内容

| No  | 作業                                                   | 担当 | 状態 | メモ                                                                                                                                                                                                    |
| --- | ------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | CHANGELOG の Unreleased の 11 件を 2026-11-29 節へ移す | BA   | done | 空の `Unreleased` を残した                                                                                                                                                                              |
| 2   | PR #4 の merge commit との照合                         | BA   | done | executor の sandbox では流せなかった。specdojo-orchestrator が 2026-11-29 に、`067906c` の tree と移す前の `origin/develop` の tree が同じ（`29731e0a59`）ことを確かめ、11 件すべてが公開済みと判断した |

## 5. 対応結果

- 実施内容: specdojo-lp の `CHANGELOG.md` で、`Unreleased` の「変更」11 件を内容と分類を保ったまま `## 2026-11-29` 節へ移した。節は `## 2026-11-25` の上に置き、その上に空の `## Unreleased` を残した。
- 公開範囲の根拠: 個票の入力にある PR #4 の取り込み（main と develop の tree が同一）に基づき、11 件すべてを公開済みとした。`git diff` による再照合は実行できなかったため、未公開の項目は見つかっていない。
- 検証: specdojo-orchestrator が 2026-11-29 に sandbox の外でこの worktree の specdojo-lp にて `npm run format:check` と `npm run lint:md` を実行し、どちらも成功した（exit 0）。CHANGELOG の差分は `## Unreleased` の下に `## 2026-11-29` の見出しを足しただけで、11 件はそのまま 2026-11-29 の節に入っている。executor はこの結果を記録しただけで、再実行していない。親 runner の検証は runner が別に実行する。
- 残課題: `067906c` との `git diff` による照合は executor の sandbox で実行できず、人が確認する。

## 6. 関連ドキュメント

- `prj-0002:pjr-index`
