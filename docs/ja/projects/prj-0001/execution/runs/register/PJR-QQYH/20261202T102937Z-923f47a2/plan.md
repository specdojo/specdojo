---
specdojo:
  id: prj-0001:xep-pjr-qqyh-20261202t102937z-923f47a2
  type: exec-plan
  rulebook: none
  task_id: PJR-QQYH
  name: "導入直後のリポジトリで schedule strategy generate が配布 kata の grade 不在で止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-QQYH 導入直後のリポジトリで schedule strategy generate が配布 kata の grade 不在で止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-QQYH「導入直後のリポジトリで schedule strategy generate が配布 kata の grade 不在で止まる」に対応する。

導入直後のリポジトリでは、配った kata に grade の記録が無いため、`author-deliverable` などの intent で approach が `undecided` になり、`schedule strategy generate` が止まる。入門ガイドの epic から schedule へ展開する手順は、この段を越えられない。

## 2. 対象項目

- `id`: PJR-QQYH
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-10
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-qqyh-fresh-repo-kata-grade-missing.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-QQYH/20261202T102937Z-923f47a2/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 2026-12-02 の夜、G434 の確かめとして空のリポジトリ（npm pack --ignore-scripts した 0.11.0 の版を npm install）で入門ガイドの epic の手順を通した
- epic（track launch・domain glossary）、カタログの判定計画（catalog plan scaffold）、catalog scaffold --plan、dct-index.yaml、strategy の scope と `approach_rules`（intent author-deliverable）までは通った
- schedule strategy generate が「gl-lp approach を導出できない（grade がない Kata rulebook, sample）」で止まった。続けて「strategy profile の選択結果が無い」「`owner_rules` が空になる」も出る
- kata の grade は project の grade の記録か kata の frontmatter の grade から読むが、配布物にはどちらも無い（src/schedule/approach.ts の usability が unknown になる）
- 入門ガイドにも CLI の案内にも、kata を grade する段や回避の方法が書かれていない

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

## 再開の指示（2026-12-02T10:38:22.390Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 空のリポジトリでの通しの確かめは、オーケストレーターが行い、個票の対応結果に記録した（登録簿で記帳済み）。worktree の個票は統合先の版に戻してある。個票を書き換えず、残りの完了条件と検査（typecheck・lint:ts・test:unit・lint:md）を確かめて、完了として報告する。後片付けは済んでいる。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
