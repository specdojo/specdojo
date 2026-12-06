---
specdojo:
  id: prj-0001:pjr-xday-migration-notices
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T00:11:20Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-06T06:20:13Z"
  conclusion: notice list / apply と doctor・update の表示を入れ、一時リポジトリで判定・dry-run・起票・2 回目を起票しないことを確かめた。オーケストレーターの定義と skill specdojo-onboarding の変更は利用者の承認のもと feature/prj-0001/notice-orchestrator（34114d8d7a）で反映し、develop へ取り込んだ（cf438d577a）
---

# PJR-XDAY 版に付けて配る「移行のお知らせ」を作り、当てはまる project の登録簿に起票できるようにする

## 1. 概要

npm の package に機械で読める移行のお知らせ（ID・対象の版・当てはまるかの判定・すること・完了の確かめ方）を入れ、update の後と doctor で当てはまるものを示し、自分の登録簿に todo として起票できるようにする。最初のお知らせは古い置き場の実行記録の移行（dist/migrations/migrate-run-records.js）にする

## 2. 入力

- 利用者の判断（2026-12-06）: 利用側の project に移行を伝える仕組みを、global handoff ではなく版に付けて配るお知らせとして作る。担当は DEV、期限は 12/24
- きっかけ: prj-0002 は PJR-VJK8 で古い置き場の実行記録を移した。ほかの project（0.10.0・0.13.0 で、`external_projects` に無い）にも移行を伝えたいが、相手の登録簿に書き込めず、移行が要るかも project ごとに違う
- オーケストレーターの案（利用者が了承）: お知らせの定義を package に入れる（例: templates/notices/`<id>.yaml`）。specdojo update の後と specdojo doctor で、当てはまるお知らせを project ごとに示す。specdojo notices apply --project `<id>`（名前は仮）で当てはまるお知らせを todo として起票し、お知らせの ID を個票に残して 2 回は起票しない。オーケストレーターの定義と skill specdojo-onboarding のセッションの始めの手順に、doctor を流してお知らせがあれば起票を提案することを足す

## 3. 完了条件

- お知らせの定義の形（ID・題・対象の版の範囲・当てはまるかの判定・すること・完了の確かめ方・起票する todo の題と完了条件の雛形）を決め、schema を作る。置き場は package に入る場所にし、`package.json` の `files` を変える必要があれば、保護された設定のため案を書く。
- 判定は、宣言的な条件（ファイルやディレクトリの有無、設定のキーの有無など）で書けるようにし、任意のコマンドを流す判定は持たない（配った定義から利用者の環境で勝手にコマンドを流さないため）。
- `specdojo update` の後と `specdojo doctor` で、設定の各 project について当てはまるお知らせを示す。当てはまらない project には出さない。既に起票した、または完了したお知らせは出さない（どこで見分けるかを決めて書く）。
- 当てはまるお知らせを自分の登録簿に todo として起票するコマンドを作る（名前は既存のコマンドの付け方に合わせて決め、理由を書く）。`--dry-run` で起票の中身を示す。お知らせの ID を個票に残し、同じお知らせを 2 回は起票しない。
- 最初のお知らせとして、古い置き場（`execution/exec/plans`・`results`・`evidence`）の実行記録の移行を書く。判定は古い置き場にファイルがあること、することは `node node_modules/specdojo/dist/migrations/migrate-run-records.js --project <id> --dry-run` から始める手順、完了の確かめ方は `exec validate --records-only` と、移せない記録が古い置き場に残ることの説明。
- オーケストレーターの定義（`.agents/specdojo-orchestrator.agent.md` の「セッションの始めと終わり」）と skill `specdojo-onboarding` に、`doctor` を流してお知らせがあれば起票を提案することを足す案を書く（保護された設定のため、全文の案を個票の対応結果と報告の `handoff` に書く）。
- 単体テストと統合テスト（一時的なリポジトリに古い置き場の記録を置いて、示す・起票する・2 回目は起票しない・当てはまらない project には出さない）で確かめる。
- コマンドリファレンスと、版を上げる手順のガイドに使い方を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                  | 担当 | 状態 | メモ                                                                                                                                                                                       |
| --- | --------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | お知らせの定義の形と schema を決める                                  | DEV  | done | `docs/specdojo/schemas/v1/notice.schema.yaml`。置き場は `templates/notices/<id>.yaml` で、`templates` と `docs/specdojo` は既に `package.json` の `files` にあるため変更不要               |
| 2   | 宣言的な判定と、起票済み・完了の見分けを実装する                      | DEV  | done | `src/notice/notice.ts`。条件は `path_exists`・`path_missing`・`dir_has_files`・`config_key_present`・`config_key_missing` を `all` / `any` で組む。コマンドを流す判定は持たない            |
| 3   | `notice list` / `notice apply` を作る                                 | DEV  | done | `src/notice/command.ts`。`apply` は `register add --batch` の 1 回の記帳で起票し、`--dry-run`・`--commit`・`--by`・`--id` を持つ                                                           |
| 4   | `doctor` と `update` で当てはまるお知らせを示す                       | DEV  | done | `src/commands/doctor.ts` は `[!!] notice <project-id>` の警告（終了コードは変えない）。`src/update/run.ts` は配ったファイルの確かめの後に示す                                              |
| 5   | 最初のお知らせ（古い置き場の実行記録の移行）を書く                    | DEV  | done | `templates/notices/run-records-relocation.yaml`                                                                                                                                            |
| 6   | 単体テストと統合テストを足す                                          | DEV  | done | `tests/src/notice/notice.test.ts`・`tests/src/notice/notice.integration.test.ts`・`tests/src/update/run.test.ts`                                                                           |
| 7   | コマンドリファレンスと版を上げる手順のガイドに使い方を書く            | DEV  | done | `command-reference.md` の「移行のお知らせ（notice）」と `doctor` の説明、`quick-start-guide.md` の版を上げる段落                                                                           |
| 8   | オーケストレーターの定義と skill `specdojo-onboarding` の変更案を書く | DEV  | done | 保護された設定のため、案を対応結果と報告の `handoff` に書いた。反映は利用者の承認の後                                                                                                      |
| 9   | 型の検査・lint・単体テスト・Markdown の検査を通す                     | DEV  | done | executor で単体テストと対象の Markdown・schema の検査を流した。全体の `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` は親 runner の検証の結果を正とする |

