---
specdojo:
  id: prj-0001:pjr-pezn-project-repo-split-survey
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T13:53:20Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-05T02:21:12Z"
  conclusion: 記録をプロジェクトリポジトリへ分けたときに壊れるものを R01〜R24 の表（今の扱い・要る変更・難しさ・v0.20.0 の前に要るか）にまとめ、移す手順の案と移行の前の todo の案 A〜H を書いた。executor が採った判断（配布版の CLI と core の参照、共通の解決を先に直す、古い履歴は書き換えない、独立サイトは後回し）を受け入れる。todo はまず A（リポジトリと doc id の共通の解決）だけを起票し、B〜G は A の結果を見て起票する
---

# PJR-PEZN 記録をプロジェクトリポジトリへ分けたときに壊れるものを洗い出す

## 1. 概要

prj-0001 の登録簿・実行記録・定義の文書を記録用のプロジェクトリポジトリへ分ける前に、別のリポジトリの doc id の参照などで壊れるものと要る実装を洗い出す。

## 2. 入力

- git の履歴の汚れのほとんどは prj-0001 の記帳と実行記録の commit である（直近 2,000 件のうち約 1,960 件、2026-12-01 の調べ）。
- 置き場は全体概要ガイドの考え方どおり、プロジェクトドキュメントをすべてプロジェクトリポジトリへ移す案とする。移す時機は普及の目標の v0.20.0 の前（2026-12-01 の利用者の判断）。
- v0.12.0 には入れず後回しにする（2026-12-02 の利用者の判断）

## 3. 完了条件

- prj-0001 の登録簿・実行記録・schedule・成果物カタログ・project の定義の文書（`docs/ja/projects/prj-0001` の全部）を、記録用のプロジェクトリポジトリへ分けたときに、壊れるものと要る実装を洗い出す。コードと文書は変えない調査とする。
- 少なくとも次を調べる。別のリポジトリの文書を doc id で参照すること（wikilink、成果物カタログの対象、schedule の track、grade の対象、型の参照）、`repos` と外部の project の設定、exec の worktree と統合、登録簿の専用ブランチ、CI と lefthook、文書サイトの生成、npm の配布物に入るもの、commit のハッシュに頼る記録。
- 洗い出した項目ごとに、今の実装の扱い（ドキュメント構成ガイドの「現行実装の境界」）、要る変更、難しさ、v0.20.0 の前に要るかを、個票の対応結果に表で書く。
- 移す手順の案（順番、移す範囲、古い履歴の扱い）と、移す前に必要な todo の案を書く。todo の起票はしない。
- 判断の前提: 置き場は全体概要ガイドの考え方どおり、プロジェクトドキュメントをすべてプロジェクトリポジトリへ移す案（案 1）とする。`prj-overview` などの改変の履歴が記帳に埋もれる点は、文書ごとの履歴を出すコマンドで解く（2026-12-01 の利用者の判断）。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（調査のため「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                                           |
| --- | ---------------------------- | ---- | ---- | -------------------------------------------------------------- |
| 1   | 設計の境界と移動対象を確認   | DEV  | done | 全体概要・構成・移行ガイドと設定、追跡ファイルの配置を照合した |
| 2   | 参照・実行・配布の影響を調査 | DEV  | done | 5.2 の各表に現行実装、必要な変更、難しさ、期限を記載した       |
| 3   | 移行順序と先行 todo 案を整理 | DEV  | done | 5.3〜5.5 に判断と検収条件を記載した。起票はしていない          |

## 5. 対応結果

### 5.1. 調査の前提と結論

調査基点は `b852b2489f`。個票の記録欄だけを更新した。コード、設計・ガイド本文、設定、CHANGELOG、実行 result は変更していない。以下はソースを読んだ調査であり、分離後の実環境の動作保証ではない。

案 1 を採用し、`docs/ja/projects/prj-0001/` 全体を新しいプロジェクトリポジトリへ移す。project ID、doc id、ディレクトリの相対配置を維持する。プロダクトの `src/`・`tests/`・`docs/ja/product/`・`docs/ja/specdojo/`・`docs/specdojo/`・`templates/`・`archive/` は本体に残す。本体を新側の `repos` に `core` のような名前で宣言する案とする。`specdojo:` は型の authority として既に使うため、リポジトリ名との混同を避ける。

