---
specdojo:
  id: prj-0001:pjr-6mvw-pre-split-reaudit-fable
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T22:26:56Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-07T00:22:53Z"
  conclusion: Fable による移す前の再監査。R2R4 の 46 件は 直った 15・手順に入った 8・未対応 23、新しい指摘 14 件（高 1・中 5・低 8）。移す前に止める不具合は無く、残りは PJR-S3PZ の手順に行を足せば扱える
  derived_from:
    - PJR-R2R4
  depends_on:
    - PJR-AV74
    - PJR-8FC9
    - PJR-AR0N
    - PJR-GYVS
---

# PJR-6MVW 移す前に Fable でもう一度監査する

## 1. 概要

specdojo-cli・specdojo-specdojo・specdojo-vscode へ移す直前に、PJR-R2R4 とは別のモデル（Fable）でもう一度監査する。R2R4 の後に入った記録の移行・`lib/` への移動・`src/commands` の整理・archive から trash への移動と、B1〜B4（PJR-AV74・PJR-8FC9・PJR-AR0N・PJR-GYVS）の後の最終の形を対象にする。

## 2. 入力

- 利用者が 2026-12-07 に、移す前に Fable でもう一度監査することを承認した（案 A: B1〜B4 の統合の後、担当 DEV・期限 12/8、実行は fable-executor）

## 3. 完了条件

1. PJR-R2R4 の対応結果にある 46 件の指摘それぞれについて、今の develop の実物（ファイル・コード・設定）で、直った・移すときの手順に入った・未対応のどれかを判定し、根拠のパスを添えて表にする。
2. 記録の置き場と名前（`execution/runs/`・`exec/events/`・`exec/stops/`・`exec/trials/`・`reports/`・`watch/events/`・`trash/`）が、関係するガイド（実行記録・event の版・文書の構成）の規則に合っているかを、各置き場から抜き出した実物で確かめる。合わないものは件数と例を書く。
3. ソースコード・テスト・文書・設定が、規則にない置き場や名前になっていないかを、ディレクトリの一覧から確かめる（R2R4 の観点に加え、`lib/`・`src/<機能>/`・`tests/repo/` など今回変わった置き場を含める）。
4. 3 つのリポジトリの試し（2026-12-07、オーケストレーターが B1〜B4・PJR-T9ZS の統合の後の develop で手元だけで流したもの）の結果を材料に、分けた後に壊れる箇所が残っていないかを確かめる。結果は次のとおりで、試しを自分で流す必要はない。振り分けは `specdojo-cli` = `docs/ja/projects`・`packages/vscode-specdojo`・`tests/packages/vscode-specdojo` 以外、`specdojo-specdojo` = `docs/ja/projects`・`.specdojo`・`CLAUDE.md`・`AGENTS.md`、`specdojo-vscode` = `packages/vscode-specdojo`。`specdojo-cli` には `tests/fixtures/project-docs/specdojo-cli.config.json`（`projects: {}`）と `locales` だけの `index-config.yaml` を当て、root の `tsconfig.json` から拡張の参照を外した。`specdojo-cli` は npm ci・build・typecheck・lint:ts・test:unit・test:integration・test:docs・validate:schema・npm pack・docs:build がすべて通り、テストの後に残るファイルは 0 件。`specdojo-specdojo` は `exec validate --records-only`・`register build`・`index build` が通り、`exec status` は試しに remote が無いため止まった。`specdojo-vscode` は npm ci・compile・vsce package が通った。照合は元の追跡ファイル 28,974 件に対し 3 つの合計 28,980 件（`.specdojo`・`CLAUDE.md`・`AGENTS.md` の重なり）。
5. R2R4 に無かった新しい観点（例: 公開する package の中身、秘密や個人の情報の混入、リンクの切れ、英語版の構造、CI の前提）で漏れを探す。
6. 指摘ごとに、重さ（高・中・低）と時期（移す前・移すとき・移した後）と対応案を書き、既存の項目（PJR-S3PZ など）で扱われるものはその ID を書く。
7. 結果は個票の対応結果に書く。成果物・コード・設定は変えない（監査だけ）。`npm run lint:md` が通る。

## 4. 作業内容