## 5. 対応結果

### 5.1. 実施内容

- お知らせの定義を `templates/notices/<id>.yaml` に置き、`docs/specdojo/schemas/v1/notice.schema.yaml` で検査する。項目は ID・題・対象の版の範囲（`versions.min` 以上、`versions.below` 未満。動いている specdojo の版と比べる）・判定（`applies_when`）・すること（`steps`）・完了の確かめ方（`verification`）・起票する todo の題と完了条件の雛形（`todo`）。ファイル名と ID が違う定義は読み込みで止める。
- 判定は宣言的な条件だけで書く。パスの `{base_path}`・`{execution_path}`・`{project_register_path}`・`{project_id}` を project の値に置き換え、リポジトリの外を指すパスは止め、symlink は辿らない。値の無い置き換え（登録簿の置き場が無いなど）を含む条件は当てはまらないとみなす。
- 起票済みの見分け: 起票した個票の「入力」に `` `notice:<id>` `` の印を残し、登録簿の個票（`generated/` と `pjr-index.md` を除く）と、同期を使う project ではローカルの同期ブランチとその追跡ブランチ（`<remote>/<branch>`）の登録簿（`git grep`）からこの印を集める。完了の見分け: 移行を終えると判定に当てはまらなくなるため示さない。
- コマンド名は `notice list` / `notice apply` とした。理由は、既存のコマンドが単数の名詞の群（`register`・`routine`・`job`・`kata`）に動詞の下位コマンドを付ける形で、`config scaffold`・`register add` と同じ並びになるため。
- `notice apply` は当てはまるお知らせをまとめて `register add --batch` の 1 回の記帳で起票する。概要に `summary`、完了条件に `todo.done_criteria` と `verification`、作業内容の表に `steps` を入れる。`--dry-run` は起票する個票と register のイベントを示して何も書かない。記帳の検査・同期ブランチ・commit は `register add` に任せる。
- `doctor` は project ごとに当てはまるお知らせを `[!!] notice <project-id>` の警告として示し、終了コードは変えない。`update` は上げた先の版のパッケージのお知らせを、配ったファイルの確かめの後に示す。`update` は `src/notice` を直接読まず、`UpdateDeps.reportNotices` で受け取る（`src/notice` が `src/update/version.ts` を使うため、機能の間の循環を作らない）。
- 最初のお知らせ `run-records-relocation`（0.14.0 以上）: 古い置き場（`execution/exec/plans`・`results`・`evidence`）にファイルがあると当てはまる。することは `migrate-run-records.js --project <id> --dry-run` から始める手順、確かめ方は `exec validate --project <id> --records-only` と、移せない記録が `missing` に出て古い置き場に残ることの説明。
- prj-0001 自身は古い置き場に記録が無く、`notice list --all` で `does not apply` になることを確かめた。

### 5.2. 成果物

- `docs/specdojo/schemas/v1/notice.schema.yaml`（新規）
- `templates/notices/run-records-relocation.yaml`（新規）
- `src/notice/notice.ts`・`src/notice/command.ts`（新規）
- `src/specdojo.ts`・`src/commands/doctor.ts`・`src/commands/update.ts`・`src/update/run.ts`
- `tests/src/notice/notice.test.ts`・`tests/src/notice/notice.integration.test.ts`（新規）・`tests/src/update/run.test.ts`
- `docs/ja/specdojo/references/command-reference.md`・`docs/ja/specdojo/guides/quick-start-guide.md`

