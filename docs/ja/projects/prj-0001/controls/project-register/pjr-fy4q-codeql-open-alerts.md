---
specdojo:
  id: prj-0001:pjr-fy4q-codeql-open-alerts
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T09:27:47Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T10:37:01Z"
  conclusion: CodeQL の 11 件を確かめ、#9 を直し（表のセルで \ も逃がす）、#20 を誤検知、#11〜#19 を想定どおりと判断した。閉じる理由の文案は対応結果の表にある
---

# PJR-FY4Q CodeQL の開いた警告 11 件を確かめ、直すか理由を付けて閉じる

## 1. 課題内容

code scanning に開いたままの CodeQL の警告 11 件（js/incomplete-sanitization 2 件・js/shell-command-injection-from-environment 9 件）を 1 件ずつ確かめ、直すか、誤検知・想定どおりとして理由を付けて閉じる。v0.13.0 の PR #50 で CodeQL の確認が失敗として出た

## 2. 入力

- 利用者の判断（2026-12-05）: v0.13.0 は CodeQL の警告を開いたままリリースし、警告は別の issue で 1 件ずつ確かめる。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: PR #50（develop → main）で CodeQL の確認が「10 new alerts including 1 high」で失敗した。開いた警告は #9・#11〜#20 の 11 件で、いずれも最新の検出は refs/heads/main にあり、12-03 以前から main にある。PR の差分で行が動いたため新しいものとして数えられたと見ている
- 警告の一覧: #9 js/incomplete-sanitization src/commands/nightly-integration-tests.ts:105、#20 js/incomplete-sanitization src/commands/orchestrator.ts:113、#11 doctor.ts:43、#12 nightly-integration-tests.ts:208、#13 exec/parent-validation.ts:630、#14 exec/worktree-ops-commit.ts:727、#15 exec/worktree-process.ts:55、#16 register/external-project.ts:215、#17 shared/dist-freshness.ts:163、#18 update/system.ts:17、#19 update/system.ts:125（#11〜#19 は js/shell-command-injection-from-environment）
- オーケストレーターの見立て（確かめていない）: #20 は glob の特殊文字を逃がす前に \ を / へ置き換えており、誤検知の見込み。#11〜#19 は手元の CLI が環境変数や手元のパスからコマンドを組んで起動するもので、多くは想定どおりの見込み。Windows で cmd.exe を介す platformSpawn の経路を含む
- 運用メモの「依存とコードのセキュリティ検査」では CodeQL は止めない扱いで、結果は Security タブの code scanning に出る

## 3. 影響範囲

| 観点         | 影響                                                                                                                                                       |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | 入力の 11 件の警告の箇所（`src/commands/`・`src/exec/`・`src/register/`・`src/shared/`・`src/update/`）と、コマンドを起動する共通の経路（`platformSpawn`） |
| スケジュール | v0.13.0 には含めない。期限 12/17                                                                                                                           |
| コスト       | 1 件ずつ、入力の出どころと起動の経路を読む調べ。直すものは小さな変更とテスト                                                                               |
| 品質         | 本当に危ない経路を見落とさない。誤検知を閉じて、新しい警告が埋もれないようにする                                                                           |
| 関係者       | DEV（調べと直し）、利用者（GitHub の警告を閉じる操作）                                                                                                     |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 原因     | 未確定。CodeQL は、環境変数や手元のパスから組んだ文字列をコマンドとして起動する箇所と、`\` を逃がさずに特殊文字を逃がす箇所を警告している                    |
| 対応策   | 1 件ずつ、入力の出どころ（利用者の指定・設定・環境変数・リポジトリの中のパス）と起動の仕方（shell を介すか、引数の配列か）を確かめ、直すか、閉じる理由を書く |
| 依存事項 | GitHub の警告を閉じる操作（dismiss）は利用者が行う。閉じる理由の文案は個票に書く                                                                             |
| 完了条件 | 下の一覧                                                                                                                                                     |

完了条件:

- 入力の 11 件について、警告の番号・規則・箇所・入力の出どころ・起動の仕方・判断（直す・誤検知・想定どおり）・理由を表にして、個票の対応結果に書く。
- 直すと判断したものは直し、直した経路を確かめる単体テストを足す。shell を介さずに引数の配列で起動できる箇所は、その形に寄せる。Windows で `cmd.exe` を介す経路（`platformSpawn`）は、既存の escape の規則とテストを崩さない。
- 誤検知・想定どおりと判断したものは、GitHub で閉じるときの理由（`false positive` か `won't fix` と、1〜2 文の説明）を個票の対応結果に書く。
- 同じ種類の警告を今後どう扱うか（コードに注記を残すか、CodeQL の設定で除外するか）の案を書く。`.github/workflows/codeql.yml` などの保護された設定を変える場合は、全文の案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（直したものが無ければ「なし」）。

## 5. 対応結果

### 調査範囲と判断

