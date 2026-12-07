# SpecDojo for VS Code

SpecDojo 文書の ID による移動、Markdown 表の整形、対話のプレビューを提供します。

## 1. 導入

必要な版は Node 22.17 以上、VS Code 1.85 以上です（`package.json` の `engines.vscode` に合わせています。Node は SpecDojo 本体の `engines.node` に合わせています）。

拡張のディレクトリ（SpecDojo 本体のリポジトリの中では `packages/vscode-specdojo` に移ってから）で次を実行します。

```sh
npm ci
npm run compile
npm test
npm run package
code --install-extension vscode-specdojo-0.1.0.vsix
```

更新時も `npm run package` で VSIX を作り直してインストールし、VS Code のウィンドウを再読み込みしてください。版が変わったときは、`npm run package` が出力した VSIX のファイル名を指定します。

## 2. 依存する CLI と schema

拡張はワークスペースの `.specdojo/doc-index.json` を読みます。形は SpecDojo の `docs/specdojo/schemas/v1/doc-index.schema.yaml` が正本で、拡張が読むのは `version`（`1`）と `entries` だけです。場所は `<path>`、`<path>:<line>`、`<repo>:<path>[:<line>]` を解釈します。

`<repo>:<path>` は、`.specdojo/specdojo.config.json` と `.specdojo/specdojo.local.config.json`（後者が優先）の `projects.<project-id>.repos[]` で `name` が一致する項目の `path` から開きます。`path` はメインの作業ツリーのルートから解決し、複数リポジトリの exec タスクの `project/` worktree では隣の `<repo>/` worktree を使います。宣言の無い repo、`path` の無い repo、手元に無い repo は、開かずに repo 名と設定ファイルを示すメッセージを出します。

- 対応する schema: `doc-index.schema.yaml`（`version` が `1`）。
- 対応する CLI: `specdojo` 0.14.0 以降。`specdojo build --only index` で `doc-index.json` を作ります。
- schema の必須キーの追加や意味の変更は `version` を上げて行い、そのときは拡張も合わせて更新します。

## 3. 文書の編集

- `[[id]]` / `[[id|表示名]]` のリンクを編集画面やプレビューから開けます。文書 ID の解決にはワークスペースの `.specdojo/doc-index.json` を使います。
- `SpecDojo: Open Document by ID` で文書を開きます。
- 表内で `SpecDojo: Format Markdown Table` を実行すると、その表を整形します。

## 4. 対話のプレビュー

Markdown のプレビュー（Windows / Linux: `Ctrl + Shift + V`、macOS: `Cmd + Shift + V`）で `chat` を吹き出しとして表示します。利用者は右、相手側は左です。

```chat
あなた: 設定を確認してください。

オーケストレーター: `specdojo.config.json` を確認しました。
  続き行は字下げします。
```

`chat tui` は暗い背景と等幅文字を使い、利用者に `>`、相手側に `●` を付けます。

```chat tui
USER: 実行してください。

AI: 完了しました。
```

話者は行頭の `名前:` または `名前：` で始めます。`あなた`・`利用者`・`ユーザー`・`ユーザ`・`user`・`you`・`me`・`human`・`client` は利用者側（英字は大文字小文字を区別しません）、その他は相手側です。話者名のない冒頭はオーケストレーターの発言になります。

発言の間には 1 行空けます。空行なしでも描画できます。空白・タブだけの行を含む空行は、続き行の間でも読み飛ばし、空行の後の続き行は直前の発言に含めます。それ以外の改行・字下げは維持し、バッククォートで囲んだ箇所はインラインコードとして表示します。HTML は文字列として表示します。

文書サイトと同じ対話記法を使えます。GitHub や拡張を導入していない環境では、元のコードブロックとして読めます。詳しくは文書サイト（<https://docs.specdojo.org/>）のドキュメント編集ガイドを参照してください。

## 5. 開発

拡張のディレクトリで、導入の手順に続けて次を実行します。

```sh
npm ci
npm run compile
npm test
npm run lint
npm run format:check
npm run package
```

`npm test` は `test/` の単体テストを `tsconfig.test.json` で `out-test/` へコンパイルし、Node の test runner で流します。変更は `CHANGELOG.md` に記録します。
