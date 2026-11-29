---
specdojo:
  id: prj-0001:pjr-wvwz-sync-worktree-repos-path
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: medium
  registered_at: "2026-11-29T10:05:13Z"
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
- 担当・期限は未定（indie が指定していない）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