| No  | 作業                                                             | 担当 | 状態 | メモ                                                                 |
| --- | ---------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | R2R4 の 46 件を今の実物で判定する                                | DEV  | done | 「R2R4 の 46 件の判定」。直った 15・手順に入った 8・未対応 23        |
| 2   | 記録の置き場と名前を実物で確かめる                               | DEV  | done | 「記録の置き場と名前」。合わないのは NAM-07 の 1 件と項目 ID の 3 件 |
| 3   | ソース・テスト・文書・設定の置き場と名前を一覧から確かめる       | DEV  | done | 「ソース・テスト・文書・設定の置き場」                               |
| 4   | 試しの結果から、分けた後に壊れる箇所を確かめる                   | DEV  | done | 「試しの結果から見た残り」。試しは流していない（完了条件のとおり）   |
| 5   | 新しい観点で漏れを探し、重さ・時期・対応案を付ける               | DEV  | done | 「新しい指摘」NEW-01〜NEW-14                                         |
| 6   | 整形と履歴ファイルのリンクの検査（`npm run lint:md` は親の検証） | DEV  | done | prettier・markdownlint・`validate:history-links`。ほかは変えていない |

## 5. 対応結果

### 5.1. 結論

- 対象は `project/prj-0001/develop`（a3df04336a）の追跡ファイル 28,977 件。監査だけで、個票のほかは何も変えていない。秘密の情報のファイルは開かず、名前と文字列の形の件数だけを数えた。
- R2R4 の 46 件は、直った 15 件・移すときの手順に入った 8 件・未対応 23 件。未対応のうち重さが高いのは 9 件（STR-04・URL-01・URL-02・URL-03・POL-01・POL-07・SEC-03・BRK-05・BRK-06）で、どれも時期は「移すとき」。PJR-S3PZ の作業表にはまだ行が無い。
- 記録の置き場と名前は、ガイドの規則と昔の形の読み続けの範囲に収まる。合わないのは NAM-07 の 1 run（195 文字）と、項目 ID がタスク ID の形でない 3 run。
- 新しい指摘は 14 件（高 1・中 5・低 8）。高は NEW-01（`specdojo-specdojo` の試しが 3 コマンドだけで、`package.json`・`.gitignore`・hook・workflow・agent の設定を持たない形のままであること）。
- 移す前に止めるべき不具合は見つからなかった。`specdojo-cli` と `specdojo-vscode` は試しで通っており、残りは PJR-S3PZ の手順に行を足せば扱える。

### 5.2. R2R4 の 46 件の判定

判定は、直った（今の実物で解消）・手順（道具か設定の案があり、移すときに当てる）・未対応（実物に残り、PJR-S3PZ の作業表にも行が無い）。重さと時期は R2R4 の値で、変えたものは根拠に書く。

