---
specdojo:
  id: prj-0001:pjr-bnma-pre-split-reaudit-sol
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
  registered_at: "2026-12-06T22:38:10Z"
  due_on: "2026-12-08"
  completed_at: "2026-12-07T00:23:02Z"
  conclusion: sol による移す前の再監査。R2R4 の 46 件は 直った 13・手順に入った 10・未対応 23、新しい指摘 6 件（高 2・中 4）。高は拡張のテストの移管（SOL-01）と grade の結果の path の不一致（SOL-02）
  derived_from:
    - PJR-R2R4
    - PJR-6MVW
  depends_on:
    - PJR-AV74
    - PJR-8FC9
    - PJR-AR0N
    - PJR-GYVS
---

# PJR-BNMA 移す前に sol でもう一度監査する

## 1. 概要

specdojo-cli・specdojo-specdojo・specdojo-vscode へ移す直前に、PJR-R2R4 とは別のモデル（sol、codex）でもう一度監査する。R2R4 の後に入った記録の移行・`lib/` への移動・`src/commands` の整理・archive から trash への移動と、B1〜B4（PJR-AV74・PJR-8FC9・PJR-AR0N・PJR-GYVS）の後の最終の形を対象にする。

## 2. 入力

- 利用者が 2026-12-07 に、Fable（PJR-6MVW）と並べて sol でも監査することを承認した（案 A: 別々の todo、担当 DEV・期限 12/8、実行は sol-executor）
- PJR-6MVW の結果は読まずに、独立して監査する。2 件の指摘の突き合わせはオーケストレーターが行う

## 3. 完了条件

1. PJR-R2R4 の対応結果にある 46 件の指摘それぞれについて、今の develop の実物（ファイル・コード・設定）で、直った・移すときの手順に入った・未対応のどれかを判定し、根拠のパスを添えて表にする。
2. 記録の置き場と名前（`execution/runs/`・`exec/events/`・`exec/stops/`・`exec/trials/`・`reports/`・`watch/events/`・`trash/`）が、関係するガイド（実行記録・event の版・文書の構成）の規則に合っているかを、各置き場から抜き出した実物で確かめる。合わないものは件数と例を書く。
3. ソースコード・テスト・文書・設定が、規則にない置き場や名前になっていないかを、ディレクトリの一覧から確かめる（R2R4 の観点に加え、`lib/`・`src/<機能>/`・`tests/repo/` など今回変わった置き場を含める）。
4. 3 つのリポジトリの試し（2026-12-07、オーケストレーターが B1〜B4・PJR-T9ZS の統合の後の develop で手元だけで流したもの）の結果を材料に、分けた後に壊れる箇所が残っていないかを確かめる。結果は次のとおりで、試しを自分で流す必要はない。振り分けは `specdojo-cli` = `docs/ja/projects`・`packages/vscode-specdojo`・`tests/packages/vscode-specdojo` 以外、`specdojo-specdojo` = `docs/ja/projects`・`.specdojo`・`CLAUDE.md`・`AGENTS.md`、`specdojo-vscode` = `packages/vscode-specdojo`。`specdojo-cli` には `tests/fixtures/project-docs/specdojo-cli.config.json`（`projects: {}`）と `locales` だけの `index-config.yaml` を当て、root の `tsconfig.json` から拡張の参照を外した。`specdojo-cli` は npm ci・build・typecheck・lint:ts・test:unit・test:integration・test:docs・validate:schema・npm pack・docs:build がすべて通り、テストの後に残るファイルは 0 件。`specdojo-specdojo` は `exec validate --records-only`・`register build`・`index build` が通り、`exec status` は試しに remote が無いため止まった。`specdojo-vscode` は npm ci・compile・vsce package が通った。照合は元の追跡ファイル 28,974 件に対し 3 つの合計 28,980 件（`.specdojo`・`CLAUDE.md`・`AGENTS.md` の重なり）。
5. R2R4 に無かった新しい観点（例: 公開する package の中身、秘密や個人の情報の混入、リンクの切れ、英語版の構造、CI の前提）で漏れを探す。
6. 指摘ごとに、重さ（高・中・低）と時期（移す前・移すとき・移した後）と対応案を書き、既存の項目（PJR-S3PZ など）で扱われるものはその ID を書く。
7. 結果は個票の対応結果に書く。成果物・コード・設定は変えない（監査だけ）。`npm run lint:md` が通る。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                                           |
| --- | ------------------------------------------------ | ---- | ---- | -------------------------------------------------------------- |
| 1   | R2R4 の 46 件を現物と照合する                    | DEV  | done | 「R2R4 の再判定」に全件の根拠・時期・対応案を記録              |
| 2   | 記録・ソース・テスト・文書・設定の配置を監査する | DEV  | done | 追跡ファイルの列挙、命名の集計、各配置の実物を確認             |
| 3   | 提供された分割試行と新しい観点から残件を調べる   | DEV  | done | 「分割試行の評価」と SOL-01〜06 に記録。試行は再実行していない |
| 4   | 個票を整形し、適用される検査を行う               | DEV  | done | 検査結果は末尾。親検証のコマンドは runner に委ねる             |

