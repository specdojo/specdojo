# Changelog

この拡張の変更を記録します。形式は [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に倣います。

## 1. Unreleased

### 1.1. Added

- `.specdojo/doc-index.json` の `<repo>:<path>[:<line>]` を、`.specdojo/specdojo.config.json` と `.specdojo/specdojo.local.config.json` の `repos[].path` から解決して開く。解決できない repo は、repo 名と設定ファイルを示すメッセージを出す。
- 単独のリポジトリとして置くための `.gitignore`・`.editorconfig`・`LICENSE`・整形と lint の設定、単体テスト（`npm test`）。

### 1.2. Changed

- `typescript` と `@types/node` の版を SpecDojo のリポジトリにそろえた。

## 2. 0.1.0

- 文書 ID による移動、Markdown 表の整形、対話のプレビューを提供する最初の版。
