---
specdojo:
  id: prj-0001:pjr-kgzy-repo-docid-common-resolver
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-05T02:21:20Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T02:45:32Z"
  conclusion: "repo の識別・参照する版・読み書きの権限を返す共通の解決（src/shared/repo-ref.ts・repo-resolver.ts）を作り、カタログの base_path・path、evidence_refs、doc の索引と wikilink（index lookup・文書サイト）、exec の doc id の targets を同じ `<repo>`:`<path>` の規則に寄せた。宣言していないリポジトリ・範囲外・同名の id の曖昧さ・手元に無いリポジトリ（requireAvailable）を拒否し、単一リポジトリの構成の動きは変えない。実際のリポジトリと worktree を作る統合テストを足した。据え置き: 宣言したリポジトリの文書の grade の結果の参照、index replace。BEQ7 に残る判断: #symbol の区切り（最後の # で分けるか）"
  derived_from:
    - PJR-PEZN
---

# PJR-KGZY リポジトリと doc id の共通の解決を作る（PEZN の A）

## 1. 概要

カタログの対象・wikilink・evidence_refs・exec の対象が、宣言したリポジトリの文書とパスに同じ規則で解決するよう、repo の識別・参照する版・読み書きの権限を返す共通の解決を作る

## 2. 入力

- 利用者の判断（2026-12-05）: PEZN は調べの判断を受け入れて close し、移行の前の todo の案のうち A だけを先に起票する。担当は ARC、期限は 12/17
- PEZN の A: repo と doc id の共通解決（R01/R02/R04）。カタログ、wikilink、未作成対象が同じ repo/文書に解決する。同名 ID の曖昧さ、未宣言 repo、範囲外パスを拒否し、worktree と本体を混同しない。既存の単一リポジトリの構成も通る
- PEZN の判断: 閲覧専用の外部 URL 解決を exec の変更許可に流用すると別 checkout を誤って編集しうるため、repo の識別・参照する版・読み書きの権限を返す境界を先に定める
- PJR-BEQ7（open の decision）の推奨: 成果物カタログの `evidence_refs` の path で、個票・job の targets・paths と同じ `<repo>`:`<path>` を使えるようにする。この共通の解決と書き方をそろえる
- オーケストレーターの調べ（2026-12-05）: src/shared/specdojo-config.ts の resolveRepoQualifiedRef は宣言済み repo 名だけをパスの接頭辞として解釈する。src/docs/doc-index.ts の collectDocIndex はローカルの docs と同梱の型だけを集める。src/shared/catalog-paths.ts は `base_path` の先頭の / を今のリポジトリのルートと解釈する。src/catalog/build.ts の `evidence_refs` の存在の検査は specdojoRootDir() からだけ探す

## 3. 完了条件

- repo の識別（プロジェクトリポジトリ・`repos` で宣言したリポジトリ・`external_projects`）、参照する版（作業ツリーか、統合先か）、読み書きの権限（読むだけか、exec が変えてよいか）を返す共通の解決を作り、設計を個票の対応結果に書く。既存の `resolveRepoQualifiedRef` など、同じ役目の処理はこの解決に寄せる。
- 成果物カタログの `base_path`・対象の `path`、`evidence_refs` の `path`、doc の索引と wikilink、exec の `targets`・`paths` が、この解決を通して `<repo>:<path>`（と、決めた場合は repo で修飾した doc id）を同じ規則で解決する。`evidence_refs` の存在と re-export の検査は、宣言したリポジトリの中で行う。
- 同名の doc id が複数のリポジトリにあるときの曖昧さ、宣言していないリポジトリ、リポジトリの外へ出るパスを誤りとして拒否する。exec の worktree と本体の作業ツリーを混同しない（読むだけの参照で、別の checkout を変えない）。
- リポジトリが手元に無いとき（clone していない、パスが違う）の扱いを決め、理由を書く。
- 今の単一リポジトリの構成（prj-0001 を含む）の動きと出力は変えない。単体テストで、単一リポジトリ・宣言したリポジトリ・曖昧さ・範囲外・手元に無い場合を確かめる。複数のリポジトリを実際に作る試しは統合テストにする。
- PJR-BEQ7 の `<repo>:<path>`・`#symbol` の書き方と矛盾しないことを確かめ、BEQ7 の決定に要る点があれば個票の対応結果に書く。
- 利用者向けの文書（設定リファレンスの `repos` の節など）に、使える書き方と制限を書く。保護された設定を変える必要があれば、案を対応結果に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                                                 | 担当 | 状態 | メモ                                                                                                                                                                      |
| --- | -------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 共通の解決（`repo-ref.ts`・`repo-resolver.ts`）を作り、`resolveRepoQualifiedRef` を寄せる                            | ARC  | done | 設計は対応結果の「共通の解決の設計」                                                                                                                                      |
| 2   | カタログの `base_path`・`path`・`evidence_refs[].path` を共通の解決に通す                                            | ARC  | done | `catalog validate`・`catalog plan` の生成時の検証が project の `repos` を渡す                                                                                             |
| 3   | doc id の解決規則（`resolveDocIdAcrossRepos`）を作る                                                                 | ARC  | done | 曖昧さの拒否と project 優先を単体テストで確認                                                                                                                             |
| 4   | doc の索引・文書サイトの wikilink・exec の doc id の `targets` を `resolveDocIdAcrossRepos` に通す                   | ARC  | done | `src/docs/repo-doc-ids.ts` で宣言済みリポジトリの `docs/` の doc id を集め、`index lookup` と exec の変更範囲（`inferChangeScope`）が使う。文書サイトは同じ規則へ合わせた |
| 5   | `<repo>:` の解決済みパスをカタログの利用側（dashboard・trash・plans-core など）で実パスへ解決する                    | ARC  | done | `resolveCatalogFilePath` を plans-core・catalog/plan で使い、trash は拒否、dashboard はリンクにしない                                                                     |
| 6   | 複数のリポジトリを実際に作る統合テスト                                                                               | ARC  | done | `tests/src/shared/repo-resolver.integration.test.ts`（実 Git のリポジトリ 3 つと task worktree）                                                                          |
| 7   | 設定リファレンスの `repos` の節と `dct.schema.yaml` の `evidence_refs` の説明を更新する                              | ARC  | done | -                                                                                                                                                                         |
| 8   | 検証（`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run validate:schema`・`npm run -s lint:md`） | ARC  | open | executor の sandbox では親の検証を実行しない取り決めのため、親 runner の結果で確かめる。手元では `tsc`・`eslint`・関連の `vitest` を通した                                |