## 5. 対応結果

### 5.1. 対象と判定の意味

2026-12-07、develop を取り込んだ本 worktree の `HEAD`（`794ac33f87`、直前の develop は `b2d8dc9614`）を監査した。追跡ファイルは **28,983 件**。入力の試行時点の 28,974 件とは時点が異なるため、件数の増分を移行漏れとは判定していない。PJR-6MVW の個票の対応結果・run の結果・ログは読んでいない。認証情報・秘密鍵・`.env`・`secrets/` も開いていない。変更は本個票の作業内容・対応結果・関連ドキュメントだけである。

46 件の内訳は **直った 13・移すときの手順に入った 10・未対応 23**。手順に入ったものも、移行先での反映・検証が終わった意味ではない。一部だけ解消した指摘は、残った部分が手順にも無ければ「未対応」とした。重さは、実行・検証・公開の破損や混入が高、一部機能・運用の欠落が中、保守上の改善が低。解消済みの時期は「済」、残件は「移す前」「移すとき」「移した後」とする。

表中のパスの省略は、`P/` = `docs/ja/projects/prj-0001/`、`E/` = `P/execution/`、`C/` = `P/010-deliverables-catalog/`、`V/` = `packages/vscode-specdojo/`。項目 ID に対応する文書は「関連ドキュメント」に示す。

### 5.2. R2R4 の再判定（46 件）