2026-12-05、入力にある 11 件を現在のソースと呼び出し元で照合した。#9 は修正、#20 は誤検知、#11〜#19 は利用者の実行環境を信頼する CLI の想定どおりと判断する。GitHub の最新の検出経路・状態はこの executor では取得していないため、下表の行番号は起票時の位置であり、現在の検出結果を表すものではない。

規則は次の CodeQL の説明を参照した。不完全なエスケープは表示崩れも対象とし、環境由来の shell コマンドは環境のパスや特殊文字がコマンドの意味を変える経路を対象とする。

- 不完全なエスケープ: <https://codeql.github.com/codeql-query-help/javascript/js-incomplete-sanitization/>
- 環境由来の shell コマンド: <https://codeql.github.com/codeql-query-help/javascript/js-shell-command-injection-from-environment/>

下表の S は `js/incomplete-sanitization`、E は `js/shell-command-injection-from-environment`。箇所はすべて `src/` からの相対パス。「閉じる理由」は利用者が GitHub に入力する文案を兼ねる。

| 警告 | 規則 | 箇所（起票時）                                                               | 入力の出どころ                                                                                            | 起動の仕方・用途                                                                                | 判断・理由／閉じる理由                                                                                                                                                                                                                 |
| ---- | ---- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #9   | S    | `commands/nightly-integration-tests.ts:105`                                  | Vitest JSON の失敗したテストのファイル名・名前・メッセージ                                                | 起動なし。Markdown 表のセルへ埋め込む                                                           | **修正**。既存の `\` の直後のパイプへ `\` を足すとエスケープが相殺され、列が増える。`\` とパイプを同じ置換で逃がすよう変更した。dismiss せず、main 反映後の解析で解消を確認する。                                                      |
| #20  | S    | `commands/orchestrator.ts:113`（現在の Claude 参照ディレクトリの glob 生成） | 設定の参照ディレクトリのパス                                                                              | 起動文字列ではなく Claude の `--disallowedTools` の `Edit(...)` 規則を引数配列へ追加            | **誤検知／false positive**。glob 特殊文字を逃がす前にすべてのバックスラッシュをスラッシュへ変換しているため、入力のバックスラッシュでエスケープを相殺できません。変換順序を保持する回帰テストと注記を追加しました。                    |
| #11  | E    | `commands/doctor.ts:43`                                                      | 固定のツール名と版確認用引数、利用者の PATH と Windows の `ComSpec` / `COMSPEC`                           | `platformSpawn` → `spawnSync`。POSIX は argv、Windows の shim は escape 後に `cmd.exe /d /s /c` | **想定どおり／won't fix**。doctor は利用者の PATH にある CLI を検査し、Windows の shim には利用者の信頼済みコマンドプロセッサを使います。コマンドと引数は分離し、shim の引数は共通処理で escape しています。                           |
| #12  | E    | `commands/nightly-integration-tests.ts:208`                                  | OS の一時ディレクトリ配下の JSON 出力先、固定の npm 引数、PATH / `ComSpec`                                | `platformSpawn` → `spawn`。npm の統合テストを実行                                               | **想定どおり／won't fix**。一時パスは単独の出力先引数として渡し、POSIX では shell を介さず、Windows の npm shim では共通の escape を通します。npm とコマンドプロセッサは利用者の信頼済み実行環境から選びます。                         |
| #13  | E    | `exec/parent-validation.ts:630`                                              | 固定許可リストの検査コマンド・引数、対象 repository の cwd、PATH / `ComSpec`                              | `platformSpawn` → `spawn`、明示的な `shell: false`                                              | **想定どおり／won't fix**。通常の親検証は固定許可リストの npm script を引数配列で実行し、cwd はコマンド文字列へ連結しません。Windows shim の起動には共通の escape と信頼済みのコマンドプロセッサを使います。                           |
| #14  | E    | `exec/worktree-ops-commit.ts:727`                                            | worktree または SpecDojo package の `node_modules/.bin/markdownlint` のパス、result の相対パス、`ComSpec` | `platformSpawn` → `spawnSync`。result の Markdown 検査                                          | **想定どおり／won't fix**。依存として導入されたローカルの markdownlint と result パスをコマンド・引数に分けて渡します。信頼済み repository のコードと依存を実行する経路であり、Windows shim の特殊文字は共通処理で escape しています。 |
| #15  | E    | `exec/worktree-process.ts:55`                                                | 呼び出し元が選ぶ npm、worktree の SpecDojo CLI、`process.execPath` とローカル script、PATH / `ComSpec`    | `platformSpawn` → `spawn`、明示的な `shell: false`。依存導入・生成・dist の更新                 | **想定どおり／won't fix**。利用者が選んだ repository の npm・SpecDojo・Node を引数配列で起動する処理です。通常の実行ファイルは shell を介さず、Windows shim だけを共通の escape と信頼済みコマンドプロセッサで起動します。             |
| #16  | E    | `register/external-project.ts:215`（現在の `runTarget`）                     | 設定の外部 project パス、導入済み SpecDojo shim または `process.execPath`、利用者の登録引数、`ComSpec`    | `platformSpawn` → `spawnSync`。外部 CLI の版確認と登録の委譲                                    | **想定どおり／won't fix**。利用者が設定した外部 repository に導入済みの CLI へ登録引数を配列で渡します。Windows shim は共通の escape を通し、改行を含む引数は起動前に拒否します。                                                      |
| #17  | E    | `shared/dist-freshness.ts:163`                                               | ローカルの package root、固定の `npm run build` 引数、PATH / `ComSpec`                                    | `platformSpawn` → `spawnSync`、明示的な `shell: false`                                          | **想定どおり／won't fix**。package root は cwd にだけ渡し、固定の npm 引数へ連結していません。利用者の信頼済み npm と Windows コマンドプロセッサを選び、shim の起動は共通の escape を通します。                                        |
| #18  | E    | `update/system.ts:17`                                                        | パッケージ名・版指定、更新用の一時パス、PATH / `ComSpec`                                                  | `platformSpawn` → promisify した `execFile`。`npm view` / `npm pack`                            | **想定どおり／won't fix**。問い合わせと取得の値は npm の独立した引数で、POSIX では shell を介しません。Windows の npm shim には共通の escape を適用し、コマンドプロセッサは利用者の信頼済み環境から選びます。                          |
| #19  | E    | `update/system.ts:125`                                                       | lockfile から選ぶ npm / pnpm / yarn、依存宣言・版・tarball パスから組む install 引数、PATH / `ComSpec`    | `platformSpawn` → `spawn`。package manager の実行                                               | **想定どおり／won't fix**。選んだ package manager と install 引数を分けて渡し、tarball パスを shell 文字列へ直接連結しません。Windows shim に必要な共通の escape と、利用者の信頼済み実行環境を使います。                              |