`git ls-files docs/ja/projects/prj-0001` で数えた追跡対象は 25,093 ファイル。内訳はカタログ 28、project 定義 8、project 管理 11、controls 2,800、execution 22,173、jobs 10、routines 12、schedule 50、timeline 1。`generated/`・doc index・依存などの非追跡物は新側で再生成する。将来の切替時は件数と内容を再照合する。

[[specdojo:docs-structure-guide|ドキュメント構成ガイド]] 10.4 のとおり、複数リポジトリの編集・worktree・commit・統合は既にある。しかし doc id、カタログの配置、schedule からの対象解決は単一 Unit を前提とする。**配置の移動だけでは足りず、プロダクト文書と開発中の型の解決を先に実装する必要がある。** 文書サイトの外部リンクと、明示パスによる外部文書の grade は部分的に実装済みなので、それらまで未対応とは扱わない。

### 5.2. 壊れるものと必要な変更

難しさは、低＝既存機能の設定・配置、中＝複数の呼出元や運用の変更、高＝ID・権限・対象・履歴の境界をまたぐ実装と回帰検証。「前」は v0.20.0 前かつ実際の移行前に必要、「後可」は限定した運用で先送りできる項目。表のコードパス・関数名は調査基点の根拠である。

#### 5.2.1. 文書 ID・カタログ・schedule・grade

