---
specdojo:
  id: prj-0001:pjr-r2r4-pre-split-audit
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-06T12:51:17Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-S3PZ
---

# PJR-R2R4 3 つのリポジトリへ分ける前に、構造・名前・体裁・入れてはいけないものの見落としを洗い出す

## 1. 概要

specdojo-cli・specdojo-specdojo・specdojo-vscode へきれいに移すため、ファイルの振り分け・構造・名前・リポジトリの名前に結びついたもの・体裁・入れてはいけないもの・分けた後に壊れるものを、ファイルを変えずに洗い出す

## 2. 入力

- specdojo-cli・specdojo-specdojo には極力きれいな形で移したい。別の目で全体を確かめる（2026-12-06、利用者）

## 3. 完了条件

- ファイルを変えない。結果は個票の対応結果にだけ書く。
- 今のリポジトリの git で管理しているすべてのファイルを、`specdojo-cli`（プロダクト）・`specdojo-specdojo`（prj-0001・prj-0002 の文書と記録）・`specdojo-vscode`（VS Code の拡張）のどこへ置くかの振り分けを、ディレクトリ単位の表で書く。振り分けに迷うもの・複数に要るもの・どこにも要らないものを挙げる。前提は PJR-DK3Q と PJR-S3PZ の決定（`repos` の名前は `cli`・`vscode`、`docs/ja/product` は `specdojo-cli`）。
- 構造の大きな変更が要るところ（置き場・依存の向き・リポジトリの境目）を挙げる。
- ディレクトリとファイル名が、ドキュメント構成ガイドと plan-result のガイドの名前の規則（文書は id に合わせる、実行記録は識別子の表記、番号つきのディレクトリなど）と TypeScript・Vitest の実装ルールの置き場の決まりに合わないもの、置き場の誤り（文書のツリーのコードなど）を挙げる。
- リポジトリの名前に結びついたもの（`github.com/specdojo/specdojo` を指す URL、文書サイトの `GITHUB_SOURCE`・README・`package.json` の repository・homepage・bugs、Pages のパス、npm の情報、バッジ）を挙げる。
- 3 つのリポジトリそれぞれの体裁（README・LICENSE・CONTRIBUTING・SECURITY・CODEOWNERS・issue と PR の雛形・`.gitignore`・dependabot・workflow・ブランチの保護）の過不足を挙げる。
- 新しいリポジトリに入れてはいけないもの（秘密の情報の疑い・大きなファイル・生成物・手元だけの設定）を挙げる。認証情報・秘密鍵・`.env`・`secrets/` は開かず、パスと種類だけを書く。
- 分けた後も動くかを確かめる観点（実際の文書に頼るテスト、`tools/` の振り分け、devcontainer、agent の設定、lefthook、npm scripts）で、壊れそうなものを挙げる。
- そのほか気づいたもの（言語 ja/en、ライセンスの表記、版の表記、CHANGELOG、README の内容など）を挙げる。
- 見つけたことごとに、重さ（高・中・低）、移す前に要るか、直し方の案を書く。直し方は既存の項目（PJR-G2CC・PJR-NKM7・PJR-4N8Z・PJR-QY7M・PJR-CVP6・PJR-0E58・PJR-S3PZ）で扱われているかも書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