共通の信頼境界は、利用者が選んだローカル repository・導入済み依存・起動環境である。`ComSpec` / `COMSPEC` は実行ファイルの選択に使われ、コマンド行へ連結されない。環境を攻撃者が置き換えた場合にその実行ファイルを起動する性質は残るため、#11〜#19 を「環境に依存しない」として誤検知にはしない。信頼できない環境や repository を安全に実行する隔離機能は本経路の責務外である。

### 実装と検証

| 作業                         | 状態 | 実績                                                                                                                                                                                                                                  |
| ---------------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11 件の入力と実行経路の照合  | done | 上表に記録。Windows shim だけが `cmd.exe` を介し、通常の実行ファイル・POSIX は既に引数配列で起動していることを確認した。                                                                                                              |
| #9 の修正と回帰テスト追加    | done | `cell` が `\` も escape するよう修正。1〜4 個の連続した `\` と複数のパイプを名前・メッセージへ入れ、GFM の構文木で 3 列の維持と元の表示文字列を確かめるテストを追加した。                                                             |
| #20 と共通起動経路の根拠保存 | done | glob 正規化順序の注記と回帰テストを追加。`platformSpawn` に実行環境の信頼境界を注記し、POSIX での特殊文字の argv 保持と Windows の空白を含む `COMSPEC` の分離を確かめるテストを追加した。既存の Windows escape 規則は変更していない。 |

`npm run typecheck`、`npm run lint:ts`、`npm run test:unit`、`npm run lint:md` を含む指定の検査は親 runner がこの executor の終了後に行うため、ここでは合格済みとしない。追加したテストもその単体テストで実行する。executor 側の整形・Markdown 検査・カタログ・履歴リンクの結果は evidence に記録する。

### 再発防止と申し送り

- 同種の警告は、入力・実行ファイル・argv・cwd・Windows shim を分けて確認する。共通処理の注記とテストを根拠とし、規則全体や `src/` 全体の CodeQL 除外は行わない。保護された設定の変更案はない。
- 利用者は main 反映後、CodeQL を再解析して #9 が修正済みとして閉じることを確認し、#20 を `false positive`、#11〜#19 を `won't fix` として各行の文案で dismiss する。最新の検出経路が表と異なる場合は、その経路を再調査してから閉じる。GitHub の操作は未実施である。
- Windows 実機での `cmd.exe` 実行は sandbox 外の確認として引き継ぐ。既存の shim の空白・引用符・パーセント・末尾バックスラッシュ・改行拒否のテストを親検証で維持し、実機で npm shim の起動も確認する。

### CHANGELOG に書く事項

- 区分: Fixed
- 文案: 夜間の統合テスト報告で、失敗メッセージやテスト名にバックスラッシュとパイプが並ぶと表の列が崩れる問題を修正しました。

## 6. 関連ドキュメント

- [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]（セキュリティ検査と項目ごとの CHANGELOG 文案の扱い）
- [[sysd-agent-settings|エージェント実行・共通設計]]（CLI と runner の責務、親検証・保護された設定）
- [[sysd-orchestrator-agent-settings|オーケストレーターエージェント設定]]（参照ディレクトリの起動時権限）
