---
specdojo:
  id: prj-0001:xep-pjr-qttk-20261205t045959z-7f567fff
  type: exec-plan
  rulebook: none
  task_id: PJR-QTTK
  name: "照らした版の記録と、古くなった文書の一覧（trace stale）を作る（BEQ7 の 1）"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: ARC
---

# Edit Plan: PJR-QTTK 照らした版の記録と、古くなった文書の一覧（trace stale）を作る（BEQ7 の 1）

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-QTTK「照らした版の記録と、古くなった文書の一覧（trace stale）を作る（BEQ7 の 1）」に対応する。

`evidence\_refs` に任意の項目 symbol を足し、文書を照らしたとき（grade の pass・人の確認）に根拠の内容のハッシュを記録して、今の実装と比べて根拠が変わった文書を一覧にするコマンドを作る

## 2. 対象項目

- `id`: PJR-QTTK
- `type`: todo
- `priority`: high
- `owner`: ARC
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-qttk-trace-stale-baseline.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-QTTK/20261205T045959Z-7f567fff/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-05）: BEQ7 を推奨どおり決め、実装を 2 件の todo に分けて v0.13.0 に含める。担当は ARC、期限は 12/17
- BEQ7 の決定: 対応はカタログの `evidence_refs` を正本とし、要素に任意の項目 symbol を足して範囲を絞る（path#symbol は採らない）。別のリポジトリの実装は path: `<repo>`:`<path>` と symbol の組。照らした版の記録は grade の結果に足す案を第一とし、grade の pass または人の確認（理由を残す確認のコマンド）で更新する。TypeScript は関数・クラスの単位でハッシュを取り、整形だけの変更は無視する。コード以外はファイル全体のハッシュ
- PJR-KGZY で共通の解決（src/shared/repo-ref.ts・repo-resolver.ts）を実装済み。`evidence_refs` の `<repo>`:`<path>` の存在と re-export の検査は宣言したリポジトリの中で行う。手元に無いリポジトリは requireAvailable で誤りにする。宣言したリポジトリの文書の grade の結果の参照は KGZY で据え置いた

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

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
