---
specdojo:
  id: prj-0001:pjr-ghvt-cdfd-docs-retrofit-new-kata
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
  registered_at: "2026-12-03T13:49:46Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-03T17:08:02Z"
  conclusion: プロセスグループ別の 7 文書をシーケンス図に、全体概要とユースケース別 3 文書を新しい色に直した。受け渡しの名前は、起点の条件をイベントの名前に置き換えた分を除いて消えておらず、文書の状態は変えていない。grade は 7 文書のうち 6 文書が pass、cdfd-routine・cdfd-overview・ユースケース別 3 文書は needs-work で、指摘の多くは P-08 の経路など図の形と別の内容の食い違い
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

| No  | 作業                                 | 担当               | 状態 | メモ                                                                                                                                   |
| --- | ------------------------------------ | ------------------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | プロセスグループ別 7 文書の図を変換  | BA（executor）     | done | 13 図をシーケンス図へ変換。245 本の受け渡しと元の番号を一本ずつ維持                                                                    |
| 2   | 全体概要とユースケース別の配色を統一 | BA（executor）     | done | 全体概要 4 図（凡例を含む）とユースケース別 3 文書・16 図を更新                                                                        |
| 3   | 全図の描画と重なりを確認             | BA（executor）     | done | D2 v0.9.0 / ELK で 33 図を描画。図別の件数を下表へ記録                                                                                 |
| 4   | 整形・履歴リンク・カタログを検証     | BA（executor）     | done | Prettier、履歴リンク、カタログ検証、登録簿のビュー生成は成功。指定の Markdown / D2 lint を含む親検証は runner が executor 終了後に実行 |
| 5   | 変更文書の grade を再実行            | オーケストレーター | open | 個票の担当分界により executor は起動しない。外部 agent の起動・利用枠を要するため、統合後に変更した 11 文書を対象に実行する            |

## 5. 対応結果

### 5.1. 変更と照合

- プロセスグループ別 7 文書の 13 図を、プロセス・外部主体・委譲先・データストアごとの縦の線へ変更した。担当枠は外し、主な担当をプロセスの見出しに移した。起点イベントへの入力は起動先へ、起点イベントからの線は出来事名と ⚡ の付いた点線へ対応させた。
- 元の 245 本と変換後を、図ごとの本数・番号・渡す側・受け取る側・ラベルで照合した。イベントを経由する線だけ上記の規則で対応させ、それ以外の受け渡し名は維持した。
- 全体概要はグループ別の配色、情報・参照の線、共通凡例を更新した。4 図ともノードの名前・宣言順・接続・配置制御を維持し、変換前後の SVG のノード形状・座標・寸法の一致も確認した。配置を変えない完了条件を優先し、新たな囲みや凡例用の線は追加していない。
- ユースケース別 3 文書・16 図はノードと線の色だけを統一した。ノード名・受け渡し名・接続・宣言順・形状・線の太さ・点線の有無、および図以外の本文は維持した。
- 表の業務内容・主要例外・未決事項は維持し、図と食い違った線種の注記だけを更新した。成果物の `status`、登録簿の状態、`CHANGELOG.md`、result、保護された設定は変更していない。

### 5.2. 図ごとの重なり

各 Markdown の D2 ブロックを取り出し、`d2 --layout elk <図>.d2 <図>.svg` で描画した（D2 v0.9.0）。図の番号は各文書内の D2 ブロックの出現順で、全体概要の 4 は共通凡例である。

数値は SVG の受け渡し線、ノード形状の矩形境界、線名のマスク用矩形から求めた重なる要素の組の数である（同じ組は一回。曲線は 12 分割の折れ線近似）。非表示の配置制御、矢印の接続先との接触、自分の線名との重なりを除外した。「線」は受け渡しの矢印を指し、シーケンス図の縦線と矢印の交差は構造上の交差として除外した。線名と縦線は別列で数え、D2 が線名の下をマスクするため、記法ルールの許容範囲として扱う。線名と他の受け渡し線もマスク前の幾何上の件数を記録した。

