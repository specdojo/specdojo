---
specdojo:
  id: prj-0001:xep-pjr-t9zs-20261206t225701z-58024b8a
  type: exec-plan
  rulebook: none
  task_id: PJR-T9ZS
  name: "文書の検査（変わった文書・mermaid・d2）をパッケージのコマンドにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-T9ZS 文書の検査（変わった文書・mermaid・d2）をパッケージのコマンドにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-T9ZS「文書の検査（変わった文書・mermaid・d2）をパッケージのコマンドにする」に対応する。

PJR-AV74（B1）で見つかった BRK-03 の残り。`tools/lint-changed.mjs`・`tools/lint-mermaid.mjs`・`tools/lint-d2.mjs` が `packages/docs-lint`・`packages/docs-site` を相対パスで読むため、分けた後の `specdojo-specdojo` で変わった文書と図の検査が動かない。移す前に、これらをパッケージのコマンドとして呼べるようにする。

## 2. 対象項目

- `id`: PJR-T9ZS
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-08
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-t9zs-docs-lint-subcommands.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-T9ZS/20261206T225701Z-58024b8a/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者が 2026-12-07 に、移した後ではなく移す前に行うことを承認した（担当 DEV・期限 12/8、実行は sonnet、代わりは opus）
- npm への公開は移す日の v0.15.0 の公開に含める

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

## 再開の指示（2026-12-06T23:06:19.971Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- packages/docs-lint/package.json に mermaid 12.3.0 と markdown-it を足し、package-lock.json も更新した（develop に取り込み済み。worktree は統合先と同期される）。docs-site を docs-lint に依存させない方針に完了条件 1 を直した。exports の ./d2-version と docs-site の依存は足さない。D2_VERSION は両方に置き、版の一致をテストで確かめる。worktree の packages/docs-lint で npm install を流してから、handoff の (1)〜(8) を進める。

## 再開の指示（2026-12-06T23:20:43.442Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証の test-integration で tests/tools/hook-tool.integration.test.ts の 2 件（checks Mermaid diagrams with the main checkout's dependencies と checks Markdown without Mermaid diagrams）が落ちた。エラーは Cannot find package 'unified' imported from（同期用 worktree）/packages/docs-lint/src/lint-mermaid.mjs。このテストは、node_modules の無い同期用の worktree で hook を流しても、主の作業ツリーの依存で検査が動くことを確かめている。薄い入口の tools/lint-mermaid.mjs・lint-d2.mjs・lint-changed.mjs は、作業ディレクトリ（cwd）ではなく入口のファイル自身の置き場（import.meta.url）から packages/docs-lint を解決して呼ぶようにし、検査の対象のファイルは今までどおり cwd から選ぶ。直したら npx vitest run --config vitest.integration.config.ts tests/tools/hook-tool.integration.test.ts が通ることを確かめる（流せなければ親の検証で確かめると書く）。worktree の packages/docs-lint の npm install はオーケストレーターが済ませ、src/mermaid-config.json も消した。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
