---
specdojo:
  id: prj-0001:pjr-ghvt-cdfd-docs-retrofit-new-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-03T13:49:46Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-HFR7
---

# PJR-GHVT プロセスグループ別の CDFD 7 文書と全体概要を、新しい型の形と色に直す

## 1. 概要

HFR7 で CDFD の型を変えた（全体概要は囲みの形の色分け、プロセスグループ別はシーケンス図）が、プロダクトの CDFD 7 文書と全体概要は前の形のまま。受け渡しの中身を変えずに新しい型の形と色へ直し、grade してから人が確定する

## 2. 入力

- 2026-12-03、CDFD の確定の前に、7 文書（cdfd-project-config・register・schedule・routine・exec-cycle・deprecation・orchestrator）の図が囲みの形の D2 のままで、HFR7 の後の型（シーケンス図）に合っていないことが分かった。全体概要（cdfd-overview）も新しい色分けになっていない
- 利用者の判断（2026-12-03）: CDFD の文書は ready にせず v0.12.0 のリリースを先に進める。直しはリリースの後に行い、書き方の rulebook 4 つ（cdfd-d2・cdfd-d2-sequence・cdfd-mermaid・cdfd-mermaid-sequence）の ready と一緒に人が確定する。担当 BA、期限 2026-12-17
- 確定のタスクは track cdfd-process-groups の finalize（T-CDFD-PROCESS-GROUPS-GE89・P67D・A6AR・S93Q・3D4Q・9ECK・8YVF）で、前の段の review は done

## 3. 完了条件

- プロセスグループ別の CDFD 7 文書（cdfd-project-config・cdfd-register・cdfd-schedule・cdfd-routine・cdfd-exec-cycle・cdfd-deprecation・cdfd-orchestrator）の図を、`cdfd` の rulebook と `cdfd-sample` の形（ユースケース別と同じ形のシーケンス図）と色に直す。元の図の受け渡しと番号は 1 本ずつ残し、まとめない。
- 全体概要（cdfd-overview）の図を、`cdfd-overview` の rulebook と `cdfd-overview-sample` の色分けに直す。図の配置と受け渡しの中身（ノード・線・名前）は変えない。
- ユースケース別の CDFD（cdfd-uc-register など）の色が、全体概要と同じ色になっているかを確かめ、違えば形を変えずに色だけ直す。
- 図以外の章（表・本文）は、図と食い違う箇所だけを直し、受け渡しの中身を足したり減らしたりしない。
- 図ごとに `d2 --layout elk` で描いて、線どうし・線とノード・線の名前の重なりを数え、図ごとに個票の対応結果に表で書く。
- 文書の `status` は変えない（確定は人が track cdfd-process-groups の finalize のタスクで行う）。
- 直した文書を grade し直すのはオーケストレーターが行う。
- 作業を終える前に `npm run -s lint:md`・`npm run lint:d2` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（プロダクトの文書だけの変更なら「なし」と書く）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
