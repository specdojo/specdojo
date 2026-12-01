---
specdojo:
  id: prj-0001:pjr-g09a-review-grade-result-format-drift
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T19:31:43Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T23:43:30Z"
  conclusion: PJR-E338 で直した（grade の結果を prettier の API で整え、checkpoint の後に未 commit の版を残さない）
  derived_from:
    - PJR-0YZX
---

# PJR-G09A schedule の review の段で grade の結果の書式がずれ、統合が非対象の変更で止まる

## 1. 課題内容

grade の書き出す YAML が prettier の書式と食い違うとき（値に `"` を含むとき）、prepare の commit は hook で整えた版になる一方、主の作業ツリーと review の worktree の index に整える前の版が残り、統合が非対象の変更として止まる。主の作業ツリーに残った版は、次の統合の妨げにもなる。

## 2. 入力

- 2026-12-02 の CDFD の track で、review のタスク T-CDFD-PROCESS-GROUPS-45EH・A9D5・VFFS が「integration failed uncommitted=1」で止まった。files は各タスクの grade の結果（cdfd-schedule・cdfd-register・cdfd-orchestrator）
- 止まった worktree では、HEAD（prepare の commit）と作業ツリーは prettier の書式（単引用符）、index は grade の書き出しの書式（二重引用符と escape）だった。主の作業ツリーにも同じ二重引用符の版が未 commit で残っていた
- 差分は、値に二重引用符を含む finding の anchor の 1 行だけだった。値に引用符を含まない文書の review は通った
- オーケストレーターが worktree で restore --staged し、主の作業ツリーの残りを退避して消してから exec resume --task で統合した

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

- grade の結果を書くときに prettier と同じ書式で書く（または書いた後に整える）ことで、hook の前後で中身が変わらないようにする。
- checkpoint の後に、主の作業ツリーに grade の結果の未 commit の版を残さない。
- 回帰のテストで、値に `"` を含む finding の grade の結果が統合を止めないことを確かめる。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
