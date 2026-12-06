---
specdojo:
  id: prj-0001:xer-pjr-6mvw-20261206t234951z-87ba5ebb
  type: exec-result
  task_id: PJR-6MVW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6MVW/20261206T234951Z-87ba5ebb/plan.md
  started_at: "2026-12-06T23:49:59.506Z"
  completed_at: "2026-12-06T23:59:27.250Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- R2R4 の 46 件を今の develop の実物で判定し（直った 15・手順に入った 8・未対応 23）、記録の置き場と名前、ソース・テスト・文書・設定の置き場、試しの結果から見た残り、新しい指摘 14 件（高 1・中 5・低 8）を個票の対応結果に書いた。監査だけで、個票のほかは変えていない。移す前に止めるべき不具合は見つからなかった。

## 2. 変更ファイル

- なし

## 3. 申し送り

- PJR-S3PZ の作業表に行が無い 16 件（STR-04・STR-06・URL-01・URL-02・URL-04・POL-01・POL-03・POL-04・POL-07・SEC-02・SEC-03・BRK-05・BRK-06・OTH-02・NEW-02・NEW-12）を作業表へ足すかを、利用者とオーケストレーターが決める。本項目は監査だけのため PJR-S3PZ の個票は変えていない。
- 未対応で重さが高いのは 9 件（STR-04 `tools/release/publish.mjs` の統合ブランチ固定、URL-01 `GITHUB_SOURCE`、URL-02 3 つの `package.json` の `repository`、URL-03 文書サイトの URL、POL-01 全件を流す CI、POL-07 ブランチの保護、SEC-03 下書きの取り出し方、BRK-05 Job の定義 4 件、BRK-06 `.devcontainer/` の固定パス）。どれも時期は移すとき。
- NEW-01（高・移すとき）: `specdojo-specdojo` の試しは `docs/ja/projects`・`.specdojo`・`CLAUDE.md`・`AGENTS.md` だけで、`package.json`・`.gitignore`・`lefthook.yml`・workflow・agent の設定・lint の設定を持たない。PJR-S3PZ の作業 3 の下書きにこれらを置き、hook・`lint:md`・`exec run`・`grade run` を 1 回ずつ流してから作業 4 へ進むことを推す。
- NEW-03（中・移すとき）: root に拡張を指す箇所が残る（`tsconfig.json` の references、`package.json` の `vscode:*`、`.github/dependabot.yml`、`.prettierignore`、`.gitignore`、`.devcontainer/`）。`tsconfig.json` を外さないと `specdojo-cli` の `npm run typecheck` が止まる。
- NEW-14・NAM-07（中・移す前）: PJR-S3PZ の作業 1 は `done` だが、`runs/schedule/T-KATA-WAVE-6-PROJECT-pm-change-request-log-sample-060/` の下に項目 ID を繰り返す run が 1 件残る（195 文字）。PJR-S3PZ の入力の「長いパス 230 件」は今は 183 件。
- 利用者の決定が要るもの: URL-03（文書サイトの URL の方式）と NEW-10（個票 1 件にある個人のメールアドレスの形の文字列と、3 ファイル 7 か所の手元のホームのパスを、新しいリポジトリへそのまま持ち込むか）。
- 移した後でよい低の指摘（NAM-08・NAM-10・URL-05・POL-05・OTH-04・NEW-05〜NEW-09・NEW-11）を、まとめて 1 つの項目に起こすかを決める。
- 確かめていないもの: `@specdojo/docs-lint`・`@specdojo/docs-site` の tarball の中身、`dist` を含めた root の tarball、文書サイトの外部リンクの生死、GitHub 側の設定。
- 作業用の `tmp/audit/a1.sh`（worktree の `tmp/`、commit の対象外）と `/tmp/pjr6mvw-runs.txt` は、削除コマンドが承認待ちになり消せていない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
