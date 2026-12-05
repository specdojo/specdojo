---
specdojo:
  id: prj-0001:pjr-5g05-routine-recovery-decision
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-04T10:39:37Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T11:30:38Z"
  conclusion: 定期実行の復旧の方針（M-01〜M-03 は当面の今の動き、状態と履歴は手元に置く）を stsd-routine-run と cdfd-routine に反映し、uc-routine・uc-schedule に受け入れた動きを書いた。cdfd-uc-register は draft に戻した。カタログの cdfd-uc-schedule の DC-004 を決定に合わせて改めた。grade は cdfd-routine 93・uc-register 96・uc-routine 91・uc-schedule 93 が pass。stsd-routine-run（91）の major 1 件は未作成の bdd-routine-definition への依存（M-04）で残る
  derived_from:
    - PJR-RB0E
---

# PJR-5G05 定期実行の復旧の方針の決定を、業務仕様と CDFD に反映する

## 1. 概要

定期実行の復旧・重複起動・旧記録と端末ローカル保存について、2026-12-04 の利用者の決定を業務仕様と CDFD に反映する。定義の無効化後の継続と schedule の後続着手も現行動作を正式な方針とし、判断待ちの記述と文書間の責務のずれを解消する。

## 2. 入力

- 利用者の決定（2026-12-04）: stsd-routine-run の検討項目は、当面は今の動きを正式な方針とする。M-01（開始後の例外で試行中が残ったとき）は人が確かめて再実行する。M-02（重複起動）は今のまま lock が取れなければ止める。M-03（結果値がない古い記録や壊れた記録）は判定できないものとして人の確認へ回す。自動化（失敗への自動の補正など）は必要になったときに別の項目で扱う
- 利用者の決定（2026-12-04）: 定期実行の状態と履歴を手元の端末に置く今の作りを、当面の正式な方針とする
- 利用者の決定（2026-12-04）: routine の定義を無効にしても開始済みの実行が続く動きと、schedule で後続の着手に承認待ちが無い今の動きは、受け入れて文書に書く。仕組みが要る場合は別の項目にする
- 利用者の決定（2026-12-04）: cdfd-uc-register は RB0E で通常の流れから P-08 を外すなど意味の変わる直しが入ったため、draft に戻し、CDFD の確定のときにほかの文書と一緒に確かめ直す
- 担当 BA・期限 2026-12-17 は、元の RB0E にそろえたオーケストレーターの推奨

## 3. 完了条件

- stsd-routine-run の「今後の検討メモ」の `M-01`・`M-02`・`M-03` を、入力の利用者の決定どおりの決定事項に書き換え、`_UNDECIDED_` を外す。本文の該当箇所（試行中が残る場合、重複起動、旧記録の扱い）も、決定に合わせて「人が確かめて再実行する」などの手順と判断の担当が読み取れるようにする。`M-04`（未作成の `bdd-routine-definition` への依存）は決めていないので残す。
- 状態と履歴を手元の端末に置く作りを当面の方針として書き、端末をまたいだ引き継ぎや欠けたときは M-03 の決定（人の確認へ回す）に従うことを書く。
- cdfd-routine の第 9 章などに残る未承認の仮定（復旧の確認担当を OPS とするなど）と、grade の major（F007・F009・F012〜F015 の判断待ち）を、上の決定で解消する。確認の担当は、名簿の役割（OPS など）で書く。
- cdfd-uc-routine に、定義を無効にしても開始済みの実行が続くことを受け入れた動きとして書く。cdfd-uc-schedule に、後続の着手に承認待ちが無いことを受け入れた動きとして書き、残る major（P-11 のゲートの判断の分担）を直す。
- cdfd-uc-register の `specdojo.status` を `ready` から `draft` に戻す（利用者の決定）。ほかの文書の `status` は変えない。
- 実装（`src/`）は変えない。図の形と色は変えない。
- 直した文書を grade し直すのはオーケストレーターが行う。
- 作業を終える前に `npm run -s lint:md`・`npm run lint:d2` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。
- 2 回目の実行（2026-12-04）: 1 回目の後の grade で、cdfd-routine（93）・cdfd-uc-register（96）・cdfd-uc-routine（91）は pass になった。cdfd-uc-schedule（needs-work 90）の F002・F005 は、成果物カタログ（`dct-data-flow.yaml`）の cdfd-uc-schedule の第 4 の完了条件（DC-004）が、マイルストーンの判定とゲートの通過を人間が担うことを求めたままで、利用者の決定（後続の着手に人の個別の承認を設けない）と食い違うことが原因である。利用者の承認（2026-12-04）のもと、DC-004 を決定に合わせて改める（マイルストーンとゲートは先行タスクの完了から判定し、人は判定の結果を確かめる、など、決定と本文の 295 行・548 行の書き方にそろえる）。ほかの完了条件と、ほかの成果物の完了条件は変えない。
- stsd-routine-run の major（カタログの `depends_on` が未作成の `bdd-routine-definition` を指す）は、文書の M-04 と同じ未決の依存のため直さない。個票の対応結果にその旨を書く。