| ID     | 判定   | 重さ | 時期     | 根拠（パス）と残り                                                                                                                                                                                      | 扱う項目                  |
| ------ | ------ | ---- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| STR-01 | 手順   | 高   | 移すとき | `src/catalog/rewrite-repo-paths.ts` と plan・result ライフサイクルガイドの「リポジトリを分けるときのカタログと grade の結果」。カタログ 21 件はまだ `/docs/ja/product/...`。作業表に当てる行が無い      | PJR-8FC9・PJR-S3PZ        |
| STR-02 | 直った | 高   | -        | `packages/vscode-specdojo/src/repo-path.ts`・`src/repo-config.ts`・`test/repo-path.test.ts`                                                                                                             | PJR-AR0N                  |
| STR-03 | 手順   | 高   | 移すとき | 拡張のテスト 3 件は `tests/packages/vscode-specdojo/`。root の `tsconfig.json` の references に拡張が残る（NEW-03）                                                                                     | PJR-S3PZ（作業 14）       |
| STR-04 | 未対応 | 高   | 移すとき | `tools/release/publish.mjs:9` が `project/prj-0001/develop` 固定。`.agents/skills/prj-0001-release/`・`.claude/skills/prj-0001-release/` の置き場も未整理                                               | PJR-S3PZ に行を足す       |
| STR-05 | 直った | 中   | -        | `src/commands/` は 15 件・計 509 行で `node:` の import が無い。`eslint.config.js` の `srcFeatureDirectories` の残りは NEW-06                                                                           | PJR-CVP6                  |
| STR-06 | 未対応 | 中   | 移すとき | `.agents/specdojo-orchestrator.agent.md` と配布 skill 5 件・`prj-0001-release` が同じ置き場のまま。振り分けが決まっていない（NEW-02）                                                                   | PJR-S3PZ に行を足す       |
| NAM-01 | 直った | 中   | -        | `lib/yaml-metadata.cjs`。`docs/specdojo/` は `schemas/v1/` の 48 件だけ                                                                                                                                 | PJR-QY7M                  |
| NAM-02 | 直った | 低   | -        | `docs/en/specdojo/.gitkeep` と `execution/README.md` は無い                                                                                                                                             | PJR-GYVS                  |
| NAM-03 | 直った | 中   | -        | `archive/` は無い。`docs/ja/product/trash/` 21 件・`docs/ja/specdojo/trash/` 1 件                                                                                                                       | PJR-4N8Z                  |
| NAM-04 | 直った | 中   | -        | `execution/exec/events/` の 4,001 件はすべてタスクのディレクトリの下（直下 0 件）                                                                                                                       | PJR-G2CC                  |
| NAM-05 | 直った | 中   | -        | `jobs/runs/` は無い。`reports/` 20 件・`routines/failures/` 1 件・`exec/stops/` 2 件・`watch/events/` 319 件が規則の名前                                                                                | PJR-NKM7                  |
| NAM-06 | 直った | 中   | -        | `exec/trials/<項目 ID>/<UTC>-<乱数>/` が 7 件（40 ファイル）                                                                                                                                            | PJR-4N8Z                  |
| NAM-07 | 未対応 | 中   | 移す前   | `runs/schedule/T-KATA-WAVE-6-PROJECT-pm-change-request-log-sample-060/` の下に項目 ID を繰り返す run が 1 件残る（plan・result、195 文字）                                                              | PJR-S3PZ（作業 1 の残り） |
| NAM-08 | 未対応 | 低   | 移した後 | `watch/diagnoses/` 15 件・`grade/criteria/` 139 件・`grade/pipeline/` 4 件が「記録の置き場と名前の一覧」に無い                                                                                          | 項目なし                  |
| NAM-09 | 直った | 中   | -        | `tests/` の直下は 0 件。`tests/repo/` に 4 件、置き場は `.github/instructions/vitest.instructions.md`                                                                                                   | PJR-AV74                  |
| NAM-10 | 未対応 | 低   | 移した後 | 1,000 行を超える `src/` のファイルは 8 件から 10 件に増えた（最大 `src/shared/specdojo-config.ts` 1,388 行、`parent-validation.ts`・`job/job.ts` が加わった）                                           | 項目なし                  |
| URL-01 | 未対応 | 高   | 移すとき | `packages/docs-site/.vitepress/config.mts:60` が `specdojo/specdojo`・`main`。テストの期待値は `tests/packages/docs-site/trash-paths.test.ts`・`exec-record-links.test.ts`                              | PJR-S3PZ に行を足す       |
| URL-02 | 未対応 | 高   | 移すとき | `package.json:31,35`・`packages/docs-lint/package.json:25-30`・`packages/docs-site/package.json:26-31`。拡張は `repository` が無く `--allow-missing-repository` のまま（案は PJR-AR0N）                 | PJR-S3PZ に行を足す       |
| URL-03 | 未対応 | 高   | 移すとき | `site-channel.ts:18`・`NextChannelBanner.vue:15`・`deploy.yml:105`・`src/shared/specdojo-config.ts:71`・README の 20 か所超が `specdojo.github.io/specdojo/`。作業 11 は独自ドメインの付け替えだけ      | PJR-S3PZ（方式の決定）    |
| URL-04 | 未対応 | 中   | 移すとき | `README.md:3`・`README.ja.md:3`                                                                                                                                                                         | PJR-S3PZ に行を足す       |
| URL-05 | 未対応 | 低   | 移した後 | `docs/ja/specdojo/guides/project-move-guide.md:347`・`CHANGELOG.md:1257`                                                                                                                                | 項目なし                  |
| URL-06 | 手順   | 高   | 移すとき | 作業 11（trusted publishing の付け替え）。拡張の Marketplace は作業表に無い                                                                                                                             | PJR-S3PZ                  |
| POL-01 | 未対応 | 高   | 移すとき | PR で全件を流す workflow が無い。`onboarding.yml` は `develop` への push で動く                                                                                                                         | PJR-S3PZ に行を足す       |
| POL-02 | 直った | 中   | -        | 拡張に `.gitignore`・`.gitattributes`・`.editorconfig`・`CHANGELOG.md`・`LICENSE`・`eslint.config.mjs`・`.prettierrc.yaml`。`.github/` は PJR-AR0N の案のまま（移すときに置く）                         | PJR-AR0N・PJR-S3PZ        |
| POL-03 | 未対応 | 中   | 移すとき | `specdojo-specdojo` の README・LICENSE が無い。`CONTRIBUTING.md:149-156` は `project/prj-0001/develop` 前提。作業 12 は Windows の注意だけ                                                              | PJR-S3PZ に行を足す       |
| POL-04 | 未対応 | 中   | 移すとき | `.github/dependabot.yml:10-14` が 4 ディレクトリのまま                                                                                                                                                  | PJR-S3PZ に行を足す       |
| POL-05 | 未対応 | 中   | 移した後 | `SECURITY.md`・`.github/ISSUE_TEMPLATE/`・PR の雛形が無い                                                                                                                                               | 項目なし                  |
| POL-06 | 直った | 低   | -        | `.gitignore`・`.prettierignore:25-27`                                                                                                                                                                   | PJR-GYVS                  |
| POL-07 | 未対応 | 高   | 移すとき | 作業表にブランチの保護の行が無い                                                                                                                                                                        | PJR-S3PZ に行を足す       |
| SEC-01 | 直った | 高   | -        | `.vscode/settings.json` に `autoApprove` が無く、exclude は `**/execution/runs/**`                                                                                                                      | PJR-GYVS                  |
| SEC-02 | 未対応 | 中   | 移すとき | `ops/local/launchd/`（1 件）・`vscode-workspaces/`（4 件）・`tools/vscode/open-worktree-workspace.sh`・`package.json` の `code:*` が残る。試しの振り分けでは `specdojo-cli` に入る                      | PJR-S3PZ に行を足す       |
| SEC-03 | 未対応 | 高   | 移すとき | 作業 3・5 に取り出し方（`git archive` か追跡ファイルだけ）が書かれていない。試しは追跡ファイルの件数で照合できている                                                                                    | PJR-S3PZ に行を足す       |
| SEC-04 | 直った | 低   | -        | `package.json` の `files` に `!docs/ja/specdojo/trash/**`。`npm pack --dry-run` の一覧に trash・generated・テストは無い                                                                                 | PJR-GYVS・PJR-4N8Z        |
| SEC-05 | 未対応 | 低   | 移した後 | 置き場は `specdojo-specdojo` だけになるため、対応は不要のまま                                                                                                                                           | 項目なし                  |
| BRK-01 | 直った | 高   | -        | `tests/fixtures/project-docs/prj-0001/schedule/`・`tests/repo/project-docs-boundary.test.ts`。試しの `test:unit`・`test:docs` が通った                                                                  | PJR-AV74                  |
| BRK-02 | 手順   | 高   | 移すとき | `tests/fixtures/project-docs/specdojo-cli.config.json` と PJR-AV74 の設定の案（`index-config.yaml`・`.remarkrc.yaml`）                                                                                  | PJR-AV74・PJR-S3PZ        |
| BRK-03 | 手順   | 高   | 移すとき | `packages/docs-lint/src/lint-changed.mjs`・`lint-mermaid.mjs`・`lint-d2.mjs` が入り、`tools/lint-*.mjs` は薄い入口。`parent_validations` の割り当ては案のまま                                           | PJR-T9ZS・PJR-S3PZ        |
| BRK-04 | 手順   | 中   | 移すとき | `.specdojo/exec-defaults.yaml:97` に `post_integration` が残る。外す案は PJR-AV74                                                                                                                       | PJR-AV74・PJR-S3PZ        |
| BRK-05 | 未対応 | 高   | 移すとき | `jobs/job-grade-deliverable.yaml:91`・`job-grade-kata.yaml:99` の `npm run build`、`job-grade-kata.yaml:202-206` の `paths`、`job-nightly-integration-tests.yaml`、`job-translate-updated-docs.yaml:26` | PJR-S3PZ に行を足す       |
| BRK-06 | 未対応 | 高   | 移すとき | `.devcontainer/devcontainer.json:9,70-81`・`prepare-workspace-volumes.sh:14-24`・`post-start.sh:44`・`specdojo-routine.cron:14`。作業 10 は cron だけ                                                   | PJR-S3PZ に行を足す       |
| BRK-07 | 手順   | 中   | 移すとき | PJR-AV74 の切り替え表。表に無い workflow 3 件は NEW-12                                                                                                                                                  | PJR-AV74・PJR-S3PZ        |
| OTH-01 | 未対応 | 中   | 移した後 | `docs/en/specdojo/` の 34 件のうち `source_hash` があるのは 1 件                                                                                                                                        | PJR-XFVY                  |
| OTH-02 | 未対応 | 中   | 移すとき | `README.md:45,57,262`・`README.ja.md:43,56,263`                                                                                                                                                         | PJR-S3PZ に行を足す       |
| OTH-03 | 直った | 低   | -        | `LICENSE` 3 件が `2025-2026`、`packages/docs-site/package.json` の `engines`・`files`、拡張の `license`・`typescript`。拡張の `LICENSE` の年は NEW-04                                                   | PJR-GYVS・PJR-AR0N        |
| OTH-04 | 未対応 | 低   | 移した後 | `docs/ja/product/030-architecture/020-infrastructure/tsd-index.md:17-27`（TypeScript 5.x など）と `package.json:140-167`                                                                                | 項目なし                  |
| OTH-05 | 手順   | 中   | 移すとき | `CHANGELOG.md:5` の `[Unreleased]` は空。v0.15.0 のリリースで個票から集める                                                                                                                             | PJR-S3PZ                  |

