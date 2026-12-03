---
specdojo:
  id: prj-0001:pjr-ec0v-cdfd-register-rework
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-01T19:23:52Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T20:04:12Z"
  conclusion: major の指摘を直し、再 grade で pass（project-config 94・register 98・schedule 95・deprecation 96、残りは minor だけ）
  derived_from:
    - PJR-0YZX
  commit_type: docs
  commit_scope: cdfd
---

# PJR-EC0V プロセスグループ別の CDFD（register 系）の grade の major を直す

## 1. 概要

cdfd-register の最新の grade（needs-work）の major の指摘を直す手直しの 1 回目

## 2. 入力

- 夜間の手直しは 2 回までとし、major と明らかな誤りだけを直す（2026-12-01 夜の承認）

## 3. 完了条件

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-register.md` について、grade の結果の `cdfd-register`（2026-12-02 の review の段で出たもの）の severity が major の指摘を、1 件ずつ直す。minor と note は直さなくてよい。
- 直すときは、業務の事実を捏造しない。実装（`src/`）や関連の文書で確かめられない点は、`_ASSUMPTION_` または `_UNDECIDED_` の目印を付けて残す。
- 指摘ごとに、直した内容、または直さなかった理由を、個票の対応結果に表で書く（指摘の ID・直した内容・確かめた根拠）。
- 図と表（プロセスの一覧、入出力の表）の間で、プロセス ID とデータの名前を食い違わせない。
- ほかのプロセスグループの CDFD、全体概要の CDFD、業務プロセス仕様は変えない。直す必要がある点を見つけたら、個票の対応結果に書く。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。

## 4. 作業内容

| No  | 作業                                    | 担当   | 状態 | メモ                                                                                                                                   |
| --- | --------------------------------------- | ------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 最新 grade の major と根拠を照合する    | BA     | done | 2026-12-02 03:49 JST の評価の major 5 件を STSD・運用ガイド・実装と照合した。                                                          |
| 2   | register 系 CDFD の指摘を修正する       | BA     | done | epic の非実行経路と同期失敗からの復旧条件を修正し、図・プロセス表・入出力表を揃えた。明らかな誤りの F004・F008 も修正した。            |
| 3   | 整形と sandbox 内で適用される検査を行う | BA     | done | Prettier、catalog 検証、履歴リンク検証、登録簿ビューの再生成を実施。コマンドと結果は executor evidence に記録する。                    |
| 4   | Markdown lint と親の検証を行う          | runner | open | pipeline 指示により executor は親検証を実行できない。終了後に runner が `npm run lint:md` などの設定済み検証を実行し、結果を反映する。 |

## 5. 対応結果

対象は `execution/grade/results/cdfd-register.yaml` の `graded_at: 2026-12-01T18:49:27.932Z`（2026-12-02 03:49 JST）、判定 `needs-work`。夜間の手直し 1 回目として、major 5 件と明らかな誤り 2 件に対応した。

| 指摘 ID                     | 対応内容・直さなかった理由                                                                                                                                                                       | 確かめた根拠                                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F001（major）               | `P-02-02` で epic の全体計画と子 todo への分担を扱い、図の 20 で子の起票へ戻す。`P-02-03` と実行サイクルへの委譲対象を編集・調査対象の 5 type に限定し、epic 自身を実行・夜間 queue へ渡さない。 | [[stsd-register-entry\|登録項目の STSD]] §2、[[bps-register-response\|登録項目の対応]] §3、`src/exec/register.ts` の `registerItemCategory`・`requireRunnableRegisterItem`。 |
| F002（major）               | STSD の適用範囲に合わせ、epic の起票・再開を `P-02-02` へ、具体作業を子 todo へ渡す。図・プロセス表・入出力表・委譲表で同じ境界とした。                                                          | [[stsd-register-entry\|登録項目の STSD]] §2 の epic の非実行と `derived_from` による子 todo への分担。                                                                       |
| F006（major）               | `E-02-07` を確定失敗、追加した `E-02-08` を通信・権限・競合・push などの同期失敗に分け、未共有記録・ローカル commit の保持と後続の停止範囲を記載した。                                           | [[specdojo:register-operation-guide\|登録簿運用ガイド]]「専用ブランチへの同期」、`src/shared/register-branch.ts` の `pushRegisterBranch`・`recoveryError`。                  |
| F007（major）               | `E-02-08` に、同期先 worktree に未確定変更・未解消競合・中断した rebase がなく、ローカル HEAD が取得し直した共有先の履歴に含まれることを共有完了条件として記載。未充足・未確認なら停止を続ける。 | 同運用ガイドの復旧後の確認、`src/shared/register-branch.ts` の `assertClean`・`assertRecovered`。                                                                            |
| F009（major）               | 原因・worktree・ブランチを示し、PM が運用ガイドに従って未共有分を復旧・同期する経路を `E-02-08` に記載。失敗した起票を繰り返さず、共有完了後に後続へ戻す。                                       | 同運用ガイドの通信・権限・衝突の復旧手順と再起票の禁止、`src/register/branch-push.ts` の `continueRebase`・`syncBranch`。                                                    |
| F004（minor・明らかな誤り） | `E-02-01` の既存 ID との競合を新規起票に限定し、既存個票の更新対象を特定する ID を除外した。                                                                                                     | `src/register/create-commands.ts` の新規起票時の既存ファイル検査と、既存項目を対象にする更新処理。                                                                           |
| F008（minor・明らかな誤り） | 図の 19 を実行対象項目に限定し、再開した epic は 21 で全体計画、note・decision は 22 で記録更新へ戻す。入出力表も同名に揃えた。                                                                  | [[stsd-register-entry\|登録項目の STSD]] §2・§5.4、[[bps-register-response\|登録項目の対応]] §3 の実行対象外の扱い。                                                         |
| F003・F005（minor）         | 今回は対象外。`E-02-04` の STSD の許否条件の再掲は残した。`DC-003` の未充足は解消済みとしない。                                                                                                  | 個票の入力と完了条件で、minor は修正必須としていない。grade の両指摘と `DC-003` の理由を確認した。                                                                           |

図の `P-02-01`〜`P-02-04` と、プロセス表・入出力表の ID・名称を照合し、追加した受け渡し 20〜22 と変更した 10・19 のデータ名を対応させた。根拠で確認できない業務事実の追加はなく、既存の未決事項は維持した。ほかの CDFD・全体概要・業務プロセス仕様・`CHANGELOG.md` への変更を要する点は見つからなかった。

申し送り: `npm run lint:md` を含む親検証は runner が実施し、result に結果を反映する。grade の再評価は実施しておらず、サイドカーは更新していない。再評価時には major の修正と、対象外として残した F003・F005（`DC-003`）を区別して確認する。executor は result と登録簿の状態を変更していない。

## 6. 関連ドキュメント

- [[cdfd-register|概念データフロー図（プロセスグループ別）: register 系]]
- [[stsd-register-entry|ステータス定義（登録項目個票）]]
- [[bps-register-response|登録項目の対応]]
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