| No  | 対象                         | 現行実装の扱い・分離時の影響（根拠）                                                                                                                                                                                                                                                                                   | 必要な変更・運用                                                                                                                                                                                                                                                                          | 難しさ | v0.20.0 前       |
| --- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------------- |
| R01 | doc index と wikilink        | `src/docs/doc-index.ts` の `collectDocIndex` はローカル docs と同梱 Kata を収集し、`repos`・外部 project の索引は合成しない。新側から本体のプロダクト ID、本体から移動した `prj-0001:` ID が引けなくなる。`index lookup`・`replace` と plan の参考資料にも波及する                                                     | repo と文書 ID を分けた共通の解決結果を導入し、参照元・言語・同名 ID の衝突・実在を検証する。閲覧の URL と agent のファイルパスを別に返し、worktree では本体 checkout でなく対象 worktree に向ける                                                                                        | 高     | 前               |
| R02 | カタログの対象・依存         | `src/shared/catalog-paths.ts` は `base_path` の先頭 `/` を現在の repo root と解釈する。28 ファイルには product と Kata の配置が混在し、例として `dct-data-flow.yaml` は `/docs/ja/product/...`、`dct-kata.yaml` は `/docs/ja/specdojo` を指す。`validateBasedOn` の ID 集合もローカル中心                              | カタログに対象 repo を表す互換的な宣言を設け、階層の `base_path`・絶対配置・`path`・未作成成果物・archive を同じ resolver で解く。`local_id` と `depends_on` は維持し、`based_on` 検証・生成リンク・実在確認も同じ集合を使う。単に `../core` を書く方式は worktree で不安定なため採らない | 高     | 前               |
| R03 | schedule の track と生成対象 | `src/schedule/build.ts` は strategy の catalog path を現在の repo から解決する。track/strategy 自体は移動範囲に含まれるので、`track` 名だけでは壊れない。一方 `src/exec/plans-core.ts` の `targetDocIdsForScheduledTask` はカタログ配置から doc id を作り、外部 product/sample の対象・参考資料・commit scope がずれる | カタログから repo を継承し、plan/result の `targets` に既存の `<repo>:<path>` 形式を出力できるようにする。doc id は文書の識別用に保持する。`target_local_ids`、複数成果物、未作成成果物、型の編集範囲、review を一貫して展開する                                                          | 高     | 前               |
| R04 | exec の doc id とパス        | `src/shared/specdojo-config.ts` の `resolveRepoQualifiedRef` は宣言済み repo 名だけをパス接頭辞と解釈する。`src/exec/worktree-ops-commit.ts` は product のパスを別処理し、doc id は project 側の index/catalog で解く。`repos` の追加だけでは既存の外部 doc id を product の commit 対象にできない                     | register の既存 `targets`、schedule の自動生成、evidence の対象充足、commit 許可範囲、grade finding 展開（`plans-storage.ts`）を R01〜R03 の解決先へそろえる。未解決・曖昧・repo 外へ出る指定は停止する                                                                                   | 高     | 前               |
| R05 | grade の明示対象と自動探索   | `src/grade/targets.ts` の `resolveSafeMarkdownPath` は `repos` 内の Markdown/YAML を許し、`src/shared/grade-result.ts` は `execution/grade/results/<repo>/<doc-id>.yaml` へ保存できる。一方 `loadDeliverableCatalog` は現在の repo にパスを解決し、存在しない外部文書を探索集合から落とす                              | 明示 `--path` と repo 別サイドカー保存を再利用する。カタログ探索、完了条件、比較元・依存の hash、grade の参照例と plan の資料を repo 対応にする。外部対象が静かに 0 件になる回帰を防ぐ                                                                                                    | 高     | 前               |
| R06 | grade 記録の移設             | 既存サイドカーは移動対象だが、本体文書向けの結果は従来 repo 別サブディレクトリにない。`gradeResultPathForDocument` の新しい保存先と、保存済み `path`・`source_hashes` が合わず、旧結果が未評価・古い評価として扱われうる                                                                                               | ID と本文 hash を照合して最新サイドカー・criteria 詳細の配置を移すか、新しい場所で再評価する。過去 run は改稿せず保存する。未評価と現在品質の区別を検収する。hash 一致だけで比較元まで有効とは判断しない                                                                                  | 中     | 前               |
| R07 | 配布済みの型の参照           | `src/shared/template-resolution.ts` はローカル優先・npm 同梱へフォールバックし、`collectDocIndex` は同梱の rulebook/standard/recipe/sample/template の `specdojo:` ID を取り込む。一般の利用 project は版固定で参照可能                                                                                                | 新側の CLI/Kata を lockfile で固定し、`kata show`・plan の参照を確認する。型を新 repo に重複コピーしない。ローカル優先という既存の動作は維持する                                                                                                                                          | 低     | 前（設定・確認） |
| R08 | 開発中の型の編集・評価       | prj-0001 は型の開発元でもある。R07 の npm 版は本体の未公開の型を指さない。`src/grade/target-discovery.ts` は通常の Kata 自動探索をローカル `docs/ja/specdojo/` に限り、同梱型を評価しない。カタログ `dct-kata` の sample も新側にはない                                                                                | prj-0001 用に宣言済み `core` の作業版を参照・編集・評価する経路を設ける。共通規約・rulebook・recipe・sample・template・standard の参照を同じ作業版にそろえ、npm 版と混在させない。npm の `node_modules` を編集先にしない                                                                  | 高     | 前               |

#### 5.2.2. 設定・実行・同期