### 5.3. 記録の置き場と名前

規則は [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]] の「配置」「記録の置き場と名前の一覧」「run ID」、[[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]]、[[specdojo:docs-structure-guide|ドキュメント構成ガイド]] の trash の節。`git ls-files` の全件を名前の形で数えた。

| 置き場               | 件数                   | 規則どおり                                                                                     | 昔の形（ガイドが読み続けると書くもの）                                                                | 合わないもの                                                                                                |
| -------------------- | ---------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `execution/runs/`    | 18,707 件・3,442 run   | 2,419 run（`<UTC>-<乱数 8 桁>` 2,280・Job の 12 桁 124・`-review` 15）                         | 1,022 run（ミリ秒の時刻 871、乱数 4 桁 145、小文字の `pjr-...-post-review` 5、Job の `-attempt-1` 1） | 項目 ID を繰り返す 1 run（NAM-07）。項目 ID が `T-...` でない `runs/schedule/stsd-register-entry/` の 3 run |
| `exec/events/`       | 4,001 件・1,637 タスク | 3,301 件（乱数 8 桁）                                                                          | 700 件（乱数 4 桁、2026-06〜09。ガイドの数と同じ）                                                    | 0 件                                                                                                        |
| `exec/stops/`        | 2 件                   | 2 件（`queue-<ID>/<UTC>-<乱数>.json`）                                                         | -                                                                                                     | 0 件                                                                                                        |
| `exec/trials/`       | 40 件・7 比較          | 7 比較（`<項目 ID>/<UTC>-<乱数>/`）                                                            | -                                                                                                     | 0 件                                                                                                        |
| `reports/`           | 20 件・4 種類          | 20 件（`<種類>/<種類>-<UTC>.md`、秒まで）                                                      | -                                                                                                     | 0 件                                                                                                        |
| `watch/events/`      | 319 件                 | 319 件                                                                                         | -（`watch-events.jsonl` は無い）                                                                      | 0 件                                                                                                        |
| `routines/failures/` | 1 件                   | 1 件                                                                                           | -                                                                                                     | 0 件                                                                                                        |
| `queues/`            | 194 件                 | 0 件（`<YYYYMMDD>-<topic>` の新しい形はまだ無い）                                              | 194 件（既存の ID は変えない決まり）                                                                  | 0 件                                                                                                        |
| `trash/`             | 28 件                  | `docs/ja/product/trash/` 21・`docs/ja/specdojo/trash/` 1・`docs/ja/projects/prj-0001/trash/` 6 | -                                                                                                     | 0 件。リポジトリ直下の `archive/` は無い                                                                    |