### 5.3. オーケストレーターの定義の変更案

保護された設定のため反映していない。`.agents/specdojo-orchestrator.agent.md` の「セッションの始めと終わり」の箇条書きを次の全文に置き換える案。本文はバイト一致で保つ薄いラッパー（`.github/agents/specdojo-orchestrator.md` など）と配る原本にも同じ変更が要る。

```markdown
- 始めるとき: 登録簿の一覧（`generated/pjr-handoffs.md`）で開いている `handoff` を探して読む。読んだら、受け取った主体（自分なら `specdojo-orchestrator`）を `--by` にして `npx specdojo register close --project <project-id> --id <PJR-XXXX> --by <actor> --commit` で close する。判断待ちの `question` は `handoff` と一緒に閉じない。
- 始めるとき（移行のお知らせ）: `npx specdojo doctor` を流す。担当する project の `[!!] notice <project-id>` の行があれば、`npx specdojo notice apply --project <project-id> --dry-run` で起票する todo の題・完了条件・作業内容を確かめ、「承認の聞き方」の順で起票を提案する。承認を得たら `--dry-run` を外し、`--by specdojo-orchestrator --commit` で起票する。起票済みのお知らせは `doctor` に出ないため、同じ提案を繰り返さない。ほかの project のお知らせは起票せず、出ていることだけを伝える。
- 終えるとき: `npx specdojo orchestrator handoff --project <project-id> --dry-run` で中身を示し、承認を得て `--by specdojo-orchestrator --commit` で起票する。起票の後、引き継ぎ元と先・有効な承認の範囲・注意点を `register update --section` で書く。利用者の返事を待っていることは、先に `question` として起票しておく。
- 長く効く知見は運用メモ（`where playbook` で引く）に、セッションの引き継ぎは `handoff` に、待っている判断は `question` に分ける。
```

### 5.4. skill `specdojo-onboarding` の変更案

保護された設定のため反映していない。配る原本 `templates/agent-skills/specdojo-onboarding/SKILL.md` と、このリポジトリの `.agents/skills/specdojo-onboarding/SKILL.md` の「1. 状況を読む（聞かない）」を次の全文に置き換える案。

```markdown
### 1. 状況を読む（聞かない）

次を読み、すでに決まっている項目を把握する。ここでは利用者に質問しない。

- `npx specdojo config show` の内容（`current_project`・`projects`・`repos`・`catalog_path`・`external_projects`・`sync`・`register_sync`）
- 登録簿の一覧の起票の数と、開いている `todo` の内容（コードの変更を含むか）
- `.specdojo/specdojo.local.config.json` があるか
- `npx specdojo doctor` の出力。`[!!] notice <project-id>` の行（版を上げた後の移行のお知らせ）があれば、手順 2 の前に、`npx specdojo notice apply --project <project-id> --dry-run` で示す起票の中身を添えて、todo として起票するかを聞く。承認を得てから `--dry-run` を外して `--commit` で起票する。
```

### 5.5. CHANGELOG に書く事項

区分: 追加

- `specdojo notice list` / `notice apply` を追加しました。版に付けて配る移行のお知らせ（`templates/notices/<id>.yaml`、形は `notice.schema.yaml`）のうち、設定の各 project に当てはまるものを、`specdojo update` の後と `specdojo doctor` が示します。`notice apply --project <id> --dry-run` で起票の中身を確かめ、自分の登録簿へ todo として起票できます。起票した個票に残す `` `notice:<id>` `` の印で、同じお知らせは 2 回は起票しません。判定はファイルやディレクトリの有無、設定のキーの有無といった宣言的な条件だけで、お知らせからコマンドを流すことはありません。最初のお知らせは、古い置き場（`execution/exec/plans`・`results`・`evidence`）の実行記録を `dist/migrations/migrate-run-records.js` で移す手順です（PJR-XDAY）。

### 5.6. 残課題

- オーケストレーターの定義と skill `specdojo-onboarding` の変更案（「オーケストレーターの定義の変更案」「skill `specdojo-onboarding` の変更案」）を、利用者の承認の後に反映する。
- 同期を使う project で、ほかの clone が起票した個票をまだ `git fetch` していないと、起票済みのお知らせがもう一度示されることがある。`git fetch` してから `notice apply` する。
- `CHANGELOG.md` への反映は、上の「CHANGELOG に書く事項」を release の担当が取り込む。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]（「移行のお知らせ（notice）」と `doctor`）
- [[specdojo:quick-start-guide|Quick Start ガイド]]（版を上げる手順）
- [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]]（最初のお知らせが案内する移行）
- [[prj-0001:pjr-wg00-migrate-run-records-script]]（移行スクリプトを配った項目）