## 4. 作業内容

| No  | 作業                             | 担当               | 状態 | メモ                                                                                                                                                          |
| --- | -------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 復旧・保存方針を業務仕様へ反映   | BA                 | done | STSD の `M-01`〜`M-03` を決定事項にし、OPS の確認手順と PM への判断依頼、端末の引き継ぎを記載。関連 BPS の復旧・重複起動の未決表示も整合させた。`M-04` は維持 |
| 2   | routine・schedule の CDFD へ反映 | BA                 | done | routine の例外・確認担当、無効化後の継続、schedule の後続着手と P-11 の責務を整合                                                                             |
| 3   | register の CDFD を draft へ戻す | BA                 | done | 利用者の決定に従い `cdfd-uc-register` の状態だけを変更                                                                                                        |
| 4   | 整形と executor の検査           | BA                 | done | Prettier、catalog validate、履歴リンク検査、register build と差分確認に成功。2 回目は YAML schema 検査と catalog build も成功。詳細は検証結果を参照           |
| 5   | 親 runner の検証                 | runner             | open | `npm run lint:md`・`npm run lint:d2` を含む指定の親検証は executor 終了後に runner が実行する                                                                 |
| 6   | 修正文書の再 grade               | オーケストレーター | open | 個票の指定により executor は起動しない。統合後に再評価し、CDFD 確定時に register の CDFD もほかの文書と照合する                                               |
| 7   | schedule の DC-004 を決定に整合  | BA                 | done | 2 回目の実行で、先行タスクの完了による充足判定、個別承認なしの後続着手、人間の結果確認と成果物の完成確定を区別。他の完了条件は維持                            |

## 5. 対応結果

### 実施内容・成果物

- [[stsd-routine-run|定期処理の実行結果]]: `M-01`〜`M-03` を決定事項に変更。OPS（人間）が処理の生存・実施範囲・状態と履歴を照合して再実行し、確認不能なら即時再実行・記録訂正を見合わせ PM へ判断を依頼する手順を記載。通常の次回判定は変えず、結果・履歴の推測による補完はしない。端末ローカル保存を正式な方針とし、引き継ぎや欠損は `M-03` へ接続した。未作成の辞書に関する `M-04` は未決のまま維持。
- [[cdfd-routine|routine 系 CDFD]]: `E-05-04` を「今回の状態・履歴を記録せず停止」に統一し、1 時間超の lock の取得し直しを含む現行規則を採用。`E-05-08` と第 9 章の未承認の仮定を確定手順へ接続した。grade の F007・F009・F013〜F015 の判断待ちと、F012 の用語のずれに対応した。再 grade の判定自体は後続作業。
- [[bps-routine-register-schedule-cycle|定期起点の PDCA 運転]]: 参照する復旧・重複起動の未決表示を解消し、判定不能な状態と中断時の扱いを STSD の決定にそろえた。
- [[cdfd-uc-routine|定期処理・自動運転]]: 無効化が次回の一括判定からの除外であり、開始済みの後続要求が続く動作を受け入れた方針として記載。
- [[cdfd-uc-schedule|スケジュール計画から完了まで]]: 後続着手に人間の承認待ちを設けない方針を記載。P-04 の依存計画、P-09 の充足状況の報告と、P-11 の完成・完了・差し戻しの確定を区別し、grade の F003 の責務不一致に対応した。図のラベルもこの分担にそろえ、形と色は変更していない。
- [[cdfd-uc-register|登録簿起票から完了まで]]: 利用者の決定どおり `specdojo.status` を `ready` から `draft` に戻した。ほかの文書の状態、実装、CHANGELOG は変更していない。
- 2 回目の実行: [[prj-0001:dct-data-flow|成果物カタログ（データフロー）]] の `cdfd-uc-schedule` の DC-004 だけを改訂した。先行タスクの完了からマイルストーン・ゲートの充足を判定し、後続着手に人間の個別承認を設けず、人間は判定結果の確認と成果物の完成確定を担う条件とした。本文第 5.3 節・第 6 章との不整合（grade の F002・F005）に対応し、他の完了条件・依存・本文は変更していない。