- 160 文字を超えるパスは 183 件で、すべて 2026-12-01 より前の記録（検査の例外の範囲）。最長は NAM-07 の 195 文字。PJR-S3PZ の入力にある「230 件」は今は 183 件。
- 一覧に載っていない置き場は `watch/diagnoses/`・`grade/criteria/`・`grade/pipeline/`（NAM-08）と `conventions/`（19 件、「配置」の本文にだけある）。
- 昔の置き場（`jobs/runs/`・`exec/plans/`・`exec/results/`・`exec/evidence/`・`watch/watch-events.jsonl`）は残っていない。

### 5.4. ソース・テスト・文書・設定の置き場

- `src/`: 機能のディレクトリ 27 個と `specdojo.ts`。`src/commands/` は登録だけ（15 件・509 行）。`lib/` は `yaml-metadata.cjs` の 1 件。
- `tests/`: 直下 0 件、`*.spec.ts` 0 件。`tests/src/` は `src/` の機能と対応し、`tests/repo/` に横断テスト 4 件、`tests/packages/` に `docs-lint` 15・`docs-site` 17・`vscode-specdojo` 3。対応する本番コードの無い `tests/src/cli-verb-taxonomy.test.ts` が残る（NEW-08）。
- 文書: `docs/specdojo/` は言語中立の schema だけ、`docs/ja/specdojo/schemas/v1/` は言語ごとの内容の schema 3 件。ID を持つ文書のファイル名の不一致は、試しの `index build`・`test:docs` が通っていることで確かめた。
- 設定と root: 使い捨てのファイルは無い。置き場が規則から外れる・どこにも要らないものは `ops/local/`・`vscode-workspaces/`・`tools/vscode/`（SEC-02）、一度きりの `tools/src-move-codemod.mjs` とそのテスト、使われなくなった `packages/docs-site/.vitepress/archive-links.ts`（NEW-05）。

