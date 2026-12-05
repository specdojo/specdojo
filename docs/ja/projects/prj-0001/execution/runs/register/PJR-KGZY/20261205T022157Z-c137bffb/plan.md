---
specdojo:
  id: prj-0001:xep-pjr-kgzy-20261205t022157z-c137bffb
  type: exec-plan
  rulebook: none
  task_id: PJR-KGZY
  name: "リポジトリと doc id の共通の解決を作る（PEZN の A）"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: ARC
---

# Edit Plan: PJR-KGZY リポジトリと doc id の共通の解決を作る（PEZN の A）

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-KGZY「リポジトリと doc id の共通の解決を作る（PEZN の A）」に対応する。

カタログの対象・wikilink・`evidence\_refs`・exec の対象が、宣言したリポジトリの文書とパスに同じ規則で解決するよう、repo の識別・参照する版・読み書きの権限を返す共通の解決を作る

## 2. 対象項目

- `id`: PJR-KGZY
- `type`: todo
- `priority`: medium
- `owner`: ARC
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-kgzy-repo-docid-common-resolver.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-KGZY/20261205T022157Z-c137bffb/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-05）: PEZN は調べの判断を受け入れて close し、移行の前の todo の案のうち A だけを先に起票する。担当は ARC、期限は 12/17
- PEZN の A: repo と doc id の共通解決（R01/R02/R04）。カタログ、wikilink、未作成対象が同じ repo/文書に解決する。同名 ID の曖昧さ、未宣言 repo、範囲外パスを拒否し、worktree と本体を混同しない。既存の単一リポジトリの構成も通る
- PEZN の判断: 閲覧専用の外部 URL 解決を exec の変更許可に流用すると別 checkout を誤って編集しうるため、repo の識別・参照する版・読み書きの権限を返す境界を先に定める
- PJR-BEQ7（open の decision）の推奨: 成果物カタログの `evidence_refs` の path で、個票・job の targets・paths と同じ `<repo>`:`<path>` を使えるようにする。この共通の解決と書き方をそろえる
- オーケストレーターの調べ（2026-12-05）: src/shared/specdojo-config.ts の resolveRepoQualifiedRef は宣言済み repo 名だけをパスの接頭辞として解釈する。src/docs/doc-index.ts の collectDocIndex はローカルの docs と同梱の型だけを集める。src/shared/catalog-paths.ts は `base_path` の先頭の / を今のリポジトリのルートと解釈する。src/catalog/build.ts の `evidence_refs` の存在の検査は specdojoRootDir() からだけ探す

## 3. 進め方

1. 個票（存在する場合）を読み、目的・完了条件・制約を把握する。登録簿の一覧は大きいため読まない。
2. 個票に完了条件がある場合はそれを作業の基準にする。無い場合はタイトルと説明から完了条件の仮説を立て、記録する。pipeline では個票の対応結果と executor の報告の `handoff` に書き、result を直接書ける実行形式では result に明記する。
3. 関連する成果物・設計書・実装を確認し、対象ファイルを特定して変更する。
4. 個票が存在する場合は、個票の作業内容・対応結果セクションを実施内容で更新する。作業内容の表は、各行の状態とメモを実績に合わせる。終えた行は状態を `done` にし、`_TODO_` を残さない。executor が実行できない行（grade の起動など）は状態を `open` のまま残し、その理由をメモに書く。理由のない `done` 以外の行や `_TODO_` の残る行があると、post-review と `register close` は完了にしない。
5. 個票の完了条件が result への記載を求める場合、pipeline の executor は個票の対応結果と報告の `handoff` の両方に書く。reporter と runner が result の申し送りへ反映する。executor は result を直接編集しない。
6. 判断に迷う箇所は _TODO_ / _ASSUMPTION_ で残し、根拠と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。

### grade result から展開された finding

- なし

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを記録する。pipeline では個票の対応結果と報告の `handoff` に書き、result を直接書ける実行形式では result に書く。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

## 4. 完了手順

1. 「進め方」に従って対応を完了する。
2. 共通規約に従って、必要な整形・静的検査を実行する。
3. result に実施内容・変更ファイル・申し送りを記入する。pipeline では executor は実施内容・変更ファイル・検証結果を報告し、申し送りを `handoff` に記載する。reporter と runner が result を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。
4. 登録簿（`pjr-index.md`）の行と個票のステータス項目は変更しない。状態遷移（review / close など）は runner と人間が行う。

## 5. 異常終了の条件

- 前提不足・対象ファイル不明・静的検査未解消の場合は異常終了する（終了コード 1）。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は登録簿の状態を変更せず、終了コードと標準エラー出力で runner に結果を返す。

## 再開の指示（2026-12-05T02:33:05.739Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の報告の残り（作業内容の 4〜6）を続けて完了させる。(4) doc の索引・wikilink・exec の doc id の targets を resolveDocIdAcrossRepos に寄せ、複数のプロダクトリポジトリにある同名の id を拒否する。docs-site の product-repos.ts の project 優先の規則との違いは、合わせるか、違いを個票に書く。(5) resolveBasePath・resolveDeliverablePath でファイルを確かめる呼び出し元（dashboard・deliverable/trash・exec/plans-core・catalog/plan）を resolveRepoPathValue に通す。(6) 実際の Git リポジトリと worktree を作る統合テスト（*.integration.test.ts）を足す。リポジトリが手元に無いときの扱い（requireAvailable）は前回の決定のままでよい。#symbol は BEQ7 の決定待ちとして、今回は実装せず個票に書いたままでよい。作業用の tmp/extract_evidence.py は消してよい

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