| 文書                  | 図  | 線×線 | 線×ノード | 線名×線名 | 線名×他の線 | 線名×ノード | 線名×縦線（許容） |
| --------------------- | --- | ----- | --------- | --------- | ----------- | ----------- | ----------------- |
| `cdfd-deprecation`    | 1   | 0     | 0         | 0         | 0           | 0           | 5                 |
| `cdfd-exec-cycle`     | 1   | 0     | 0         | 0         | 0           | 0           | 15                |
| `cdfd-exec-cycle`     | 2   | 0     | 0         | 0         | 0           | 0           | 8                 |
| `cdfd-exec-cycle`     | 3   | 0     | 0         | 0         | 0           | 0           | 9                 |
| `cdfd-orchestrator`   | 1   | 0     | 0         | 0         | 0           | 0           | 20                |
| `cdfd-overview`       | 1   | 14    | 0         | 0         | 4           | 0           | 0                 |
| `cdfd-overview`       | 2   | 17    | 0         | 0         | 4           | 0           | 0                 |
| `cdfd-overview`       | 3   | 0     | 0         | 0         | 3           | 0           | 0                 |
| `cdfd-overview`       | 4   | 0     | 0         | 0         | 0           | 0           | 0                 |
| `cdfd-project-config` | 1   | 0     | 0         | 0         | 0           | 0           | 9                 |
| `cdfd-project-config` | 2   | 0     | 0         | 0         | 0           | 0           | 9                 |
| `cdfd-register`       | 1   | 0     | 0         | 0         | 0           | 0           | 16                |
| `cdfd-routine`        | 1   | 0     | 0         | 0         | 0           | 0           | 6                 |
| `cdfd-routine`        | 2   | 0     | 0         | 0         | 0           | 0           | 9                 |
| `cdfd-schedule`       | 1   | 0     | 0         | 0         | 0           | 0           | 9                 |
| `cdfd-schedule`       | 2   | 0     | 0         | 0         | 0           | 0           | 12                |
| `cdfd-schedule`       | 3   | 0     | 0         | 0         | 0           | 0           | 20                |
| `cdfd-uc-register`    | 1   | 0     | 0         | 0         | 0           | 0           | 2                 |
| `cdfd-uc-register`    | 2   | 0     | 0         | 0         | 0           | 0           | 5                 |
| `cdfd-uc-register`    | 3   | 0     | 0         | 0         | 0           | 0           | 5                 |
| `cdfd-uc-register`    | 4   | 0     | 0         | 0         | 0           | 0           | 2                 |
| `cdfd-uc-routine`     | 1   | 0     | 0         | 0         | 0           | 0           | 4                 |
| `cdfd-uc-routine`     | 2   | 0     | 0         | 0         | 0           | 0           | 7                 |
| `cdfd-uc-routine`     | 3   | 0     | 0         | 0         | 0           | 0           | 10                |
| `cdfd-uc-routine`     | 4   | 0     | 0         | 0         | 0           | 0           | 2                 |
| `cdfd-uc-schedule`    | 1   | 0     | 0         | 0         | 0           | 0           | 3                 |
| `cdfd-uc-schedule`    | 2   | 0     | 0         | 0         | 0           | 0           | 3                 |
| `cdfd-uc-schedule`    | 3   | 0     | 0         | 0         | 0           | 0           | 5                 |
| `cdfd-uc-schedule`    | 4   | 0     | 0         | 0         | 0           | 0           | 5                 |
| `cdfd-uc-schedule`    | 5   | 0     | 0         | 0         | 0           | 0           | 4                 |
| `cdfd-uc-schedule`    | 6   | 0     | 0         | 0         | 0           | 0           | 4                 |
| `cdfd-uc-schedule`    | 7   | 0     | 0         | 0         | 0           | 0           | 1                 |
| `cdfd-uc-schedule`    | 8   | 0     | 0         | 0         | 0           | 0           | 1                 |

全体概要の線どうしの交差（図 1: 14 組、図 2: 17 組）と線名×他の線（図 1〜3: 4・4・3 組）は、変更前を同じ方法で描画・計測した結果と同じだった。配置を変えない完了条件に従って残した。シーケンス図 29 図では、受け渡し線どうし・線とノード・線名どうし・線名と他の受け渡し線・線名とノードの重なりはいずれも 0 組だった。

### 5.3. 検証と申し送り

- Prettier による変更 Markdown の整形、`npm run validate:history-links`、`node --import tsx tools/catalog-validate-if-configured.mjs`、`node --import tsx src/specdojo.ts register build --project prj-0001` は終了コード 0。カタログには既存の再エクスポート参照・未作成文書の警告が残るが、本項目では変更しない。
- `npm run lint:md` と `npm run lint:d2` を含む指定済みの親検証は runner の担当であり、executor では二重実行しない。result への検証結果の反映も reporter / runner に委ねる。
- オーケストレーターは、変更した 11 文書を grade し直し、上記の既存の交差と配置維持の制約を併せて評価する。人間による確定は、入力で定めた track `cdfd-process-groups` の finalize 7 件と、D2 / Mermaid の全体概要・シーケンス記法 rulebook 4 文書の確定で行う。
- `cdfd-orchestrator` は元の図の宣言順（1〜20、26〜32、21〜25）と番号を維持した。新しい型の通し番号の規則と、元の番号を残す本項目の条件が異なるため、本項目では後者を優先した。再採番の要否は grade 時にオーケストレーターが扱いを決める。

### CHANGELOG に書く事項

なし（プロダクトの文書と本個票の対応記録だけの変更）。

## 6. 関連ドキュメント

- [[cdfd-overview|概念データフロー図（全体概要）]]
- [[cdfd-project-config|プロジェクト構成の構築・管理]]、[[cdfd-register|register 系]]、[[cdfd-schedule|schedule 系]]、[[cdfd-routine|routine 系]]、[[cdfd-exec-cycle|実行サイクル]]、[[cdfd-deprecation|文書の廃棄]]、[[cdfd-orchestrator|Orchestrator]]
- [[cdfd-uc-register|register 系のユースケース別 CDFD]]、[[cdfd-uc-schedule|schedule 系のユースケース別 CDFD]]、[[cdfd-uc-routine|routine 系のユースケース別 CDFD]]
- [[specdojo:cdfd-rulebook|プロセスグループ別 CDFD 作成ルール]]、[[specdojo:cdfd-sample|プロセスグループ別 CDFD の見本]]、[[specdojo:cdfd-overview-rulebook|全体概要の作成ルール]]、[[specdojo:cdfd-overview-sample|全体概要の見本]]
- [[specdojo:cdfd-d2-rulebook|D2 記法ルール]]、[[specdojo:cdfd-d2-sequence-rulebook|D2 シーケンス図記法ルール]]