| ID     | 判定                   | 重さ | 時期     | 現物の根拠・残件の対応案と追跡先                                                                                                                                                                                                                                                                                                                            |
| ------ | ---------------------- | ---- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| STR-01 | 未対応                 | 高   | 移すとき | `src/catalog/rewrite-repo-paths.ts` はカタログと grade 結果の保存先を変えるが、結果の本文の `path` は変えない。`C/dct-system-design.yaml` 等は現在もローカル参照。PJR-8FC9 の道具を PJR-S3PZ で適用する段に、SOL-02 の本文検証も加える。                                                                                                                    |
| STR-02 | 直った                 | 高   | 済       | `V/src/repo-path.ts`・`repo-config.ts` と `extension.ts` の解決・設定再読込・警告、`V/test/repo-path.test.ts` を確認。PJR-AR0N。                                                                                                                                                                                                                            |
| STR-03 | 移すときの手順に入った | 高   | 移すとき | `tests/packages/vscode-specdojo/` の 3 テストと helper・fixture を運ぶ段が PJR-S3PZ の作業 14 にある。root の `tsconfig.json` の拡張参照の除去も PJR-3EYP の案と入力の試行にある。実行基盤の不足は SOL-01。                                                                                                                                                 |
| STR-04 | 未対応                 | 高   | 移すとき | `tools/release/publish.mjs` の `DEFAULT_DEVELOP_BRANCH` と `.agents/skills/prj-0001-release/SKILL.md` は `project/prj-0001/develop` 前提のまま。`projects: {}` は `classifyWorktreeChanges` が受け付けるため、その部分の修正は不要。PJR-S3PZ でブランチ・CLI 側での公開・project 側からの事項収集を具体化する。                                             |
| STR-05 | 未対応                 | 中   | 移す前   | `src/commands/` 15 ファイルは配線へ整理され、元指摘の本体は `src/{agent,doctor,git,orchestrator,watch}/` 等へ移った。一方 `eslint.config.js` の `srcFeatureDirectories` には、実在する `migrations`・`notice`・`test-docs`・`trace` が無い。PJR-CVP6 の残りとして制約の列挙をそろえる。現在その 4 機能を `src/shared/` が import する違反は検出しなかった。 |
| STR-06 | 未対応                 | 中   | 移すとき | `.agents/skills/prj-0001-release/` は現在も root にあり、入力の単純振り分けでは CLI 側へ行く。PJR-WW5X は大枠の案まで。PJR-S3PZ で配布 SSOT・開発用 rules・project 専用 skill/agent をパスごとに仕分け、CLI 側の `orchestrator:sync` が維持できることを確認する。                                                                                           |
| NAM-01 | 直った                 | 中   | 済       | `lib/yaml-metadata.cjs` が存在し、`src/shared/document-metadata.ts` と `packages/docs-lint/src/deliverable-type.cjs` が参照。`docs/` にコードは 0 件。PJR-QY7M。                                                                                                                                                                                            |
| NAM-02 | 直った                 | 低   | 済       | `docs/en/specdojo/.gitkeep`・`E/README.md` は追跡一覧に無い。PJR-GYVS。                                                                                                                                                                                                                                                                                     |
| NAM-03 | 直った                 | 中   | 済       | `archive/` は 0 件。product の `trash/` は 21 件、型は 1 件、project は 6 件。`packages/docs-site/.vitepress/trash-paths.ts` が配置を扱い、旧 `links.json` は無い。PJR-4N8Z・PJR-S3PZ の移行済み分。                                                                                                                                                        |
| NAM-04 | 直った                 | 中   | 済       | `E/exec/events/` 4,001 件は全てタスク別で、直下の旧名は 0 件。4 桁乱数 700 件は v1 の互換規則に適合する。PJR-G2CC。                                                                                                                                                                                                                                         |
| NAM-05 | 直った                 | 中   | 済       | `E/jobs/runs/` は 0 件、`runs/job/**/job-run.json` は 124 件。朝報告 20 件・routine 失敗 1 件・stop 2 件・watch event 319 件は新しい配置。queue の既存 ID の維持はガイドの明示例外。PJR-NKM7・PJR-0E58。                                                                                                                                                    |
| NAM-06 | 直った                 | 中   | 済       | `E/exec/trials/` は 7 比較・40 ファイル。`<項目>/<UTC>-<乱数>/comparison.json` と一致し、二重の `trials` 階層は無い。PJR-4N8Z。                                                                                                                                                                                                                             |
| NAM-07 | 移すときの手順に入った | 中   | 移すとき | `E/runs/schedule/T-KATA-WAVE-6-PROJECT-pm-change-request-log-sample-060/` の項目 ID を繰り返す旧 run 1 件は残る。ただし 2026-11-23 の記録で、現行ガイドと `src/shared/run-records.ts` は旧名を許容する。PJR-S3PZ の「過去の長い記録は保ち、Windows の注意を書く」に含める。短縮を必須とはしない。                                                           |
| NAM-08 | 未対応                 | 低   | 移した後 | `E/watch/diagnoses/` 15 件・`grade/criteria/` 139 件・`grade/pipeline/` 4 件は存在するが、ライフサイクルガイドの配置一覧に無い。内部キャッシュ・再開状態としての命名を明記する別項目を起票する。                                                                                                                                                            |
| NAM-09 | 直った                 | 中   | 済       | 横断 4 テストは `tests/repo/`。`tests/` 直下のテストは 0 件で、`.github/instructions/vitest.instructions.md` に配置規則もある。拡張分は STR-03。PJR-AV74。                                                                                                                                                                                                  |
| NAM-10 | 未対応                 | 低   | 移した後 | `src/shared/specdojo-config.ts`・`src/exec/reporter.ts` 等の大きなモジュールは残る。`eslint.config.js` の `max-lines` は warn のまま。移行の必須条件にせず PJR-Y8P9 の分割方針に沿って別の保守項目で扱う。                                                                                                                                                  |
| URL-01 | 未対応                 | 高   | 移すとき | `packages/docs-site/.vitepress/config.mts` の `GITHUB_SOURCE` は旧 `specdojo/specdojo`・`main`。PJR-W008 の workflow 案だけではこの定数は直らない。PJR-S3PZ で `specdojo-cli` の公開する ref へ替え、trash の実リンクも確認する。                                                                                                                           |
| URL-02 | 未対応                 | 高   | 移すとき | root・docs-lint・docs-site の `package.json` は旧 repository/bugs/homepage、拡張には repository が無く `--allow-missing-repository` が残る。PJR-S3PZ で 4 manifest と lock の対応する情報を更新し、npm 3 package の provenance と拡張の URL を照合する。                                                                                                    |
| URL-03 | 未対応                 | 高   | 移すとき | `deploy.yml`・`site-channel.ts`・`NextChannelBanner.vue`・README・`src/shared/specdojo-config.ts` に旧 `/specdojo/` の前提が残る。PJR-S3PZ 作業 11 は独自ドメイン切替を扱うが、採用 URL/base と LP との分担は未確定。実際の hostname/base を決め、stable/next の両方へ反映する。                                                                            |
| URL-04 | 未対応                 | 中   | 移すとき | `README.md`・`README.ja.md` 冒頭の言語切替は旧 repository の絶対 URL。PJR-S3PZ の README 更新で新しい URL へ替える。                                                                                                                                                                                                                                        |
| URL-05 | 未対応                 | 低   | 移した後 | 移行ガイドの `source_url` 例と `CHANGELOG.md` の旧比較 URL は残る。例は新構成へ更新する。旧版の比較 URL は履歴の残る旧 repository を保ち、新版から CLI 側へ向ける。                                                                                                                                                                                         |
| URL-06 | 移すときの手順に入った | 高   | 移すとき | PJR-S3PZ 作業 11 に npm trusted publishing の付替えがある。実際の設定は sandbox から未確認。`publish-specdojo.yml`・`publish-docs-lint.yml`・`publish-docs-site.yml` の 3 対と、拡張を公開する場合の publisher を利用者が確認する。                                                                                                                         |
| POL-01 | 未対応                 | 高   | 移すとき | `.github/workflows/` に全件テストの CI は無く、PJR-WW5X の列挙には `onboarding.yml` が無い。PJR-S3PZ で移設対象へ加え、CLI の test/typecheck/lint/schema の全件ゲートを設定する。                                                                                                                                                                           |
| POL-02 | 移すときの手順に入った | 中   | 移すとき | `V/` に LICENSE・CHANGELOG・ignore・整形/lint 設定と実 scripts がある。`.github/` の dependabot・CODEOWNERS・CI は PJR-AR0N の具体案を適用する。古い PJR-3EYP の Node 20・Vitest 案より、現在の Node 22・Node test runner との整合を優先する（SOL-01）。                                                                                                    |
| POL-03 | 未対応                 | 中   | 移すとき | project 用 README・LICENSE・CONTRIBUTING は入力の試行では作られていない。root の `CONTRIBUTING.md` は旧 checkout 前提。PJR-S3PZ で project 用に作成し、ブランチ・導入・Windows の記載を確認する。                                                                                                                                                           |
| POL-04 | 未対応                 | 中   | 移すとき | `.github/dependabot.yml` は 4 directory 一体のまま。拡張分は PJR-AR0N に案があるが、CLI・project の最終設定が無い。PJR-S3PZ で 3 repository に分け、存在しない package directory を残さない。                                                                                                                                                               |
| POL-05 | 未対応                 | 中   | 移した後 | `SECURITY.md`・issue/PR 雛形は追跡一覧に無い。CLI・拡張の報告先と最小の雛形を整備する別項目を起票する。                                                                                                                                                                                                                                                     |
| POL-06 | 直った                 | 低   | 済       | `.gitignore` の Next/Vercel/PnP の残骸は無く、`.prettierignore` は現在の拡張と `.vitepress/` の生成物を指す。PJR-GYVS。                                                                                                                                                                                                                                     |
| POL-07 | 未対応                 | 高   | 移すとき | PJR-WW5X に 2 repository の main/develop 保護案はあるが、拡張を含む 3 つの必須チェック・merge 方針・Pages environment の最終一覧は無い。PJR-S3PZ で初回 push 後の設定項目を列挙し、利用者が実設定を確認する。                                                                                                                                               |
| SEC-01 | 直った                 | 高   | 済       | `.vscode/settings.json` に個人用 `chat.tools.terminal.autoApprove` は無く、exclude は `execution/runs/**`。PJR-GYVS。                                                                                                                                                                                                                                       |
| SEC-02 | 未対応                 | 中   | 移すとき | `ops/local/launchd/org.specdojo.ollama-env.plist` 1 件・`vscode-workspaces/` 4 件と `tools/vscode/open-worktree-workspace.sh` が追跡されたまま。入力の「それ以外は CLI」では混入する。PJR-S3PZ の振り分けへ明示的な除外を加え、関連 scripts も整える。                                                                                                      |
| SEC-03 | 未対応                 | 高   | 移すとき | `.gitignore` は認証系・生成物を除くが、PJR-S3PZ の下書き作成方法には追跡済み tree に限定する指定が無い。`git archive <確定 SHA>` から作り、blob の照合を行う段を加える。秘密の有無をパスの不在だけでは保証しない。                                                                                                                                          |
| SEC-04 | 直った                 | 低   | 済       | root `package.json` に `!docs/ja/specdojo/trash/**` があり、英語の `.gitkeep` は無い。今回の pack 一覧でも trash・`.gitkeep` の混入は 0 件。現時点で英語 trash は無い。PJR-4N8Z・PJR-GYVS。                                                                                                                                                                 |
| SEC-05 | 移すときの手順に入った | 低   | 移すとき | 入力の振り分けは `E/`・`P/schedule/` を project 側に置く。大きい履歴ログ等はそこに保つ。CLI の pack に project 文書は 0 件。`.vscode/schemas/markdownlint-config-schema.json` の小型化は任意の保守事項。PJR-S3PZ。                                                                                                                                          |
| BRK-01 | 直った                 | 高   | 済       | `tests/docs/specdojo/schemas/sch-strategy-schema.test.ts` は fixture を参照。`tests/repo/project-docs-boundary.test.ts` は root 由来変数と複数行 join を追跡する。実記録を意図的に検査し、無ければ skip する `tests/src/exec/event-records.test.ts` の例外は理由付き。提供された分割試行でもテストは通過。PJR-AV74。                                        |
| BRK-02 | 移すときの手順に入った | 高   | 移すとき | `tests/fixtures/project-docs/specdojo-cli.config.json` と PJR-AV74 の `locales` のみの索引設定、公開 export を使う remark 設定案がある。前二者は入力の試行で適用済み。PJR-S3PZ では project 用 remark の検証も行う。                                                                                                                                        |
| BRK-03 | 移すときの手順に入った | 高   | 移すとき | `packages/docs-lint/src/lint-{changed,mermaid,d2}.mjs` と bin、PJR-T9ZS の scripts 案を確認。`tools/lint-*.mjs` も薄い入口になった。PJR-AV74 の repo ごとの `parent_validations` と合わせ、PJR-S3PZ で反映する。                                                                                                                                            |
| BRK-04 | 移すときの手順に入った | 中   | 移すとき | `src/exec/post-integration.ts` は現状のままだが、PJR-AV74 に project 側の `post_integration` と分断した trace hook/workflow を外す案がある。PJR-S3PZ で CLI の post-merge と `repos[].setup.build`、日次 trace を組み合わせる。                                                                                                                             |
| BRK-05 | 未対応                 | 高   | 移すとき | `P/jobs/job-grade-{deliverable,kata}.yaml` の `npm run build`、kata のローカル paths、nightly の `--repo` 不在、翻訳の repo 不在は残る。PJR-4GAB の申し送りを PJR-S3PZ の具体的な 4 定義の差分・checkpoint 引継ぎへ反映する。                                                                                                                               |
| BRK-06 | 未対応                 | 高   | 移すとき | `.devcontainer/{devcontainer.json,prepare-workspace-volumes.sh,post-create.sh,post-start.sh}` は旧 checkout・単一 root 前提。npm/build/link・cron・VSIX の担当 root を分け、PJR-S3PZ で作り直したコンテナから確認する。                                                                                                                                     |
| BRK-07 | 移すときの手順に入った | 中   | 移すとき | PJR-AV74 の切替表と PJR-WW5X の scaffold hook 案が具体的に対象を列挙している。PJR-T9ZS で lint の入口も配布された。PJR-S3PZ で project 側の scripts・workflow・運用メモ・agent の許可を導入済み CLI に替える。                                                                                                                                              |
| OTH-01 | 未対応                 | 中   | 移した後 | 英語 34 文書のうち `translated_from.source_hash` は Quick Start の 1 件だけで、現原文の SHA-256 とも不一致。残り 33 件を含め、正本との照合後に翻訳情報を付ける別項目が必要。                                                                                                                                                                                |
| OTH-02 | 未対応                 | 中   | 移すとき | `README*.md` の v0.3.0 の grade 説明・旧移行ガイド誘導・Use this template は残る。PJR-S3PZ の README 更新で現行の `grade run` と 3 repository の役割へ替える。                                                                                                                                                                                              |
| OTH-03 | 直った                 | 低   | 済       | root・docs-lint・docs-site の LICENSE は `2025-2026`、docs-site の Node は `>=22.17` で LICENSE を pack する。拡張も LICENSE・`license: MIT`・TypeScript 6・Node 型 25 を持つ。PJR-GYVS・PJR-AR0N。                                                                                                                                                         |
| OTH-04 | 未対応                 | 低   | 移した後 | `docs/ja/product/030-architecture/020-infrastructure/tsd-index.md` に TypeScript 5・Commander 12・js-yaml 4・dotenv 16 等が残る。package manifest を根拠に別の文書保守項目で更新する。                                                                                                                                                                      |
| OTH-05 | 移すときの手順に入った | 中   | 移すとき | PJR-S3PZ 作業 11 とリリース skill に個票からの事項収集がある。`CHANGELOG.md` は CLI、個票は project になるため、STR-04 の運用修正と合わせて v0.15.0 で漏れなく集約する。                                                                                                                                                                                    |