### 5.5. 試しの結果から見た残り

- `specdojo-cli`: 全部の検査が通り、テストの後に残るファイルも 0 件のため、分けた後にコードとテストが壊れる箇所は見つからない。ただし試しは root の `tsconfig.json` から拡張の参照を手で外しており、root にはほかにも拡張を指す箇所が残る（NEW-03）。振り分けが「3 つ以外すべて」のため、要らないものも入っている（NEW-02）。
- `specdojo-specdojo`: 通ったのは `exec validate --records-only`・`register build`・`index build` の 3 つ。`exec status` は remote が無いための停止で、移した後は起きない。`exec run`・`grade run`・hook・lint・workflow・agent の起動は、試しの形では確かめられていない（NEW-01）。
- `specdojo-vscode`: npm ci・compile・vsce package が通った。拡張のテスト（`npm test`）と lint は試しに入っていない。root の `tests/packages/vscode-specdojo/` の 3 件を移す作業 14 が残る。
- 照合: 3 つの合計が元より 6 件多いのは `.specdojo/`・`CLAUDE.md`・`AGENTS.md` の重なりで、漏れは無い。

### 5.6. 新しい指摘

| ID     | 観点           | 見つけたこと                                                                                                                                                                                                                                                                                                         | 重さ | 時期     | 対応案                                                                                                                                         | 扱う項目                   |
| ------ | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| NEW-01 | 分けた後の動作 | `specdojo-specdojo` の試しは `docs/ja/projects`・`.specdojo`・`CLAUDE.md`・`AGENTS.md` だけで、`package.json`・`.gitignore`・`lefthook.yml`・workflow・`.claude/`・`.codex/`・`.opencode/`・`.agents/`・lint の設定を持たない。`.gitignore` が無いと `.specdojo/doc-index.json`・`generated/`・lock が未追跡で現れる | 高   | 移すとき | 作業 3 の下書きにこれらを置き、hook・`lint:md`・`exec run`・`grade run` を下書きの中で 1 回ずつ流してから作業 4 へ進む                         | PJR-S3PZ（作業 3・9）      |
| NEW-02 | 振り分け       | 試しの `specdojo-cli` には、project 用の workflow 4 件（`check-evidence-secrets`・`check-register-push`・`check-run-record-layout`・`trace-touched`）、`.specdojo/` の名簿と `exec-defaults.yaml`、`prj-0001-release` の skill 2 件、`.devcontainer/`、`logs/.gitkeep`、SEC-02 の 6 件が入る                         | 中   | 移すとき | R2R4 の振り分け表を、ファイル単位の対象・対象外の一覧として作業 3 に持たせる                                                                   | PJR-S3PZ に行を足す        |
| NEW-03 | 分けた後の動作 | root に拡張を指す箇所が残る。`tsconfig.json` の references、`package.json:63-66` の `vscode:*`、`.github/dependabot.yml:14`、`.prettierignore:26-27`、`.gitignore:84-85`、`.devcontainer/` の 4 か所                                                                                                                 | 中   | 移すとき | 設定の案の commit に入れる。`tsconfig.json` を外さないと `npm run typecheck` が止まる                                                          | PJR-S3PZ（作業 3）         |
| NEW-04 | 体裁           | `packages/vscode-specdojo/LICENSE` だけ `Copyright (c) 2025`（ほかの 3 件は `2025-2026`）                                                                                                                                                                                                                            | 低   | 移す前   | 年をそろえる                                                                                                                                   | PJR-S3PZ（作業 14 と一緒） |
| NEW-05 | 置き場         | `archive/` を消した後も `packages/docs-site/.vitepress/archive-links.ts`（`config.mts:33` が import）と `tests/packages/docs-site/archive-links.test.ts` が残る                                                                                                                                                      | 低   | 移した後 | 消して `config.mts` の呼び出しを外す                                                                                                           | 項目なし（起票の候補）     |
| NEW-06 | 置き場         | `eslint.config.js` の `srcFeatureDirectories` に `migrations`・`notice`・`test-docs`・`trace` が無い（STR-05 の残り）                                                                                                                                                                                                | 低   | 移した後 | 4 つを足し、出た違反を直す                                                                                                                     | 項目なし（起票の候補）     |
| NEW-07 | 文書の体裁     | `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md` で `### 2.5.` の後に `#### 2.4.6.` があり、番号の無い H5 の見出しが 1 件ある。npm の配布物に入る文書                                                                                                                                                        | 低   | 移した後 | 2.4.6 を 2.4.5 の後へ移し、H5 を本文か H4 にする                                                                                               | 項目なし（起票の候補）     |
| NEW-08 | 置き場         | `tests/src/cli-verb-taxonomy.test.ts` は対応する `src/cli-verb-taxonomy.ts` が無い                                                                                                                                                                                                                                   | 低   | 移した後 | 横断テストなら `tests/repo/` へ移す                                                                                                            | 項目なし                   |
| NEW-09 | 設定           | `lefthook.yml:56` の glob と `.github/instructions/vitest.instructions.md` の例に、存在しない `scripts/` が残る                                                                                                                                                                                                      | 低   | 移した後 | 消す                                                                                                                                           | 項目なし                   |
| NEW-10 | 個人の情報     | 個人のメールアドレスの形の文字列が `pjr-ex5e-git-identity-isolation.md` に 1 件、手元のホームのパス（`/Users/<名前>/`）が `pjr-nv5t-host-tmux-script-hardening.md` など 3 ファイルに 7 か所。token・秘密鍵の形の文字列は、検査のテストのダミー 1 ファイルを除き 0 件                                                 | 中   | 移すとき | 今も公開のリポジトリにあるため新しい露出ではない。新しいリポジトリへそのまま持ち込むか、伏せ字にするかを利用者が決める                         | PJR-S3PZ（承認のとき）     |
| NEW-11 | 公開する中身   | root の `npm pack --dry-run` は 594 件（`dist` を除く）で、trash・テスト・generated・手元の設定は無い。配布する文書に prj-0001 の個票への wikilink が 1 件（`command-reference.md:1783`）あり、利用者の環境では解決できない。`@specdojo/docs-lint`・`@specdojo/docs-site` の中身は未確認                             | 低   | 移した後 | wikilink を本文の説明に替える。2 つの package は作業 3 の下書きで `npm pack --dry-run` を流す                                                  | PJR-S3PZ（作業 3）         |
| NEW-12 | CI の前提      | `check-run-record-layout.yml:25`・`check-register-push.yml:31`・`trace-touched.yml:38` が `node --import tsx src/specdojo.ts` を呼び、`specdojo-specdojo` では動かない（BRK-07 の表は `check-evidence-secrets.yml` だけ）。`deploy.yml:104-117` は `/specdojo/next/` と `project/prj-000x/develop` の取り込みが前提  | 中   | 移すとき | 3 件を `npx specdojo` に替える行を切り替え表へ足す。`deploy.yml` は PJR-W008 の案と URL-03 の決定を同じ commit で当てる                        | PJR-S3PZ（作業 6）         |
| NEW-13 | 英語版の構造   | `docs/en/specdojo/` は guides 2・recipes 3・rulebooks 5・samples 4・templates 20。`pjr-rulebook` に sample・recipe が無く、`sf-index` は template・recipe が無いなど、型の 4 点がそろっていない。英語の README から日本語のページへのリンクが 6 件                                                                   | 低   | 移した後 | 構造の確定と一緒に扱う                                                                                                                         | PJR-XFVY                   |
| NEW-14 | 記録           | PJR-S3PZ の作業 1 は done だが NAM-07 の 1 run が残る。入力の「長いパス 230 件」は 183 件                                                                                                                                                                                                                            | 中   | 移す前   | 作業 4 で止めた後に `exec shorten-run-dirs --dry-run` で飛ばした理由を確かめ、移すか残すかを決める。件数は README の注意書きに使う前に数え直す | PJR-S3PZ（作業 4・12）     |

