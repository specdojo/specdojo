---
specdojo:
  id: prj-0002:pjr-7se0-lp-docs-lint
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-10-29T14:22:37Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-HDTZ
---

# PJR-7SE0 specdojo-lp に docs-lint を入れて Markdown を検査できるようにする

## 1. 概要

@specdojo/docs-lint を devDependencies に加え、LP の Markdown の書式（lint:md）と設計文書の frontmatter（lint:fm）を検査する script と設定を置く

## 2. 完了条件

- 2026-10-29 の 1 回目の対応（LP の `1e7f1d6`）で、`@specdojo/docs-lint` と `lint:md`・`.markdownlint.yaml` を入れ、`lint:fm` の schema の読み込み先として specdojo 本体（`specdojo` `^0.5.0`）も devDependencies に入れた。
- 2 回目（2026-11-29）: indie の決定（案 A）により、specdojo 本体を LP に入れない。
  - `specdojo-lp` の devDependencies から `specdojo` を外し、`package-lock.json` を更新する。
  - 本体を schema の読み込み先としてだけ使う `lint:fm` の script と `.remarkrc.yaml` をやめる。`lint:md` と `@specdojo/docs-lint` は残す。
  - `specdojo-lp` で `npm run lint:md`・`npm run format:check`・ESLint・`npm run typecheck`・`npm run build` が通る。
  - `package.json` は executor が編集できないため、indie の承認のもと specdojo-orchestrator が `feature/prj-0002/lp-drop-specdojo-package` で直し、`develop` へ `--no-ff` で取り込む。`git push` は行わない。

## 3. 作業内容

| No  | 作業                                                        | 担当                  | 状態 | メモ                                                                         |
| --- | ----------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------------------- |
| 1   | docs-lint を入れ、script と設定を置く                       | specdojo-orchestrator | done | 2026-10-29、LP の `1e7f1d6`                                                  |
| 2   | specdojo 本体を外し、`lint:fm` と `.remarkrc.yaml` をやめる | specdojo-orchestrator | done | 2026-11-29、LP の `4f61691`、merge `244fddd`                                 |
| 3   | 検査とビルドを通し、develop へ取り込む                      | specdojo-orchestrator | done | `lint:md`・`format:check`・ESLint・`typecheck`（0 errors）・`build` が通った |

## 4. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 5. 関連ドキュメント

- [[prj-0002:pjr-hdtz-lp-v0-5-0-update]]