### 5.3. 記録とディレクトリの現物確認

基準は [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]、[[specdojo:record-event-versioning-guide|記録のイベントの版と移行ガイド]]、[[specdojo:docs-structure-guide|ドキュメント構成ガイド]]、[[specdojo:id-and-file-naming-standard|ID・ファイル命名標準]]。件数は `git ls-files -z` を配置ごとに集計した。表の例は実際に内容・メタデータも確認したものを示す。

| 配置            | 件数・確認した実物（`E/` からの相対）                                                                                                                   | 判定                                                                                                                                                                                                                                                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `runs/`         | 18,713 ファイル・3,443 run。例 `job/job-exec-cycle/20261112T210000Z-c752c0286903/job-run.json` の `job_id` と `run_id` は配置に一致                     | job の 12 桁 hash、review/試行の suffix は規則どおり。単純な `<UTC>-<hash>[-review]` に当たらない 7 run は、旧 register post-review 5 件、job の `-attempt-1` 1 件、NAM-07 の旧 schedule 名 1 件で、互換の読み手がある。新規の不正配置とはしない。160 文字超は 183 ファイル、最長 195。過去の記録の例外と Windows 注意の対象。 |
| `exec/events/`  | 4,001 JSON、全て `v: 1`。例 `T-BUSINESS-SPECS-KATA-2-cdfd-uc-register-040/20261112T145121Z-141c3f08.json` の `task_id`・`ts` はディレクトリ・時刻と一致 | 旧直下 0、時刻と乱数の形の不一致 0。4 桁乱数 700 件は移行時の維持をガイドが認める。最長パス 156。                                                                                                                                                                                                                              |
| `exec/stops/`   | 2 JSON。例 `queue-kra-day2-2026-11-26/20261125T221752Z-5ed358d6.json` の対象と停止日時を確認                                                            | 対象別階層・秒までの UTC・8 桁乱数に適合。不一致 0。中身の停止日時にミリ秒があることは、ファイル名の秒精度と矛盾しない。                                                                                                                                                                                                       |
| `exec/trials/`  | 7 比較・40 ファイル。例 `PJR-0FCT/20260826T122551Z-3e9a0dd3/comparison.json` の `task_id`・`comparison_id` が配置に一致                                 | 二重階層 0、ミリ秒を含むディレクトリ名 0。agent ごとの evidence/log は比較ディレクトリ内。                                                                                                                                                                                                                                     |
| `reports/`      | 20 Markdown。例 `night-orchestrator/night-orchestrator-20261111T142811Z.md`                                                                             | 秒までの UTC 名に全件適合。例の旧 id はミリ秒を含むが、移行時に id を維持する規則に適合する。                                                                                                                                                                                                                                  |
| `watch/events/` | 319 JSON。例 `20261124T010029Z-0e5ec30c-10.json` は `v: 1`、`ts` は同秒                                                                                 | 8 桁乱数・任意の連番に全件適合。旧 `watch-events.jsonl` は無い。                                                                                                                                                                                                                                                               |
| `trash/`        | product 21・型 1・project 6。例 product の `cdfd-action.md`、型の `opd-sample.md`、project の `sch-milestones-data-flow.yaml`                           | 3 つの文書ツリー内に置かれ、例はいずれも `deprecated`。旧 archive・対応表は 0。npm とサイトの公開ページから除き、参照は GitHub へ向ける規則。ただし移行後の URL は URL-01 の修正が必要。                                                                                                                                       |