| No  | 対象                                | 現行実装の扱い・分離時の影響（根拠）                                                                                                                                                                                                                              | 必要な変更・運用                                                                                                                                                                                                                                                      | 難しさ | v0.20.0 前           |
| --- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------- |
| R09 | `repos`・外部 project・ローカル設定 | 現在の prj-0001 は `repos` がなく、`external_projects.prj-0002` と `sync.enabled` がある。`repos` は編集と統合、`external_projects` は外部起票などの別の役割。ローカル上書きは `src/shared/local-config.ts`、linked worktree の解決は `specdojo-config.ts` が扱う | 新側に prj-0001 と `repos: core`、両 repo の統合先を宣言する。本体側はローカル prj-0001 を外して新側を外部 project とし、prj-0002 側から prj-0001 への経路も切り替える。同じ ID のローカル project と外部 alias は重複させない。各ホストの相対配置は local 設定で補う | 中     | 前（保護設定）       |
| R10 | 名簿・実行既定値・運用メモ          | project の名簿・役割・観点・playbook は移動範囲内。agent 名簿、exec defaults、index の `nested_id_files`、provider 定義はルート設定にあり、project のコピーだけでは不足する                                                                                       | 新側へ必要な設定・agent/skill・検査設定を選んで配置する。provider の起動コマンド、ルート基準のパス、`where playbook`、観点のネスト ID、container/WSL の配置を確認する。本体専用の build・release 手順は `core` を実行先にする                                         | 中     | 前（保護設定）       |
| R11 | worktree・統合・失敗後の再開        | `src/exec/task-repos.ts`・`repo-integration.ts` は `<task>/project` と `<task>/core` を作り、product を先、project を最後に統合する。リポジトリ別状態から再開できるが、分散トランザクションではなく途中で product だけ統合される場合がある                        | 新側からの既存複数 repo runner を使う。未統合・waiting run を元側で完了してから移す。旧 run のパス・checkpoint を新側の実行に転用しない。片側統合後の再開、保護設定、変更なしの product も実地確認する                                                                | 中     | 前（結合確認）       |
| R12 | agent の外部書込み                  | `docs-structure-guide` 10.4 は exec の opencode の外部書込みを対象外としているが、現在の `src/exec/task-repos.ts` の `withAgentExtraRoots` は `OPENCODE_CONFIG_CONTENT` を agent ごとに組み立てる実装を持つ。ガイドとソースの境界説明がずれている                 | ガイドだけで未対応と断定しない。採用 provider で `core` worktree だけが書け、review の変更を検出できることを確認し、その結果でガイドを整える。provider を変えて黙って回避しない                                                                                       | 中     | 前（検証・文書整合） |
| R13 | 親検証・依存の導入                  | 現在の `.specdojo/exec-defaults.yaml` は本体の npm scripts を project で実行する設定。新側へそのまま写すと typecheck/test/lint が無い、または別対象を調べる。`repos` の setup は lockfile ごとの依存導入に対応する                                                | 文書検査は新側、実装・型・配布の検査は `{ id, repo: core }` へ割り当てる。変更パスの絞込み、スクリプトの適用判定、hook の重複省略、CLI のビルド鮮度を含めて検収する                                                                                                   | 中     | 前（保護設定）       |
| R14 | 登録簿・exec event の専用ブランチ   | `sync.enabled` の専用ブランチは `project/prj-0001/sync/register` と `.../sync/exec-events`。`src/shared/register-branch.ts` の同期は repo の refs・remote・worktree に依存し、project ディレクトリをコピーしても移らない                                          | 切出し前に両専用ブランチを取り込み、新 remote の統合先を用意して `register branch-push --dry-run` から初期化する。旧同期への書込みを止め、件数・event ID と新規起票・状態遷移の同期を確認する。legacy `register_sync` の branch が残る場合も別途確認する              | 中     | 前（運用）           |
| R15 | 外部からの起票と状態遷移            | `src/register/external-project.ts` は相手 CLI へ `register add --commit` を委譲する。`cross-project.ts` は外部 project の close 等を拒否する。既存の `derived_from`・`Refs:` の修飾 ID は場所を含まない                                                           | 新側を唯一の記帳先にする。起票経路は相互設定と dry-run で確認し、close/reopen は新側で実行する。ID を改番せず、参照先の存在確認とリンクの経路を更新する                                                                                                               | 低     | 前（設定・確認）     |
| R16 | routine・Job の command             | 移す jobs/routines 自体のパスは維持できるが、`job-grade-kata.yaml`・`job-grade-deliverable.yaml` は `npm run build` を cwd で実行し、Kata の選択は `docs/ja/specdojo/` 始まりで絞る。`job-nightly-integration-tests` は本体のテスト起動を前提にする               | 定期起動の cwd と本体向け command・対象パスを repo 対応にし、R08 の作業版を選ぶ。enabled routine を旧側で停止し、新側で no-op・対象あり・失敗の各経路を確認後に再開する                                                                                               | 中     | 前                   |

#### 5.2.3. CI・文書サイト・配布・履歴

