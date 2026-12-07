---
specdojo:
  id: prj-0001:xep-pjr-g67a-20261207t034010z-0ff85ff7
  type: exec-plan
  rulebook: none
  task_id: PJR-G67A
  name: "拡張のテストを拡張の中で動く形にする"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: DEV
---

# Edit Plan: PJR-G67A 拡張のテストを拡張の中で動く形にする

## 1. このタスクで行うこと

プロジェクト登録簿の項目 PJR-G67A「拡張のテストを拡張の中で動く形にする」に対応する。

PJR-BNMA（sol の再監査）の SOL-01 と、PJR-6MVW の NEW-04 への対応。root の `tests/packages/vscode-specdojo/` の拡張のテスト 3 件（`chat`・`markdown-table`・`doc-index-contract`）は Vitest で書かれ、`tests/helpers/chat-renderer-suite.ts` は `packages/docs-site` の依存（`markdown-it`・`@vue/compiler-dom`）を相対パスで読む。一方、拡張の `npm test` は Node のテストの仕組みで `test/` だけを対象にする。PJR-S3PZ の作業 14 で写すだけでは動かないため、移す前に拡張の中で動く形にする。

## 2. 対象項目

- `id`: PJR-G67A
- `type`: todo
- `priority`: high
- `owner`: DEV
- `due`: 2026-12-08
- `個票`: `docs/ja/projects/prj-0001/controls/project-register/pjr-g67a-vscode-tests-into-extension.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/register/PJR-G67A/20261207T034010Z-0ff85ff7/result.md`

## 個票の入力（前提）

次の入力を作業の前提として参照する。完了条件は別節に従う。

- 利用者が 2026-12-07 に、移す前に直す項目として起票を承認した（担当 DEV・期限 12/8）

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

## 再開の指示（2026-12-07T03:49:48.976Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- オーケストレーターが worktree の packages/vscode-specdojo で検査を流した。npm run compile と npm run lint は通った。npm test は tsc -p tsconfig.test.json の段で次の 2 件の型エラーで止まった。test/chat.test.ts(219,39) error TS2554 Expected 2 arguments, but got 5。test/chat.test.ts(238,21) error TS2352 Conversion of type '{ fence?: undefined; }' to type '{ fence: ... }' may be a mistake（unknown を経由するか、代役オブジェクトの型を合わせる）。npm run format:check は test/chat.test.ts の整形の差分を 1 件出した。この 3 つを直す。npm を流せない場合は、直した後の検査はオーケストレーターが流すと result に書き、完了として報告してよい。

## 再開の指示（2026-12-07T03:55:16.906Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- コードはもう直さない。オーケストレーターが worktree の packages/vscode-specdojo で、直した後の状態の検査を流し、すべて通った。npm run compile は終了コード 0。npm test は tsc の後に node --test で 41 件すべて通った（既存の repo-path 16 件と移した 3 ファイルの 25 件）。npm run lint は終了コード 0。npm run format:check は All matched files use Prettier code style。この 4 つの validations は、オーケストレーターが流した結果として status を passed にし、summary にその旨と件数を書いて、完了として報告する。root の typecheck・lint:ts・test:unit と npm test の全件は親の検証で確かめる。

`共通規約 sha256:c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1` `docs/ja/projects/prj-0001/execution/conventions/c62c698c4ff37cafa4ef082f8732ea1afd7b0bd12fa59f8e3b539fbcc9861eb1.txt`