## 5. 対応結果

共通の解決を作り、カタログのパス・`evidence_refs`・doc id の索引と wikilink・exec の `targets` をこの解決に寄せた。作業内容の 8（親の検証）は親 runner の結果で確かめる。

### 5.1. 共通の解決の設計

- `src/shared/repo-ref.ts`（設定・ファイルに依存しない解析）
  - `parseRepoRef(value, repoNames, { pathOnly })`: 接頭辞が宣言済みのリポジトリ名なら `{ kind: "repo", repo, path }`、それ以外は `{ kind: "project", value }`。空・絶対・外へ出るパスは誤り。`pathOnly`（カタログのパス・`evidence_refs` など doc id を書かない場所）では、宣言していない `[a-z0-9-]` の接頭辞を誤りにする。
  - `resolveDocIdAcrossRepos(id, { project, repos })`: `<repo>:<id>` はそのリポジトリだけを引く。それ以外はプロジェクトの索引を先に引き、単一リポジトリの解決を変えない。プロジェクトに無く、2 つ以上の宣言済みリポジトリにある id は曖昧として誤りにする。
  - `specdojo-config.ts` の `resolveRepoQualifiedRef` は `parseRepoRef` へ委ねる薄い入口にした（exec の `productTargetPaths`・`authoring-sources` はそのまま同じ規則を使う）。
- `src/shared/repo-resolver.ts`（置き場・版・権限）
  - 返す値: `identity`（`project`・`repo`・`external`）、`revision`（`task-worktree`・`working-tree`）、`access`（`read`・`write`）、`root`、`path`、`absolutePath`、`available`。
  - 版: プロジェクトは linked worktree なら `task-worktree`。宣言済みリポジトリは、複数リポジトリの project worktree からは隣の task worktree（`task-worktree`）、それ以外は `repos[].path` の本体（`working-tree`）。`external_projects` は常に本体。
  - 権限: 読む参照は `write` に上がらない。`write` はプロジェクトと、本体からの実行、または複数リポジトリの project worktree から隣の task worktree への場合だけ許す。単一リポジトリの task worktree から宣言済みリポジトリへの `write` は本体を指すため拒否する。`external_projects` への `write` は常に拒否する。
  - 範囲: `relative` と、実在する場合は `realpath` で symlink を辿った結果の両方で、ルートの外へ出るパスを拒否する。
- 単一リポジトリの構成（prj-0001 を含む）は `repos` が空のため `parseRepoRef` が常に `project` を返し、カタログのパスに `:` が無いため、動きと出力は変わらない。

### 5.2. リポジトリが手元に無いときの扱い

- `resolveRepoLocation` は `available: false` を返し、ファイルを読む・確かめる操作は `requireAvailable` でリポジトリ名と解決先を示す誤りにする。`evidence_refs` では「パスが無い」と区別して報告する。
- 理由: 確かめられない参照を警告で通すと、実装を指さない根拠を見逃す。既存の `requireRepoRoot`（使う操作で止める）と同じ方針にそろえた。設定の読み込み（警告だけ）と、そのリポジトリを使わない操作は止めない。

### 5.3. PJR-BEQ7 との整合