| No  | 対象                                 | 現行実装の扱い・分離時の影響（根拠）                                                                                                                                                                                                                                     | 必要な変更・運用                                                                                                                                                                                                                                    | 難しさ | v0.20.0 前                            |
| --- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------- |
| R17 | lefthook・CI・実文書依存のテスト     | `lefthook.yml` は本体の `src/specdojo.ts`・`tools/`・`packages/docs-lint` を起動する。`check-run-record-layout.yml` はローカル prj-0001 を指定する。`tests/docs/specdojo/schemas/job-schema.test.ts` は移す実際の Job 2 件を直接読む                                     | 新側へ配布 CLI を使う hook と記録検査を配置し、本体ではコード・型・schema を検査する。Job の実例を読むテストは固定 fixture にするか、新側の結合検査へ移す。push guard・秘密情報検査・専用ブランチ検査も担当 repo を決め、検査対象を空にして通さない | 中     | 前（保護設定を含む）                  |
| R18 | 本体サイトから project への wikilink | `packages/docs-site/.vitepress/external-links.ts` は `external_projects` の `project_id` 接頭辞の ID を相手 index と `source_url` で URL 化できる。相手 index がない場合の fallback は project 配下の Markdown だけ。相手未 checkout・未解決は警告で、build は停止しない | 本体に新側の宣言と `source_url` を設定し、CI で相手を checkout・index を生成する。YAML・生成された登録簿・実行記録も実在確認する。リンク警告を確認項目に含め、build 成功だけを合格にしない                                                          | 中     | 前（既存機能を利用）                  |
| R19 | サイトの入口・公開ブランチ           | `packages/docs-site/.vitepress/config.mts` の project ナビは prj-0001 の概要への固定リンクを持ち、ディレクトリがなくても既定リンクを返す。`deploy.yml` は同じ origin の prj-0002 branch を重ね、prj-0001 の統合 branch を作る処理を持つ                                  | 新側は GitHub の文書 URL を当面の公開先とし、本体ナビをそこへ向ける。stable/next の双方で checkout 元・参照 revision・prj-0002 の相互参照を整理する。過去タグの再現用 checkout を将来の新構成で上書きしない                                         | 中     | 前                                    |
| R20 | 新側サイトで product を見る場合      | `packages/docs-site/.vitepress/product-repos.ts` は `repos` の `docs/ja/product` を閲覧用ツリーへ取り込み、サイト専用の ID 表を補う。CLI の index/catalog 対応の代用にはならず、Kata の本体作業版もこの取り込みの対象ではない                                            | 新側を独立サイトとして公開する場合に再利用し、repo 間 ID 衝突と相対リンクを確認する。当面は新側文書を GitHub で閲覧するため独立サイトの構築は移行の必須条件にしない                                                                                 | 低〜中 | 後可                                  |
| R21 | npm 配布物・同梱資源                 | `package.json` の `files` は `dist`・型・schema・templates 等を含み、`docs/ja/projects` を含めない。project 全体の移動で配布用 Kata や schema まで移すと利用者側の解決が壊れる                                                                                           | 配布用ファイルは本体に残す。切替後の tarball の収録一覧と、空 repo での導入・型参照・register を確認する。新側の記録や設定を npm に含める実装は不要                                                                                                 | 低     | 前（確認）                            |
| R22 | 旧 commit SHA と実行 checkpoint      | `git subtree split` は SHA を変える。過去の pipeline/trial/post-integration 記録、ログ、result の commit snapshot は旧 object と旧 repo を前提にする。`src/exec/trial-commands.ts` は `base_commit` を worktree の開始点に使う                                           | 元 repo と元 refs を参照可能なまま保持し、移行記録に元 repo/revision・切出し先 revision・対象 tree を残す。旧 SHA を新 SHA と読み替えず、旧 run は参照専用とする。全件 SHA 対応表は作らず、必要な監査対象だけ元履歴を引く                           | 中     | 前（運用）                            |
| R23 | Job の revision/checkpoint           | `job-translate-updated-docs.yaml` は `from_checkpoint: revision`、`resolve: git_head`、`git_revision: true` を使い、`src/job/job.ts` は cwd の Git で解決する。旧 SHA が新 repo にない場合は入力で失敗し、新しい project HEAD では本体の翻訳差分を取れない               | 翻訳等の本体差分を扱う Job は repo と revision の組を明示する方式へ改める。旧 checkpoint をそのまま再開せず、移行時の本体 revision を起点に新しい checkpoint を作り、未処理差分を照合する                                                           | 中     | 前                                    |
| R24 | 登録簿と文書別の履歴                 | `src/register/history.ts` は event と `git log` を併用する。event と ID は移せるが元の Git 履歴とは同一でない。`src/docs/index-command.ts` の `index history` と `doc-history.ts` は既に `git log --follow` と記帳 commit の除外に対応している                           | `prj-overview` の履歴確認は新側の `index history prj-0001:prj-overview` を使う。subtree の抽出・再配置後も改名をたどれるか検収し、切出し前との不足は元 repo を参照する。文書別履歴コマンドの新設は不要                                              | 低     | 前（検収）。repo 横断の一体表示は後可 |