### 検証結果

#### 1 回目

- 変更した Markdown 7 ファイルを `npx prettier --write <対象ファイル>` で整形した。
- `node --import tsx tools/catalog-validate-if-configured.mjs`: 成功。未変更のカタログに再エクスポートだけの `evidence_refs` や未作成文書に関する警告が出たが、エラーはなかった。
- `npm run validate:history-links`: 成功。
- `node --import tsx src/specdojo.ts register build --project prj-0001`: 成功。hook 設定の `npx tsx` は sandbox の IPC 制限（`EPERM`）で起動できなかったため、共通規約の代替起動方法を使用した。生成ビューだけを再生成し、登録簿の正本の行と個票の状態は変更していない。
- `git diff --check`: 成功。差分照合でも、図の形と色、個票のメタ情報を維持し、状態変更は `cdfd-uc-register` のみに限定したことを確認した。
- YAML の変更はないため `npm run validate:schema:file` は適用外。`npm run lint:md`・`npm run lint:d2` を含む指定の親検証は、重複実行せず executor 終了後の runner に委ねる。

#### 2 回目

- カタログ YAML と個票の 2 ファイルを `npx prettier --write <対象ファイル>` で整形した。
- `npm run validate:schema:file -- --schema docs/specdojo/schemas/v1/dct.schema.yaml --data docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-flow.yaml`: 成功。
- `node --import tsx tools/catalog-validate-if-configured.mjs`: 成功。既存の再エクスポートだけの参照や未作成文書の警告は残るが、エラーはなかった。
- `npm run validate:history-links`、`node --import tsx src/specdojo.ts catalog build --project prj-0001`、`node --import tsx src/specdojo.ts register build --project prj-0001`: いずれも成功。
- `git diff --check`: 成功。カタログの差分は DC-004 の本文 1 件だけであり、他の完了条件とメタ情報、個票の状態を維持した。指定の親検証は runner に委ねる。

### 申し送り

- オーケストレーターは変更した業務仕様・CDFD を再 grade し、復旧の判断待ちと P-11 の責務の指摘が解消したか確認する。`cdfd-uc-register` は draft とし、CDFD の確定時にほかの文書と照合し直す。grade result サイドカーは直接変更していない。
- `stsd-routine-run` の `M-04`（未作成の `bdd-routine-definition` との照合）は決定対象外のため残した。辞書の作成後に整合を確認する。
- 2 回目の実行でも、`stsd-routine-run` のカタログの `depends_on` が未作成の `bdd-routine-definition` を指す major は `M-04` と同じ未決の依存として変更していない。オーケストレーターは DC-004 の改訂後に `cdfd-uc-schedule` を再 grade し、F002・F005 の解消を確認する。grade result サイドカーは変更していない。
- 復旧の自動化、端末間の自動共有、無効化時の開始済み要求の遮断、schedule の後続着手の承認待ちの制御は、必要になったときに別の登録項目で扱う。
- result の実施内容・変更ファイル・検証結果と本節の申し送りは reporter／runner が記入し、親検証と登録簿の状態遷移も runner と人間が行う。

### CHANGELOG に書く事項

なし

## 6. 関連ドキュメント

- [[stsd-routine-run|ステータス定義（定期処理の実行結果）]]
- [[bps-routine-register-schedule-cycle|定期起点の PDCA 運転]]
- [[cdfd-routine|routine 系 CDFD]]
- [[cdfd-uc-routine|定期処理・自動運転]]
- [[cdfd-uc-schedule|スケジュール計画から完了まで]]
- [[cdfd-uc-register|登録簿起票から完了まで]]
- [[cdfd-exec-cycle|実行サイクル CDFD]]
- [[prj-0001:pm-roles|ロール一覧]]