- `<repo>:<path>` の書き方と解決規則は、個票・job の `targets`・`paths` と同じ `parseRepoRef` を通る。`dct.schema.yaml` の `evidence_refs[].path` の pattern は既に `:` を許すため、説明だけを更新した。
- BEQ7 の決定に要る点: `#symbol` は未対応で、今は `#` もパスの一部として扱う。`<repo>:<path>#<symbol>` を実装するときは、解決の前に最後の `#` で分けるか（`#` を含むファイル名を書けなくなる）を決める必要がある。照らした版のハッシュは `ResolvedRepoLocation.absolutePath`（`revision` が `working-tree` の本体）で取れば、task worktree と混同しない。

### 5.4. doc id の解決と利用側への適用

- `src/docs/repo-doc-ids.ts`: `collectRepoDocIndexes` が、手元にある宣言済みリポジトリの `docs/` を `collectDocIndexEntries`（同梱の型を除く）で集める。`resolveDocIdPath` は `resolveDocIdAcrossRepos` で解決し、プロジェクトの id はそのパス、宣言済みリポジトリの id は `<repo>:<path>` を返す。手元に無いリポジトリを `<repo>:<id>` で指すと `requireAvailable` の誤りにする。
- `src/shared/repo-resolver.ts` に `repoResolverContextForProject`（設定から project の `repos` を読む。project を選ばないときは全 project の `repos` を合わせ、同じ名前が別の `path` で宣言されていれば誤り）と `resolveCatalogFilePath`（`<repo>:<path>` を読む権限で解決し、手元に無ければ誤り）を足した。
- exec の `targets`: `inferChangeScope` は、プロジェクトの索引に無い doc id を宣言済みリポジトリで引き、`<repo>:<path>` を変更範囲として予約する。曖昧な id と手元に無いリポジトリは変更範囲を不明として扱い、別の checkout を推測しない。
- `index lookup`: プロジェクトの索引に無い id を同じ規則で引き、`<repo>:<path>` を返す（`--project` を追加）。`index replace` はプロジェクトの索引だけを使うまま据え置いた（展開した `<repo>:<path>` を Markdown リンクにできないため）。
- 文書サイトの wikilink（`packages/docs-site/.vitepress/product-repos.ts`）: project 優先と `<name>:<id>` の別名は CLI と同じ。違っていた「修飾しない同じ id が 2 つのリポジトリにあると先に出た方を使う」を、CLI と同じく曖昧として引かない（警告し、`<name>:<id>` だけ引ける）に合わせた。
- カタログの利用側: `exec/plans-core` の依存の未作成判定と `based_on` の読み取り、`catalog/plan` の data-flow 文書の存在の確認は `resolveCatalogFilePath` を通す。`deliverable trash` は宣言済みリポジトリの文書を拒否する（プロジェクトリポジトリから別の checkout を動かさないため）。dashboard は `<repo>:<path>` の文書を生成物からの相対リンクにせず、コード表記にする。
- 据え置き: `plans-core` の grade の評価結果（`gradeFindingsText`・`gradeResultRef`）は、宣言済みリポジトリの文書を「評価結果なし」として扱う。評価結果のサイドカーの置き場が未定のため、宣言済みリポジトリの文書の grade は別の項目で扱う。
- 統合テスト `tests/src/shared/repo-resolver.integration.test.ts`: 実 Git のプロジェクト・`app1`・`app2` と、複数リポジトリの task worktree・単一リポジトリの task worktree を作り、本体と task worktree の取り違えが無いこと、単一リポジトリの task worktree から本体への書き込みの拒否、未宣言・範囲外・手元に無いリポジトリ、doc id の曖昧さ、exec の `targets` の予約を確かめた。
- 保護された設定の変更は不要。

### 5.5. CHANGELOG に書く事項

- 区分: Added
  - 成果物カタログの `evidence_refs[].path`・`base_path`・`path` で、`targets`・`paths` と同じ `<repo>:<path>` を使えるようにした。`catalog validate` は宣言したリポジトリの中で存在と re-export を確かめ、宣言していないリポジトリ・リポジトリの外へ出るパス・手元に無いリポジトリを誤りにする。
  - `index lookup` と exec の doc id の `targets` が、`repos` で宣言したリポジトリの `docs/` の doc id を `<repo>:<path>` に解決するようにした。`<repo>:<id>` でリポジトリを選べ、修飾しない id が 2 つ以上のリポジトリにある場合は曖昧として誤りにする。
- 区分: Changed
  - 文書サイトは、修飾しない同じ doc id が 2 つ以上の取り込んだリポジトリにある場合、先に出た文書へ解決せず、曖昧として警告し `<name>:<id>` だけで引くようにした。

## 6. 関連ドキュメント

- 経緯: [[prj-0001:pjr-pezn-project-repo-split-survey|PJR-PEZN]]、[[prj-0001:pjr-beq7-doc-impl-staleness-detection|PJR-BEQ7]]
- 影響先: [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]