### 5.3. 採った判断と理由

- 新側の CLI は固定した配布版を使い、開発中の型を扱う処理は宣言済み `core` の worktree を参照する案とした。prj-0001 は SpecDojo 自身を開発するため、一般の移行ガイドの「npm 同梱 Kata だけを参照する」構成では開発中の型を整備できない。新旧 CLI の版は、その処理に必要な機能が入った版にそろえる。
- R01〜R08 は共通 resolver から順に直す。閲覧専用の外部 URL 解決を exec の変更許可に流用すると、別 checkout を誤って編集しうるため、repo の識別・参照する版・読み書きの権限を返す境界を先に定める。既存の裸 ID、project 修飾 ID、型 authority、repo 名を互いに読み替えない。
- 新側で project の全記録を保持し、本体側の古い共有履歴は書き換えない。目的は切替後の記帳 commit の分離であり、既存の約 1,960/2,000 件の履歴を削除することではない。移行前の実行は元側で終え、未完了の run を跨いで再開する機能は作らない。
- SHA の全面書換えと全件対応表は見送る。旧 result の意味を保つため元 repo を証跡の参照先とし、恒久キーは `prj-0001:PJR-...` と repo 名で追跡する。最新の grade サイドカーと稼働用 checkpoint だけは、現在の処理に必要なので別に移設・初期化する。
- 新側の独立した文書サイトと repo 横断履歴の一体表示は後回しにできる。移行直後は GitHub の文書と既存 `index history` で閲覧を確保する。本体サイトのリンク切れ対応は先送りしない。

### 5.4. 移す手順の案

1. R01〜R08 の機能、R16/R23 の Job、R17〜R19 の検査・公開設定を別 todo で準備し、二つの試験 repo で結合確認する。実際の repo 名・remote・統合 branch・CLI の固定版を移行記録へ確定する。以下は移行時の案であり、この調査では実行していない。
2. 定期起動と新しい実行・起票を停止する。waiting/実行中 run、schedule の doing、未統合 worktree、product 側の保持 branch を解決し、両同期 branch を統合先へ取り込む。`project move prj-0001 --check` の結果に加え、同コマンドが調べない専用 branch の取り込みを確認する。
3. 元 repo の revision を保存し、[[specdojo:project-move-guide|プロジェクト移行ガイド]] に沿って `docs/ja/projects/prj-0001` の履歴を subtree で切り出す。新 repo で同じ相対配置へ戻し、元/新の対象 tree hash、追跡ファイルの件数と内容、文書/event ID を照合する。履歴を一切持たない単純コピーは採らない。元の共有 branch の履歴は保持する。
4. 新側へ R09/R10/R13/R17 の設定を配置し、`core`・prj-0002・外部起票元の経路を更新する。project 定義、catalog、schedule、register、jobs/routines、execution、timeline は一括して移す。非追跡の生成物・索引・依存は再生成し、稼働中の lock・worktree はコピーしない。grade の最新保存先を移設し、Job の checkpoint を本体 revision から初期化する。
5. 新 remote の統合先を用意して同期 branch を初期化する。全件の inventory を照合した上で、catalog/ID/型の解決、schedule plan、grade の対象列挙、register の記帳、文書履歴、両 repo の編集・検証・統合・失敗からの再開を確認する。本体を変更しない記帳だけの実行で、本体側に commit が増えないことも確認する。課金や agent 起動を伴う検証は移行担当が実施する。
6. 本体サイトの stable/next と配布 tarball を検収した後、元の project の追跡ファイルと設定を通常の変更として外し、元同期・定期起動を停止したまま新側だけを稼働させる。push は登録簿同期以外はその時点の承認手順に従う。失敗時は両側を停止し、新側の増分を保全してから削除・設定変更を revert し、照合後に唯一の記帳先を元へ戻す。

