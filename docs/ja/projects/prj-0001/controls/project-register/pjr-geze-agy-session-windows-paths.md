---
specdojo:
  id: prj-0001:pjr-geze-agy-session-windows-paths
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-04T22:55:14Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T23:35:32Z"
  conclusion: agy に渡す許可・deny の read_file・write_file のパスを、公式の照合の規則（ドライブ文字を除き、区切りを / にそろえる）に合わせ、ドライブ直下の作業の場所の引数を C:/ のまま渡すよう直した。テストは OS によらず通る形に直し、Windows の形を Linux の上でも確かめる回帰テストを足した。push 後の Onboarding（run 47447479299、develop の 2bdd73ae9a）で、windows-git-bash を含む 5 つの job がすべて通った。照合の規則のため、別のドライブの同じパス（C:\work と D:\work）は agy の上で同じ指定になる
---

# PJR-GEZE agy のセッションの設定を Windows のパスで正しく組み立て、テストを Windows で通す

## 1. 概要

Windows の CI で antigravity-session と orchestrator の agy のテスト 9 件が、POSIX のパスを期待して落ちる。実装が Windows で agy に渡す許可・deny の形を確かめて直す

## 2. 入力

- 利用者の判断（2026-12-05）: Windows の CI の失敗を直す todo を起票して流す。担当は DEV、期限は 12/17
- GitHub Actions の Onboarding（run 47440355872、develop の 0b1bc16e81）で、windows-git-bash の npm run test:unit が失敗した。失敗は tests/src/exec/antigravity-session.test.ts の 8 件と tests/src/commands/orchestrator.test.ts の 1 件（launches agy with one session profile and read-only references）で、ほかの 5041 件は通った。macOS と Linux の job は通った
- 失敗の例: 期待値の `write_file(C:\Users\RUNNER~1\AppData\Local\Temp\specdojo-agy-session-xxxx/package.json)` が deny に無い。args に /product が 1 つあることを期待したが 0 だった。テストは /product や ${cwd}/package.json の POSIX のパスで期待値を組み立てている
- 12/4 に Windows の test:unit の continue-on-error を外して必須にした（feature/prj-0001/windows-unit-required）ため、失敗が CI の失敗として出るようになった

## 3. 完了条件

