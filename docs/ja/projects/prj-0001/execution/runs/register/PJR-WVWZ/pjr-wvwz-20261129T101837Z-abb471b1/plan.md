---
specdojo:
  id: prj-0001:xep-pjr-wvwz-20261129t101837z-abb471b1
  type: exec-plan
  rulebook: none
  task_id: PJR-WVWZ
  name: "sync の専用 worktree で repos の相対パスを解決できず、register の記帳が止まる"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-WVWZ sync の専用 worktree で repos の相対パスを解決できず、register の記帳が止まる

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-WVWZ「sync の専用 worktree で repos の相対パスを解決できず、register の記帳が止まる」に対応する。

`register\_sync` を有効にし repos を宣言した project で、.git/specdojo/sync 以下の専用 worktree で設定を読むと repos[].path を worktree から解決して存在しないと判定し、register ... --commit が止まる。止まった後の案内も記帳が残っているかのように誤っている

## 2. 対象項目

- `id`: PJR-WVWZ
- `type`: issue
- `priority`: high
- `owner`: DEV
- `due`: 2026-11-30
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-wvwz-sync-worktree-repos-path.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-WVWZ/pjr-wvwz-20261129T101837Z-abb471b1/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者の報告（2026-11-29、indie 経由）: specdojo 0.10.0。projects.prj-0001.sync.enabled: true、remote: origin、ブランチ名は既定。repos[0].path は "../OpenFisca-Japan"（主の作業ツリーから見た相対パス）
- 利用者の報告: 専用 worktree は既定の .git/specdojo/sync/register/`<hash>`/worktree で、register branch-push が作った
- 利用者の報告: register update --project prj-0001 --id PJR-VCZT --section 作業内容 --section-file `<file>` --commit -m … が Invalid .specdojo/specdojo.config.json で止まった。エラーは projects.prj-0001.repos[0].path "../OpenFisca-Japan" does not exist (resolved to …/.git/specdojo/sync/register/`<hash>`/OpenFisca-Japan)
- 利用者の報告: 止まった後、専用 worktree・専用ブランチ・develop のどれにも変更も commit も残らず、push も起きていない。ただしエラーの出力は Register bookkeeping is preserved locally と案内している
- 利用者の報告: 0.10.0 では `external_projects` の path を linked worktree でも主の作業ツリーから解決するよう直されている（PJR-EKGQ）が、repos の path は同じ扱いになっていない
- 利用者の期待: 専用 worktree で読む設定の相対パスを主の作業ツリーから解決する、または登録簿の記帳に要らない repos の存在の検査を sync の記帳では飛ばす
- オーケストレーターの見立て（2026-11-29）: src/shared/specdojo-config.ts の resolveRepoRoot が path を rootDir（専用 worktree）から解決している。設定リファレンスは path を主の作業ツリーのルートからの相対とし、linked worktree でも基準を変えないと定める。主の作業ツリーを求める repositoryIdentityRoot は project の path の解決では使われている
- 担当 DEV・期限 2026-11-30 は indie の指定（2026-11-29）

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

## 再開の指示（2026-11-29T11:05:56.444Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 前回の実行で、repos の path の解決と案内の直しと単体テストは済んだ（作業ツリーに未 commit で残っている）。残りの 3 つを行って完了させる。1 つ目は、sync を有効にし repos を宣言した一時のリポジトリで、専用 worktree を使う register update の commit が通り、専用ブランチに commit が残ることを確かめる統合テスト。2 つ目は、記帳が残っていない失敗のときに、記帳が残っていると案内しないことを確かめるテスト。3 つ目は、案内の直しで落ちるようになった既存の統合テスト tests/src/register/register-branch.integration.test.ts の stops with initialization guidance before writing if the remote branch is absent を通すこと。remote のブランチが無いときの初期化の案内（create it from the project develop branch を含む文言）は今までどおり出す。直した後に npm run typecheck、npm run lint:ts、npm run test:unit と、このテストのファイルを通す（オーケストレーターの指示、2026-11-29）。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
