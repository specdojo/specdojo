---
specdojo:
  id: prj-0001:pjr-1j3x-remove-noop-options
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-03T21:45:05Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-03T23:21:39Z"
  conclusion: kata list・show・status の --dry-run は受け付けたまま非推奨の警告を出してヘルプから隠し、config scaffold・exec scaffold の --global はヘルプから外し、指定されたときは書き込む前に、user-level の生成に対応しないこととリポジトリの設定を作る指定を示して失敗するようにした。統合後の CLI で警告とエラーの文、ヘルプに --global が出ないことを確かめた
  derived_from:
    - PJR-DWN5
---

# PJR-1J3X 働きのないオプションを外す（DWN5 の O2）

## 1. 概要

働きのない `kata list`・`kata show`・`kata status` の `--dry-run` を非推奨にし、互換受理と警告を残してヘルプから隠す。全 provider で非対応の scaffold の `--global` もヘルプと案内から外し、指定時は書き込み前に理由とリポジトリ設定を作る指定を示して失敗させる。

## 2. 入力

- 利用者の判断（2026-12-04）: DWN5 の整理の案のうち、影響の小さい O1・O2・C1・C3 から 1 件ずつ todo にして流す
- 対象は DWN5 の個票で O2 とした kata list / show / status の --dry-run と、config scaffold / exec scaffold の --global

## 3. 完了条件

- `kata list`・`kata show`・`kata status` の `--dry-run` は、受け付けたまま「働きがなく、次の互換を変えられる版で外す」という警告を出す。ヘルプからは隠す。
- `config scaffold` と `exec scaffold` の `--global` は、どの provider でも失敗する指定のため、ヘルプと利用者向けの文書の案内から外す。指定されたときは、今と同じく失敗し、利用者の設定（user-level）の生成には対応していないことと、リポジトリの設定を作る指定を示す。
- 生成する設定・配る雛形・ほかのコマンドからこれらの指定を呼んでいないことを確かめ、呼んでいれば外す。
- 単体テストで、警告・失敗の文とヘルプの出力を確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                           | 担当   | 状態 | メモ                                                                                                                                                                |
| --- | ---------------------------------------------- | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | CLI の互換受理・警告・エラー・ヘルプを変更する | DEV    | done | kata 3 操作の警告を標準エラーへ出し、scaffold 2 入口と共有処理は書き込み前に user-level 非対応とリポジトリ設定の生成コマンドを案内する                              |
| 2   | 文書と呼び出し元を確認し、単体テストを追加する | DEV    | done | reference・設定ガイドを同期。生成設定・配布雛形・ほかのコマンドに対象指定の呼び出しなし。警告・通常出力の維持・ヘルプ・全 provider の拒否・無書き込みのテストを追加 |
| 3   | executor 側の整形・検査を行う                  | DEV    | done | Prettier・履歴リンク・catalog 検査・register build・差分検査が成功。catalog は既存の参照先に関する警告のみ                                                          |
| 4   | 親の検証を通す                                 | runner | open | pipeline の指示により executor では実行不可。型・TS/Markdown lint・単体テストなどは executor 終了後に親 runner が実行し、成功後に完了を確認する                     |

## 5. 対応結果

- `src/kata/command.ts`: `list`・`show`・`status` の `--dry-run` をヘルプから隠した。互換受理を維持し、働きがないこと・次の互換性を変えられる版で外すこと・指定を外す移行方法を標準エラーへ警告する。`eject`・`install` の有効な `--dry-run` はそのまま表示する。
- `src/shared/specdojo-config.ts`・`src/exec/commands.ts`・`src/shared/provider-scaffold.ts`: `--global` を非表示にし、provider を指定しない場合も含め、書き込み前に失敗させる。user-level 設定の生成は非対応で、`specdojo config scaffold --provider <name>` はリポジトリ設定を作る指定であると案内し、同等の user-level 設定を作れるとは説明しない。
- `tests/src/kata/command.test.ts`・`tests/src/cli-verb-taxonomy.test.ts`・`tests/src/shared/provider-scaffold.test.ts`: 警告文・フラグなしとの標準出力の一致・ヘルプ出力・両 scaffold 入口での全 provider と provider 省略時のエラー文・無書き込みを確認する単体テストを追加した。
- `docs/ja/specdojo/references/command-reference.md`・`docs/ja/specdojo/guides/exec-config-guide.md`: 閲覧系の共通指定としての案内を非推奨と移行方法に置き換え、scaffold の `--global` の案内を外した。旧 Antigravity 設計は削除前の設計記録であるため保存した。
- 呼び出し調査: `src/`・`templates/`・`tools/`・配布用 agent/skill と現行ガイドを調べ、生成設定・配布雛形・ほかのコマンドから対象指定を呼ぶ箇所はなかった。履歴内の plan・result・既存個票は保存した。
- executor 検証: 変更 10 ファイルの `npx prettier --write`、`npm run validate:history-links`、hook の `node --import tsx tools/catalog-validate-if-configured.mjs`、`node --import tsx src/specdojo.ts register build --project prj-0001`、`git diff --check` が成功。catalog の警告は変更していないカタログの re-export 参照や未作成文書などで、今回の変更へのエラーはない。YAML の変更がないため個別 schema 検査は非適用。
- 申し送り: `typecheck`・`lint:ts`・`test:unit`・`lint:md` を含む指定された親検証は runner が実行する。作業内容 No. 4 は実行後の結果を確認して完了にする。executor は result・登録簿の状態・Git 設定を変更していない。
- 再開対応（2026-12-04）: 親の単体テストで失敗した `exec scaffold --global` の 5 件は、共通の例外処理が標準出力へエラーを書いていたことが原因だった。非表示の互換受理は維持し、設定の読み込み・書き込みへ進む前に標準エラーへ共通の非対応メッセージを書き、終了コード 1 で戻るよう修正した。テストの期待値は変更していない。両入口で provider 省略・4 provider 指定の計 10 通りを直接確認し、エラー文の完全一致・終了コード 1・標準出力なし・書き込みなし・ヘルプ非表示を確認した。整形・履歴リンク・catalog 検査・register build・差分検査も成功した。`npm run test:unit` の全件確認は親 runner に委ねる。

### 5.1. CHANGELOG に書く事項

- 区分: Deprecated
- 行の文案: `kata list`・`kata show`・`kata status` の無作用な `--dry-run` を非推奨とし、ヘルプから隠しました。指定時は警告を出し、次の互換性を変えられる版で外す予定です。呼び出しからこの指定を外してください。
- 区分: Changed
- 行の文案: `config scaffold`・`exec scaffold` の非対応な `--global` をヘルプと案内から外しました。指定時は書き込み前に失敗し、user-level 設定の生成は非対応であることと、リポジトリ設定を作る `config scaffold --provider <name>` を案内します。

`CHANGELOG.md` 自体は変更していない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dwn5-prune-commands-approaches|PJR-DWN5 コマンドと approach の整理案]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
