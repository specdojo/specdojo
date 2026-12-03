---
specdojo:
  id: prj-0001:xer-pjr-268c-20261201t114536z-b419d4e9
  type: exec-result
  task_id: PJR-268C
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-268C/20261201T114536Z-b419d4e9/plan.md
  started_at: "2026-12-01T11:45:43.105Z"
  completed_at: "2026-12-01T11:55:15.947Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- specdojo update が lefthook.yml・GitHub workflow・.devcontainer 配下も新旧の版で生成して比べ、手で直していないものと直したものを分けて示すようにした。単体テスト・ガイド・コマンドリファレンス・個票を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/quick-start-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+9 / -6 行
- `src/devcontainer/scaffold.ts`: 変更、+51 / -13 行
- `src/update/run.ts`: 変更、+42 / -6 行
- `src/update/scaffold-drift.ts`: 変更、+6 / -1 行
- `tests/src/update/run.test.ts`: 変更、+18 / -0 行
- `src/update/generated-drift.ts`: 追加、+272 / -0 行
- `tests/src/update/generated-drift.test.ts`: 追加、+129 / -0 行

## 3. 申し送り

- 決めたこと: lefthook.yml・workflow・.devcontainer は設定と既存ファイルから生成条件（--protect-main、preset、provider、editor、tmux、cron、ollama、workspace 名）を読み取り、前の版（更新前に生成）と新しい版の両方で描画して比べる。条件が分からないものは理由付きで『比べなかった配布物』に示す。
- .vscode/extensions.json は利用者の内容と混ぜて書くため比べない。目印のファイル（lefthook.yml・workflow・devcontainer.json）が無いリポジトリはその配布物を使っていないとみなし、提案しない。
- 新しい版の描画は取り出したパッケージの dist の関数を使い、依存解決のため一時の置き場へ利用リポジトリの `node_modules` を symlink する。dist や関数が無い版は動いている版の関数で描画する。
- CHANGELOG に書く事項（個票 5.1 にも記載）: 区分 Changed。行の文案: specdojo update が、init と config scaffold で配った lefthook.yml・.github/workflows/specdojo-checks.yml・.devcontainer/ 配下のファイルも新しい版と比べ、手で直していないものと手で直したものを分けて示し、書き換えを尋ねるようにしました。
- 保護された設定と CHANGELOG.md は変更していない。実際の 0.11 から 0.12 への更新での実機確認は未実施。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