`runs/` の件数には今回実行中の run も含むため、この列挙だけで全 run の完了・plan/result の充足は主張しない。入力の project 側の `exec validate --records-only` 通過は、入力の試行時点の根拠として採用した。

ソース等の配置は、追跡一覧の全ディレクトリと TypeScript/Vitest の規則を照合した。

| 範囲            | 現在の構成と規則との照合                                                                                                                                                                                                                                                                                              |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/`          | 403 ファイル、CLI 入口 1、`commands/` 15、`shared/` 67、その他は機能別。`commands/` の `node:` import は 0。機能本体の整理を確認したが、依存制約の列挙には STR-05 の漏れがある。                                                                                                                                      |
| `lib/`・`docs/` | 共有 CJS は `lib/yaml-metadata.cjs` 1 件。`docs/` 内の TS/JS/CJS/MJS/Python/shell は 0 件。schema は言語中立の `docs/specdojo/schemas/v1/`、文書内容用 schema は `docs/ja/specdojo/schemas/v1/`。                                                                                                                     |
| `tests/`        | 518 ファイル。`src/` 対応 363、package 対応 35、横断 `repo/` 4、fixture 73、helper 9 等。root 直下のテスト・`*.spec.ts` は 0。拡張固有 3 テストの移管は未実施（STR-03・SOL-01）。                                                                                                                                     |
| 文書            | project は番号付きの `010-`・`020-`・`030-` と、番号なしの controls/execution/jobs/routines/schedule/trash に分かれる。product も番号付き設計と横断 trash に分離。通常の著作文書の id と filename の新しい不一致は検出しなかった。型 template の仮 id・schema の `.schema` suffix・移行記録の旧 id は別規則で扱った。 |
| 設定・運用補助  | package は `packages/`、配布雛形は root `templates/`、開発用補助は `tools/`。root と package の manifest・tsconfig・hook、`.github/`、agent 設定の境界を確認。手元用 `ops/local/`・`vscode-workspaces/` は SEC-02 の除外が必要。                                                                                      |

### 5.4. 分割試行の評価と追加指摘

入力の試行結果は、CLI の npm ci/build/typecheck/lint/test/schema/pack/docs build、project の記録検証・register/index build、拡張の npm ci/compile/VSIX 作成が成立する根拠になる。CLI のテスト後の残存ファイル 0 件も、PJR-AV74 の隔離修正と整合する。`tests/src/exec/worktree.integration.test.ts` の拡張名は一時リポジトリに作る fixture であり、実拡張への依存ではない。

ただし試行の振り分けでは拡張の root 側 3 テストをどの repository でも流していない。project の remote 不在で止まった `exec status` も、本番の sync・記帳・exec・grade の確認にはならない。PJR-S3PZ の新環境での記帳・exec・grade、repo 別親検証、stable/next の警告とリンク、実コンテナ、初回公開は引き続き必要である。追跡件数の 28,974 対 28,980 は重複込みの数量確認で、内容の同一性は保証しない。イベントの識別子と blob ID の集合、文書 ID の集合、重複させる設定の差分を、停止した SHA に対して照合する。

| ID     | 重さ | 時期     | 新しい指摘・根拠                                                                                                                                                                                                                                                                                                                                                                                                                  | 対応案・追跡先                                                                                                                                                                                                                                                                                                                               |
| ------ | ---- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SOL-01 | 高   | 移すとき | 拡張のテストは写すだけでは動かない。`tests/packages/vscode-specdojo/*.test.ts` は Vitest、`tests/helpers/chat-renderer-suite.ts` は Vitest と `../../packages/docs-site/package.json` からの `markdown-it`・`@vue/compiler-dom` に依存する。一方 `V/package.json` の test は Node runner で、`tsconfig.test.json` は `test/` だけを対象にし、この 3 依存は無い。                                                                  | PJR-S3PZ 作業 14 を、実行基盤・import・fixture・依存の移管まで具体化する。Node test へ移すか専用 Vitest 設定を導入し、docs-site の相対パスを除く。移管した 3 テストを含む件数を示して `npm test`・lint・compile・package を通す。PJR-3EYP の古い案と PJR-AR0N の現設定を混ぜない。                                                           |
| SOL-02 | 高   | 移すとき | STR-01 の残りを実証。`rewrite-repo-paths.ts` の `applyRepoPathRewrite` は結果ファイルを rename し schema の深さだけ変える。`src/grade/markdown.ts` は project root からの相対パスで `validateGradeResult` を呼び、`result.ts` は `result.path` を文字列一致で検査する。実在の `specdojo.bdd-sample.yaml` と文書を使い、移行後の `../specdojo-cli/docs/ja/specdojo/samples/bdd-sample.yaml` を渡すと旧 `path` との不一致を返した。 | PJR-8FC9 の申し送りを PJR-S3PZ の必須確認へ上げる。移す 427 件の `path` を読み手が期待する相対表現にそろえるか、読み手に明示した互換を設ける。単純に `cli:` を足すだけで済むとは判定しない。書き換え前後の document/content hash と件数を保ち、代表の product/kata で `grade validate` を通す。PJR-8NWR の保存先分離だけでは本文は直らない。 |
| SOL-03 | 中   | 移した後 | 構成ガイド「プロジェクトドキュメントの構成」に job run を `execution/jobs/` へ置く旧説明が残る。ライフサイクルガイド・実物 124 件の `runs/job/**/job-run.json` と一致しない。                                                                                                                                                                                                                                                     | 配置の正本をライフサイクルガイドへの参照にそろえる文書項目を起票する。PJR-NKM7・PJR-0E58 の移行そのものはやり直さない。                                                                                                                                                                                                                      |
| SOL-04 | 中   | 移すとき | カタログの計画 `C/plans/dct-plan-data-flow.yaml` に、CLI 側へ移る template/input の `path` が 6 か所ある。`planRepoPathRewrite` の `regularFiles` はカタログ直下だけを読むため、この 1 計画は対象外。カタログ本体の 22 ファイルが変わっても残る。                                                                                                                                                                                 | PJR-S3PZ で、再利用する計画なら repo 付きへ変え、履歴として固定するなら再実行しない旨を決める。過去の run/plan まで機械的に書き換えない。PJR-8FC9 の対象外として追加の扱いを明記する。                                                                                                                                                       |
| SOL-05 | 中   | 移すとき | 履歴なしで作る repository には当初リリースタグが無い。`.github/workflows/deploy.yml` は `origin/main` に含まれる `v*` が無いと `No release tag (v*) is on main` で stable/next 両方の前に止まる。入力の単独 `docs:build` 通過では初回 workflow の前提を満たさない。                                                                                                                                                               | PJR-S3PZ 作業 9・11 で、v0.15.0 の main/tag・site/next・trusted publishing・Pages の順序を定める。旧タグを新履歴へ偽装せず、初回 stable/next と新しいリンクの確認後にドメイン切替・旧側 archive を行う。                                                                                                                                     |
| SOL-06 | 中   | 移した後 | 配置の整理だけでは根拠の追跡は改善しない。カタログ 10 ファイルに re-export の `src/exec/exec.ts` 62 参照・`src/exec/run/run.ts` 3 参照、計 65 が残る。今回の catalog 検査も警告する。`cli:` の追加だけでは処理本体への参照にはならない。                                                                                                                                                                                          | 本体へ参照を置換する別項目を起票し、`evidence_refs` とその hash を取り直す。PJR-ABBM は警告の実装までで、実データの置換は対象外。移行後の通常保守でよく、分割試行の失敗とは扱わない。                                                                                                                                                        |

追加観点のうち、問題を確定しなかったものと限界は次のとおり。

- **公開する package**: build 後の `npm pack --dry-run --ignore-scripts --json` で CLI 997 ファイル（`dist` 403・`lib` 1 を含む）、docs-lint 33、docs-site 38。project/product 文書・`.specdojo/`・trash・`.gitkeep` の混入は各 0。docs-lint の changed/mermaid/d2 と worker/loader、docs-site の LICENSE も含まれる。`--ignore-scripts` の前に `npm run build` を明示実行した。配布物だけでの導入は PJR-W008 の既存統合テストと親検証に委ねる。
- **秘密・個人の情報**: 追跡パスに `.env`・`secrets/`・認証 JSON・鍵の候補は 0。`tools/check-evidence-secrets.mjs` へ、PJR-6MVW の run を除いた追跡済み execution 記録 23,903 ファイルを明示して走査し、検出 0・読み取り失敗 0。検出器は認証形式に限られるため、個人の会話や個人情報の不存在は保証しない。手元専用ファイルの混入は SEC-02、追跡外を含めない取得方法は SEC-03 に残す。
- **リンク**: 配布する型・product・英語文書の wikilink と相対 Markdown リンクを追跡ファイルの id と照合し、コード例・template の仮 id・schema・生成する登録簿/台帳を区別した。初期候補の `bdd-sample`・`pm-members-sample` は YAML の root id、台帳は `controls/generated/` の実物で解決する。既知の URL-01〜05 以外に、新規の切れを確定していない。相手の checkout と索引が必要な project 修飾リンクは、本番の stable/next で警告も含めて検証する。
- **英語版**: 34 文書は guides 2・recipes 3・rulebooks 5・samples 4・templates 20。すべて日本語の同パスの正本があり、余分な `.gitkeep` は無い。英語を段階的に増やす方針と `locales: [ja, en]` による同一 id の分離に合う。翻訳の鮮度は OTH-01 の残件。
- **CI**: CodeQL・依存 audit は全件テストの代替ではない（POL-01）。npm の信頼先・GitHub の保護設定・Pages の environment は手元のファイルから実設定を断定せず、PJR-S3PZ の利用者確認へ引き継ぐ。

### 5.5. 検査と申し送り

`package.json`・`.specdojo/specdojo.config.json`・`lefthook.yml` を読んで適用範囲を決めた。build、pack の一覧検査、認証形式の走査、履歴リンク検査、hook と同じカタログ検証はすべて終了コード 0。カタログには SOL-06 の re-export 参照や未作成文書に関する既存の警告がある。本個票は Prettier で整形した。`lint:md` を含む指定された親検証は runner が実行するため、executor では対象限定版も重ねて流していない。

移行可否の判断は PJR-S3PZ へ戻す。本監査の完了を、未対応の高指摘が解消した承認とは扱わない。オーケストレーターは、46 件の表の未対応を移行手順へ取り込み、特に STR-04・URL-01〜03・POL-01/07・SEC-03・BRK-05/06 と SOL-01/02 を移行先の実物で確かめる。PJR-6MVW との突き合わせはオーケストレーターが行う。

### 5.6. CHANGELOG に書く事項

なし（監査の記録だけで、製品の挙動・配布物は変更していない）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2r4-pre-split-audit|PJR-R2R4]]: 元の 46 件。
- [[prj-0001:pjr-s3pz-move-to-split-repos|PJR-S3PZ]]: 移行手順と本監査の申し送り先。
- [[prj-0001:pjr-av74-split-test-and-check-targets|PJR-AV74]]、[[prj-0001:pjr-8fc9-catalog-repo-path-rewrite|PJR-8FC9]]、[[prj-0001:pjr-ar0n-vscode-repo-path-and-package-hygiene|PJR-AR0N]]、[[prj-0001:pjr-gyvs-pre-split-cleanup|PJR-GYVS]]: B1〜B4。
- [[prj-0001:pjr-t9zs-docs-lint-subcommands|PJR-T9ZS]]、[[prj-0001:pjr-3eyp-vscode-extension-split-prep|PJR-3EYP]]、[[prj-0001:pjr-ww5x-split-config-sync-ci|PJR-WW5X]]、[[prj-0001:pjr-w008-split-docs-site-package|PJR-W008]]、[[prj-0001:pjr-4gab-split-job-routine-repos|PJR-4GAB]]: 分割時の実装と設定案。
- [[prj-0001:pjr-qy7m-docs-tree-code-and-schemas|PJR-QY7M]]、[[prj-0001:pjr-cvp6-commands-logic-to-features|PJR-CVP6]]、[[prj-0001:pjr-g2cc-exec-events-per-task|PJR-G2CC]]、[[prj-0001:pjr-nkm7-record-layout-alignment|PJR-NKM7]]、[[prj-0001:pjr-4n8z-trials-and-archive-layout|PJR-4N8Z]]、[[prj-0001:pjr-0e58-unified-records-migration|PJR-0E58]]: 配置の規則と移行。
- [[prj-0001:pjr-8nwr-grade-result-path-repo-collision|PJR-8NWR]]、[[prj-0001:pjr-abbm-evidence-refs-quality|PJR-ABBM]]、[[prj-0001:pjr-y8p9-large-source-files-split|PJR-Y8P9]]: 本文の照合・根拠参照・分割の既存範囲。
