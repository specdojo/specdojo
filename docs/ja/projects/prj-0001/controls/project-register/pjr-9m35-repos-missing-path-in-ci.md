---
specdojo:
  id: prj-0001:pjr-9m35-repos-missing-path-in-ci
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T03:35:11Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-29T21:04:27Z"
  conclusion: 置き場の無い repos を設定の読み込みでは警告にとどめ、そのリポジトリを使う操作でだけ名前と解決先の分かるエラーにした
---

# PJR-9M35 CI で project の repos の置き場がないと、設定の読み込みで exec validate が止まる

## 1. 課題内容

prj-0002 の repos（../specdojo-lp・../specdojo-assets）が CI に無く、設定の検証で Check execution record layout が prj-0002 の develop で毎回失敗する

## 2. 入力

- 由来: prj-0002 のオーケストレーターの対応中に見つけた（2026-11-29）。prj-0001 の同期の設定が prj-0002 を知らないため --from は使えない。
- GitHub の Check execution record layout（exec validate --project prj-0001 --records-only）が、project/prj-0002/develop への push で 2026-11-24 から 8 回すべて失敗している。project/prj-0001/develop では通っている。
- エラーは src/shared/specdojo-config.ts の repos の検証で出る: projects.prj-0002.repos[0].path "../specdojo-lp" does not exist、projects.prj-0002.repos[1].path "../specdojo-assets" does not exist（job 141200207107、commit 6402d586fc）。
- `external_projects` の置き場がない場合の同種の問題は PJR-PS0R で、置き場がないことは警告にとどめ使うときだけエラーにする案 B で直した。repos は PS0R の範囲に入っていない。
- 直し方（対象の project だけ確かめる、--records-only では確かめない、PS0R と同じく警告にする、workflow で必要なリポジトリを checkout する、など）は prj-0001 で決める。

## 3. 影響範囲

| 観点         | 影響                                                                           |
| ------------ | ------------------------------------------------------------------------------ |
| スコープ     | 設定読み込み、プロダクトの実パス解決・統合前検査、回帰テスト、設定リファレンス |
| スケジュール | CI の記録検査がプロダクトリポジトリの checkout に依存しなくなる                |
| コスト       | CI への追加 checkout は不要                                                    |
| 品質         | 未配置と不正な設定を分け、利用時には解決先を示して停止する                     |
| 関係者       | 複数リポジトリを宣言する project の利用者と CI 運用者                          |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `src/shared/specdojo-config.ts` の `repos` の検証が、置き場の無い `repos[].path` を設定の読み込みでエラーにする。CI にはプロダクトリポジトリが無いため、`exec validate --records-only` が prj-0002 の develop で毎回止まる                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 対応策   | `external_projects` を直した PJR-PS0R の案 B と同じく、置き場の無い `repos` は設定の読み込みでは警告にとどめ、そのリポジトリを使う操作（exec の worktree の準備・統合・`targets` の解決など）でだけエラーにする。PJR-WVWZ の主の作業ツリーからの解決は変えない                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 完了条件 | 置き場の無い `repos` を持つ設定で `exec validate --records-only` が通ること、そのリポジトリを使う操作では今までどおり置き場の分かるエラーで止まることを、単体テストまたは統合テストで確かめる。設定リファレンスの `repos` のキーの記述を直す。保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えず、変更が要る場合は案を個票の対応結果と報告の `handoff` に書く。作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く |

## 5. 対応結果

### 5.1. 実施内容と判断

- `validateProjectRepos` は未配置を許容し、空・絶対パス・実在するファイルの指定などの誤りは引き続きエラーにする。`loadConfig` は共有設定とローカル設定の合成・検証後に、project ID・宣言の位置・リポジトリ名・設定のパス・解決先を警告する。
- 警告は標準エラーへ出し、同じ宣言と解決先についてプロセス内で 1 回に抑える。PJR-PS0R とそろえ、コマンドの標準出力を保ち、設定の再読み込みによる重複を避ける判断とした。
- `requireRepoRoot` を追加し、`<repo>:<path>` の実パス解決と authoring source の展開時に未配置をエラーにする。worktree 準備の既存の存在検査を維持し、統合前検査にも元の checkout の不足を解決先付きで返す検査を加えた。
- `resolveRepoRoot` の解決規則は変更していない。PJR-WVWZ の主 worktree 基準と、多リポジトリ task worktree の兄弟ディレクトリ基準を維持する。設定を眺めるだけの操作でも停止させないため、存在検査は実パスを利用する入口に置いた。
- 設定リファレンスの `repos` を更新した。保護された設定の変更は不要。

### 5.2. 回帰検証

- 設定テストを更新し、複数 project の未配置 repos の読み込み、警告の重複抑止、ローカル上書き・追加、形の誤りの拒否、linked worktree での警告と利用時エラーを検証対象にした。既存の多リポジトリ task worktree のテストも維持した。
- `exec validate --project test --records-only` のテストでは、対象 project と別 project の repos がともに未配置でも正常な記録は通り、result の欠落は引き続きエラーになることを検証する。
- プロダクトの実パス・authoring source の解決、worktree 準備、統合前検査について、未配置時に名前・解決先の分かるエラーを返す回帰テストを追加した。
- 変更ファイルの Prettier 整形、`npm run validate:history-links`、`node --import tsx tools/catalog-validate-if-configured.mjs`、`node --import tsx src/specdojo.ts register build --project prj-0001`、`git diff --check` は成功した。カタログ検査には既存の未配置文書・再エクスポート参照などの警告があるが、エラーはない。
- `typecheck`・`lint:ts`・`test:unit`・`test:integration` と Markdown などの親検証は、pipeline の指示に従い executor 内では実行せず、親 runner が実行して evidence に追記する。

### 5.3. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: `repos` の置き場がないときは設定読み込みを警告にとどめ、CI の `exec validate --records-only` など、そのリポジトリを使わない操作を実行できるようにした。利用時にはリポジトリと解決先を示して停止する。

## 6. 関連ドキュメント

- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]
- [[prj-0001:pjr-ps0r-external-project-missing-path|PJR-PS0R 外部 project の未配置対応]]
- [[prj-0001:pjr-wvwz-sync-worktree-repos-path|PJR-WVWZ linked worktree の repos 解決]]
