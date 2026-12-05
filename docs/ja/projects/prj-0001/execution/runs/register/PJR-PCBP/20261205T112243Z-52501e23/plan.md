---
specdojo:
  id: prj-0001:xep-pjr-pcbp-20261205t112243z-52501e23
  type: exec-plan
  rulebook: none
  task_id: PJR-PCBP
  name: "版を上げた後の update が、配ったファイルの差分を見落とす"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-PCBP 版を上げた後の update が、配ったファイルの差分を見落とす

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-PCBP「版を上げた後の update が、配ったファイルの差分を見落とす」に対応する。

`specdojo update --no-interactive` で版を上げた後、配ったファイルの比較が `lefthook` の 3 ファイル（`lefthook.yml` と `tools/` の 2 ファイル）しか示さず、雛形と違う 30 近いファイルを違うと示さなかった

## 2. 対象項目

- `id`: PJR-PCBP
- `type`: issue
- `priority`: low
- `owner`: DEV
- `due`: 2026-12-17
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-pcbp-update-post-install-compare.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-PCBP/20261205T112243Z-52501e23/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用側（coderdojo-lessons-specdojo）で 0.9.2 から `npx specdojo@0.13.0 update --to 0.13.0` を流した（2026-12-05）。版を上げる前の `--dry-run` では、オーケストレーターの定義・`.specdojo/claude/settings.edit.json` など 31 ファイルが違うと示された。
- `--no-interactive` で版を上げた直後の出力では、違うファイルとして `lefthook.yml` と `tools/` の新しい 2 ファイルだけが示された。diff で比べると、`.claude/agents/specdojo-orchestrator.md` などは `node_modules/specdojo/templates` と違ったままだった。
- 上げた後の比較が、入った版の雛形を「前の版」として扱っている可能性がある。`config scaffold --provider <name> --force` で雛形にそろえて回避した。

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

## 変更範囲による実行待ち

- 2026-12-05T11:21:45.730Z: `PJR-PCBP` は `PJR-3ZT2` の統合を待った。重複: `project:lefthook.yml <> project:lefthook.yml`。

## 再開の指示（2026-12-05T11:28:49.934Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- sandbox にはネットワークが無いため、オーケストレーターが旧版と更新先の tarball を worktree の tmp/pcbp-packages/specdojo-0.9.2.tgz と specdojo-0.13.0.tgz に置いた（tmp/ は Git の管理外）。手での再現には、これを tar で展開して一時リポジトリの node_modules/specdojo に置く・npm install --offline で入れる、などを使ってよい。ただし、統合テストはネットワークも tarball も使わずに動く形にする（例: 今の package の templates・dist を一時ディレクトリへ写し、雛形の一部と version を書き換えて旧い版に見立て、それを node_modules/specdojo に置いてから update の比べ方を流す）。再現できたら原因を書いて直し、再現できなければ試した条件と結果を書いて止める（完了条件のとおり）。

## 再開の指示（2026-12-05T11:57:28.757Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- オーケストレーターの再現（2026-12-05、ネットワークのある環境）: 空のリポジトリに specdojo@0.9.2 を入れて init し、npx specdojo@0.13.0 update --to 0.13.0 を --dry-run と --no-interactive で流した。provider が claude だけの構成では上げる前と後とも同じ 15 ファイル、codex と lefthook の構成では同じ 12 ファイルを示し、報告の現象は再現しなかった。完了条件の「再現できない場合は、試した条件と結果を対応結果に書いて止まる」に従い、executor 自身の試行（tarball の展開での見立て）とこのオーケストレーターの 2 通りの再現の条件と結果を対応結果に表で書き、利用側（coderdojo-lessons-specdojo）に provider の内訳・上げる前と後の update の出力の全文・init した版と手で直したファイルの有無を確かめてもらうことを申し送りに書いて、complete として報告する。コードは変えない。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
