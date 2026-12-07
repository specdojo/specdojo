---
specdojo:
  id: prj-0001:xer-pjr-h6qk-20261207t224935z-cd8e4f58
  type: exec-result
  task_id: PJR-H6QK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H6QK/20261207T224935Z-cd8e4f58/plan.md
  started_at: "2026-12-07T22:49:49.146Z"
  completed_at: "2026-12-07T22:53:54.201Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 拡張 README と docs-editing-guide を拡張のディレクトリで完結する手順にし、個票を更新した。拡張の format:check は通過。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-editing-guide.md`: 変更、+3 / -2 行
- `packages/vscode-specdojo/README.md`: 変更、+12 / -8 行

## 3. 申し送り

- packages/vscode-specdojo/package.json の reinstall・rebuild は VSIX 名が 0.1.0 決め打ち。`code --install-extension "vscode-specdojo-$npm_package_version.vsix"` のように `$npm_package_version` を使う形にする案。Windows の cmd では使えないため、そこが要るなら小さな Node スクリプトで版を読む。`packages/*/package.json` は executor が編集できないため、反映はオーケストレーターが行う。
- 拡張の package.json に engines.node は無いため、README の Node 22.17 以上は本体の engines.node に合わせた。拡張側に engines.node を足すかはオーケストレーターが判断する。
- 適用外の検証: `npm run lint:md`（親 runner の検証（`pipeline.parent_validations` 相当の allowlist）で実行されるため、executor では流さない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