### 5.7. 残課題

- PJR-S3PZ の作業表に行が無い 16 件（STR-04・STR-06・URL-01・URL-02・URL-04・POL-01・POL-03・POL-04・POL-07・SEC-02・SEC-03・BRK-05・BRK-06・OTH-02・NEW-02・NEW-12）を、作業表へ足すかを利用者とオーケストレーターが決める。本項目は監査だけのため PJR-S3PZ の個票は変えていない。
- URL-03（文書サイトの URL の方式）と NEW-10（個人の情報をそのまま持ち込むか）は利用者の決定が要る。
- 移した後でよい低の指摘（NAM-08・NAM-10・URL-05・POL-05・OTH-04・NEW-05〜NEW-09・NEW-11）は、まとめて 1 つの項目に起こすかを決める。
- 確かめていないもの: `@specdojo/docs-lint`・`@specdojo/docs-site` の tarball の中身、`dist` を含めた root の tarball、文書サイトの外部リンクの生死、GitHub 側の設定。

### 5.8. CHANGELOG に書く事項

なし（監査のみ）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2r4-pre-split-audit|PJR-R2R4]]: 46 件の出どころ。
- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]: 指摘を扱う移行の項目。
- [[prj-0001:pjr-av74-split-test-and-check-targets|PJR-AV74]]・[[prj-0001:pjr-8fc9-catalog-repo-path-rewrite|PJR-8FC9]]・[[prj-0001:pjr-ar0n-vscode-repo-path-and-package-hygiene|PJR-AR0N]]・[[prj-0001:pjr-gyvs-pre-split-cleanup|PJR-GYVS]]: B1〜B4。設定の案と道具の正本。
- [[prj-0001:pjr-xfvy-stable-contracts-before-v020|PJR-XFVY]]: 英語版の構造を扱う項目。
- [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]]・[[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]]・[[specdojo:docs-structure-guide|ドキュメント構成ガイド]]: 記録と文書の置き場の規則。