### 5.5. 移行前に必要な todo の案

次は起票案であり、登録簿の追加・状態遷移はしていない。A〜G は v0.20.0 前に必要。H は移行後でもよい。

| 案  | 範囲・依存                                                | 完了判定の要点                                                                                                                                                                              |
| --- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A   | repo と doc id の共通解決（R01/R02/R04）                  | カタログ、wikilink、未作成対象が同じ repo/文書に解決する。同名 ID の曖昧さ、未宣言 repo、範囲外パスを拒否し、worktree と本体を混同しない。既存単一 repo も通る                              |
| B   | 外部成果物の schedule/exec/grade（R03〜R06、A の後）      | 本体 product と新側 project の両方で catalog の完了条件を評価でき、plan の対象、finding、evidence、commit scope、最新 grade の保存先が一致する。探索対象 0 件を誤って成功としない           |
| C   | 本体作業版 Kata の参照・編集・評価（R07/R08/R12、A の後） | 未公開の型変更が plan と grade に反映され、npm 同梱版を編集しない。採用 provider で許可範囲を確認し、構成ガイドの境界と実装を一致させる                                                     |
| D   | 分離後の Job/routine と revision（R16/R23、B/C の後）     | 型・成果物の定期 grade、翻訳差分、本体テストが正しい repo を調べる。旧 checkpoint からの未処理分を欠落させず、新側だけで再開する                                                            |
| E   | 設定・同期・hook・CI の分担（R09〜R15/R17、A〜D と結合）  | 保護設定の変更案を承認後に反映し、外部起票、記帳同期、検査の実行先、実文書依存テストを二つの repo で検収する。片側統合後の再開と記帳だけの実行も通す                                        |
| F   | 公開サイトと配布の移行対応（R18/R19/R21、A/E の後）       | stable/next の入口・wikilink・相対リンク・YAML・実行記録の URL を確認し、相手 checkout のない警告も検出する。tarball が型/schema を含み、project 記録を含まない。空 repo で参照・記帳が通る |
| G   | prj-0001 全体の実移行（R06/R14/R22〜R24、A〜F の後）      | 5.4 の停止・tree/ID/event 照合・履歴保持・最新評価と checkpoint の切替・新側での実行・旧側停止・戻し方を記録する。移行後に記帳 commit が本体に入らない                                      |
| H   | 独立サイト・横断履歴表示（R20/R24、G の後で可）           | 必要になった時点で公開範囲と履歴の探索方法を決める。元 repo と SHA の対応を推測しない                                                                                                       |

実際の保護設定の差分は E/F/G で具体化し、利用者の承認を経て反映する。本調査では `.specdojo/`、agent/skill 定義、`package.json`、hook、workflow を変更していない。移行そのもの、agent を起動する試験、公開・push は後続作業である。

### 5.6. CHANGELOG に書く事項

なし（調査のみ）。

## 6. 関連ドキュメント

- [[specdojo:specdojo-overview-guide|全体概要ガイド]] — Unit と文書の置き場。
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]] — 10.4 の現行境界、複数 repo の統合とトレース。
- [[specdojo:specdojo-config-reference|設定リファレンス]] — `repos`、外部 project、親検証の実行先。
- [[specdojo:project-move-guide|プロジェクト移行ガイド]] — 履歴の切出し、設定・同期の移行。
- [[specdojo:review-guide|レビューガイド]] — grade のサイドカーと hash による現在品質の判定。
- [[prj-0001:pm-orchestrator-playbook|オーケストレーター運用メモ]] — 本体の起動方法、統合後検証、保護設定と同期の運用。
- [[cpd-specdojo-cli|SpecDojo CLI コンポーネント図]] — 参照・実行管理の責務境界。
- [[prj-0001:dct-kata|実践の型の成果物カタログ]]、[[prj-0001:dct-data-flow|データフローの成果物カタログ]] — repo root を前提とする配置の実例。
