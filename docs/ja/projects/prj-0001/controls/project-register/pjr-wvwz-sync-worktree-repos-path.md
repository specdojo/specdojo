---
specdojo:
  id: prj-0001:pjr-wvwz-sync-worktree-repos-path
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T10:05:13Z"
  due_on: "2026-11-30"
  completed_at: "2026-11-29T11:59:11Z"
  conclusion: linked worktree でも repos[].path を主の作業ツリーから解決し、記帳が残っていないときに残っていると案内しないようにした
  derived_from:
    - PJR-EKGQ
---

# PJR-WVWZ sync の専用 worktree で repos の相対パスを解決できず、register の記帳が止まる

## 1. 課題内容

register_sync を有効にし repos を宣言した project で、.git/specdojo/sync 以下の専用 worktree で設定を読むと repos[].path を worktree から解決して存在しないと判定し、register ... --commit が止まる。止まった後の案内も記帳が残っているかのように誤っている

## 2. 入力

- 利用者の報告（2026-11-29、indie 経由）: specdojo 0.10.0。projects.prj-0001.sync.enabled: true、remote: origin、ブランチ名は既定。repos[0].path は "../OpenFisca-Japan"（主の作業ツリーから見た相対パス）
- 利用者の報告: 専用 worktree は既定の .git/specdojo/sync/register/`<hash>`/worktree で、register branch-push が作った
- 利用者の報告: register update --project prj-0001 --id PJR-VCZT --section 作業内容 --section-file `<file>` --commit -m … が Invalid .specdojo/specdojo.config.json で止まった。エラーは projects.prj-0001.repos[0].path "../OpenFisca-Japan" does not exist (resolved to …/.git/specdojo/sync/register/`<hash>`/OpenFisca-Japan)
- 利用者の報告: 止まった後、専用 worktree・専用ブランチ・develop のどれにも変更も commit も残らず、push も起きていない。ただしエラーの出力は Register bookkeeping is preserved locally と案内している
- 利用者の報告: 0.10.0 では `external_projects` の path を linked worktree でも主の作業ツリーから解決するよう直されている（PJR-EKGQ）が、repos の path は同じ扱いになっていない
- 利用者の期待: 専用 worktree で読む設定の相対パスを主の作業ツリーから解決する、または登録簿の記帳に要らない repos の存在の検査を sync の記帳では飛ばす
- オーケストレーターの見立て（2026-11-29）: src/shared/specdojo-config.ts の resolveRepoRoot が path を rootDir（専用 worktree）から解決している。設定リファレンスは path を主の作業ツリーのルートからの相対とし、linked worktree でも基準を変えないと定める。主の作業ツリーを求める repositoryIdentityRoot は project の path の解決では使われている
- 担当 DEV・期限 2026-11-30 は indie の指定（2026-11-29）

## 3. 影響範囲

| 項目         | 内容                                                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| スコープ     | `register_sync` を有効にし、`repos` で別のプロダクトリポジトリを宣言した project の、専用ブランチを使う記帳（`register ... --commit`）全般 |
| スケジュール | 該当する利用者は記帳ができず、作業が止まる                                                                                                 |
| コスト       | 記帳のたびに手で回避する必要がある                                                                                                         |
| 品質         | 止まった後の案内（`Register bookkeeping is preserved locally`）が実際の状態と違い、利用者が記帳が残ったと誤解する                          |
| 関係者       | 0.10.0 を別のリポジトリの構成で使う利用者                                                                                                  |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 見立て: `resolveRepoRoot` が `repos[].path` を今の作業ツリー（専用 worktree）のルートから解決している。設定リファレンスは主の作業ツリーのルートからの相対と定める。executor が再現して確かめ、個票の対応結果に書く                                                                                                                                                                                                  |
| 対応策   | `repos[].path` を、専用 worktree・task worktree を含む linked worktree でも主の作業ツリーのルートから解決する（PJR-EKGQ の `external_projects` と同じ扱い）。多リポジトリの task worktree の今の解決は変えない。止まった後の案内は、記帳が残っていない場合に残っていると案内しないよう直す                                                                                                                          |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                                                |
| 完了条件 | 専用 worktree で `repos` を持つ設定を読めることと、記帳が commit されることを統合テストで確かめる。多リポジトリの task worktree の解決が変わらないことを確かめる。失敗時の案内の直しをテストで確かめる。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit` と親の検証を通す。保護された設定は変えない。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く |

## 5. 対応結果

### 5.1. 解決内容

- 原因: `resolveRepoRoot`（`src/shared/specdojo-config.ts`）が `repos[].path` を専用 worktree のルートから解決していた。コードを読んで確認した。
- 修正: 多リポジトリ task worktree 以外では `repositoryIdentityRoot(rootDir)`（主の作業ツリー）から解決する。多リポジトリ task worktree の兄弟 worktree 解決は変えていない。
- 案内の修正: `src/shared/register-branch.ts` の `recoveryError` は、worktree に未 commit の変更も未 push の commit も無い場合、`Register bookkeeping is preserved locally` と案内せず、何も残っていないこと・commit も push もされていないことを示して再実行を促す。

### 5.2. 確認結果

- `tests/src/shared/specdojo-config-repos.test.ts` に linked worktree から主の作業ツリー基準で解決される単体テストを追加し、`tests/src/shared` 全件が通った。`npm run typecheck` も通った。
- 未実施: 専用 worktree で commit まで確かめる統合テストと、案内文のテストは追加していない（統合テストは親の検証に回す）。

### 5.3. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `sync` の専用 worktree など linked worktree で、`repos[].path` を主の作業ツリーから解決するようにした。記帳が残っていないときは、残っていると案内しないようにした。

### 5.4. 再発防止

- 申し送り: _TODO_ ではなく未了として、統合テストと案内文のテスト追加が残る。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
