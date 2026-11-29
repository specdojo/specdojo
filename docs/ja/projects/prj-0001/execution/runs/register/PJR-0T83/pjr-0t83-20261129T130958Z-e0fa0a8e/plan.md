---
specdojo:
  id: prj-0001:xep-pjr-0t83-20261129t130958z-e0fa0a8e
  type: exec-plan
  rulebook: none
  task_id: PJR-0T83
  name: "grade の指摘への手直しで、完了条件の外の指摘まで直し、文書が膨らんで読みにくくなる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
---

# Edit Plan: PJR-0T83 grade の指摘への手直しで、完了条件の外の指摘まで直し、文書が膨らんで読みにくくなる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-0T83「grade の指摘への手直しで、完了条件の外の指摘まで直し、文書が膨らんで読みにくくなる」に対応する。

完了条件を満たした後も完了条件の外の観点の major を直し続け、表の列や規則が増えて文書が読みにくくなる。手直しの止め方と大きさ・読みやすさの確かめ方を決める

## 2. 対象項目

- `id`: PJR-0T83
- `type`: issue
- `priority`: medium
- `owner`: BA
- `due`: 2026-12-31
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-0t83-grade-rework-bloats-documents.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-0T83/pjr-0t83-20261129T130958Z-e0fa0a8e/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- PJR-CPZH（代替案比較）は 3 回の手直しで本文が 27KB から 75KB に増えた（sample は 20KB）。2 回目の時点でカタログの完了条件 4 件をすべて満たしていたが、完了条件の外の観点（vp-qe-verifiability）の major が同じ趣旨で残り、それに応えるため各セルの根拠の表や集約の規則を足し続けた
- 利用者は 2026-11-17 に、grade の結果以前に内容が分かりにくいと指摘し、運用の問題として起票することを依頼した。担当は BA、期限は 2026-11-30
- 同じ手直しの流れで直した他の文書（PJR-Y5AC など）でも同じことが起きているかは、起票の時点では確かめていなかった
- PJR-Y5AC（品質管理計画）も同じだった。3 回の手直しで 5.4KB から 18.8KB（約 3.5 倍）になり、sample（15.8KB）を超えた（2026-11-17 に orchestrator が確かめた）
- PJR-7WE7 で代替案比較を作り直し、結論を変えずに 75KB から 30KB にした。完了条件に大きさの上限、判定の区分を 5 つまでとすること、完了条件の外の指摘は記録だけに留めることを書き、再 grade で完了条件 4 件がすべて満たされた
- PJR-981V の 2 回目では、直す指摘を major と明らかな誤りに絞り、ほかの minor は章を足すより言い換え・統合を優先するとした。大きさを抑えたまま pass した
- 業務仕様までの sample を orchestrator が調べた（2026-11-17）。冗長さの多くは、役割の段落、承認・公開前確認の章、管理台帳への引き継ぎ、文書の lint を検証の表に入れること、同じ判断の言い直しといった文書の運用の記述だった。運用・検証の章が全体に占める割合は sf-index 36%、cdsd 32%、sf 30%、sld 28%。rulebook がこうした章を必須または条件付きで求め、grade の観点も同じ方向に点を付ける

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

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
