---
specdojo:
  id: prj-0001:xep-pjr-qx7h-20261205t043642z-17542f42
  type: exec-plan
  rulebook: none
  task_id: PJR-QX7H
  name: "手元の設定（specdojo.local.config.json）を worktree ごとに持てるようにする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-QX7H 手元の設定（specdojo.local.config.json）を worktree ごとに持てるようにする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-QX7H「手元の設定（specdojo.local.config.json）を worktree ごとに持てるようにする」に対応する。

linked worktree で、その worktree の .specdojo/specdojo.local.config.json を主の作業ツリーのファイルの上に重ねて読む。環境変数 `SPECDOJO\_LOCAL\_CONFIG` を最優先とし、runner のタスク用 worktree は今のまま守る。あわせて、端末ごとに主に扱う project を本体に置けるよう規範を直す

## 2. 対象項目

- `id`: PJR-QX7H
- `type`: todo
- `priority`: medium
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-qx7h-local-config-per-worktree.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-QX7H/20261205T043642Z-17542f42/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の判断（2026-12-05）: 手元の設定を worktree ごとに持てるようにする。担当は DEV、期限は 12/17
- きっかけ: 別の Windows の端末で、本体の作業ツリー（specdojo）を prj-0002 にし、prj-0001 を worktree（../specdojo-prj-0001）に置きたい。prj-0001 の共有の設定は prj-0002 の置き場を ../specdojo-prj-0002 と宣言しているので、その worktree では ../specdojo へ差し替えたいが、手元の設定は worktree のあいだで 1 つ（主の作業ツリーのもの）しか読まれず、主（prj-0002）で読むと「同じ名前の project がある」で止まる。オーケストレーターが一時的な worktree で確かめた（2026-12-05）
- 今の読み方（設定リファレンスの「読むファイルの順序」）: 主の作業ツリーではそのファイル、linked worktree では環境変数 `SPECDOJO_LOCAL_CONFIG` があればその絶対パス、無ければ主の作業ツリーのファイル。worktree の中の同じ名前のファイルは読まない。runner は worktree の子のプロセスへ主のファイルのパスを渡す
- 会話で決めた作りの案: (1) 環境変数 > その worktree のファイル > 主のファイルの順。(2) worktree のファイルは主のファイルの上に重ねる（差し替えたキーだけ上書き）。`sync_worktree_root` のような端末全体の設定は主に 1 つ。(3) runner は起動した作業ツリーで実際に効いている設定を環境変数で子へ渡し、agent がタスク用 worktree に置いたファイルは読まれない。保護された設定の検査は残す。(4) config show に読んだファイルと各キーの出どころを出す。(5) worktree にファイルが無ければ今と同じ
- PJR-5BPK で足した規範（git-branching-standard の「project ごとの常設の作業ツリー」）は「最初の project は本体の作業ツリーを使う」と書いている。これを「その端末で主に扱う project」に直すことを、この項目で行う（利用者の依頼、2026-12-05）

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