- `src/exec/antigravity-session.ts` などが Windows のパス（ドライブ文字・`\` の区切り）を受けたときに、agy に渡す許可・deny の指定（`write_file(...)`・`read_file(...)` の対象のパス、作業の場所の一覧の引数）の形を確かめ、個票の対応結果に、入力のパスと組み立てた指定の例を表で書く。
- Windows の agy が許可・deny の指定でどの区切りとドライブ文字の書き方を照合するかを、agy の公開の文書などの根拠で確かめて書く。確かめられない場合は `_UNDECIDED_` とし、どの形にそろえたかと理由を書く。同じ場所を指す区切りの違いで deny をすり抜けないようにする。
- 実装が Windows で誤った形を組み立てていれば直す。POSIX での組み立ての結果は変えない（今の Linux・macOS のテストが変えずに通る）。
- 2 つのテストファイルの期待値を、実装と同じ規則（`node:path` などを使い、文字列の `/` の連結にしない）で組み立て、Windows と POSIX のどちらでも通る形にする。Windows でしか起きない形を確かめるテストは、パスの関数を差し替えるなどして Linux の上でも確かめる。テストを Windows で飛ばして済ませない。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。Windows の CI の onboarding が通ることは、統合の後にオーケストレーターが確かめる。
- 保護された設定（`templates/antigravity/` の配る設定を除く `.specdojo/`・`.github/workflows` など）を変える必要があれば、案を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                                                      |
| --- | ------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | Windows の権限仕様と生成結果を確認する           | DEV  | done | 公式 CLI 仕様のパス正規化と生成例を下記に記録した。                       |
| 2   | 権限ルールと作業ディレクトリの引数を修正する     | DEV  | done | 権限対象だけドライブを除き、引数・ファイル探索はドライブを保持する。      |
| 3   | OS 共通の期待値と Windows の回帰テストを整備する | DEV  | done | パス解決の差し替えで Windows の生成結果を全ホストの単体テスト対象にした。 |
| 4   | 対応結果・設計・CHANGELOG 文案を記録する         | DEV  | done | 親 runner の検査と統合後の Windows CI 確認の分担も記録した。              |

## 5. 対応結果

### 実装と根拠

公式 CLI 権限仕様の「CLI cross-platform path normalization」（2026-12-05 確認、<https://antigravity.google/docs/permissions?tab=cli>）は、Windows では照合前にドライブ文字を除き、`\` を `/` に変換すると定める。生成する `read_file`・`write_file` の allow / deny をこの形にそろえた。区切りの異なる同一ルートは正規化して重複を除き、参照対象の write deny も同じ変換を使う。別ドライブでも正規化後の権限対象が一致する場合は deny が優先する。

`--add-dir` と保護設定の探索には、ドライブを含む実体の絶対パスを使い続ける。追加ディレクトリの宣言照合もドライブを区別する。ドライブ直下の末尾 `/` を除くと `C:` という相対指定になるため、`C:/` のまま渡すよう修正した。POSIX の権限と引数の生成結果は維持した。

| 入力（役割・ルート）                        | 作業ディレクトリの引数              | 許可の例                                                  | deny の例                                                                           |
| ------------------------------------------- | ----------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| edit、`C:\work\project`                     | `--add-dir C:/work/project`         | `read_file(/work/project/)`、`write_file(/work/project/)` | `read_file(/work/project/.env)`、`write_file(/work/project/package.json)`           |
| edit、`D:\work\product` / `D:/work/product` | `--add-dir D:/work/product`（1 件） | `write_file(/work/product/)`                              | `read_file(/work/product/secrets/)`、`write_file(/work/product/.github/workflows/)` |
| 参照、`E:\reference\library`                | `--add-dir E:/reference/library`    | `read_file(/reference/library/)`                          | `write_file(/reference/library/)`、`read_file(/reference/library/.env)`             |
| orchestrator、`C:\`                         | `--add-dir C:/`                     | `read_file(/)`、`write_file(/)`                           | `read_file(/.env)`、`write_file(/.git)`                                             |
| edit、`/task/app`（POSIX）                  | `--add-dir /task/app`               | `write_file(/task/app/)`                                  | `read_file(/task/app/.env)`、`write_file(/task/app/package.json)`                   |

### 変更と検証の分担

- `src/exec/antigravity-session.ts` で権限対象の変換とドライブ直下の引数を修正した。
- `tests/src/exec/antigravity-session.test.ts` と `tests/src/commands/orchestrator.test.ts` は、共通の `antigravityPermissionPath` を通じて `node:path` と実体パスから期待値を作る。リンクの試験は junction を指定し、Windows の権限不足を避ける。
- `node:path` の `resolve` と `sep` を差し替える回帰テストを追加した。ドライブ文字の大小・両区切り・重複排除・複数ドライブ・秘密 / 保護設定 / 参照の deny・ドライブ直下・未宣言ドライブの拒否・権限対象が一致した参照の deny を全ホストで検証する。
- 再開時に、親の TS lint が指摘したテストの `import()` 型注釈を、ファイル先頭の `import type` に置き換えた。
- 設計は [[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]] に反映した。保護された設定の変更は不要である。
- 単体テスト・型・TS / Markdown lint など指定済みの検査は親 runner が実行し、結果を evidence へ追記する。executor の Prettier 整形、`node --import tsx tools/catalog-validate-if-configured.mjs`、`npm run validate:history-links`、`git diff --check` は成功した。catalog は参照先の未検出・re-export の警告を出したが終了コードは 0 だった。
- 統合後の Windows Onboarding CI の成功はオーケストレーターが確認する。実 agy の起動は認証・使用枠を伴うため executor では行わず、Windows のパス照合は公開仕様を根拠とする。

### CHANGELOG に書く事項

- 区分: Fixed
- 文案: agy セッションの Windows 権限パスを公式の照合規則にそろえ、ドライブ直下の作業ディレクトリ指定と Windows / POSIX 共通のパステストを修正した。

## 6. 関連ドキュメント

- [[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]]
- [[sysd-orchestrator-agent-settings|オーケストレーター エージェント設定]]
