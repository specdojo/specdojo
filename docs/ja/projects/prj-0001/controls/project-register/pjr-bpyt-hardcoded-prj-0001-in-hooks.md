---
specdojo:
  id: prj-0001:pjr-bpyt-hardcoded-prj-0001-in-hooks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  registered_at: "2026-12-05T05:14:05Z"
---

# PJR-BPYT 本体の hook や設定が prj-0001 を決め打ちし、prj-0001 を外部の project にした checkout で動かない

## 1. 課題内容

lefthook.yml・index-config.yaml・routine の cron・tools/grade が --project prj-0001 などを決め打ちしており、prj-0002 を主にし prj-0001 を external_projects にした checkout（prj-0002 の PJR-7QR8）で hook などが止まる

## 2. 入力

- 由来: prj-0002 の PJR-7QR8（prj-0002 の develop の設定を、`current_project` を prj-0002 にし prj-0001 を `external_projects` として宣言する形に直す、期限 12/17）の洗い出しから切り出した（2026-12-05、indie の判断）。本体のファイルを prj-0002 の develop だけで変えると取り込みのたびに衝突するため、prj-0001 で直す。
- prj-0001 の develop で prj-0001 を決め打ちしている箇所: lefthook.yml の 9 行目（git --project prj-0001 --warn-unlocked）・14〜15 行目（register branch-guard --project prj-0001 と prj-0001 の登録簿の glob）・106 行目（pre-push の check-run-record-layout-push と check-register-push の --project prj-0001）、.specdojo/index-config.yaml の 26 行目（prj-0001 の pm-review-viewpoints.yaml）、.devcontainer/specdojo-routine.cron の 14 行目（routine run --project prj-0001）、tools/grade/run-per-document.sh の既定の project。
- とくに pre-push の hook は、prj-0002 の作業ツリーで projects.prj-0001 を外すと prj-0001 を解決できず、guarded-push が止まるおそれがある。.github/workflows/onboarding.yml の --project prj-0001 は新しいリポジトリでの検証のため、影響があるかは prj-0001 で確かめる。
- 直し方（`current_project` を使う、project の一覧から決める、主の project の記録だけを検査する、など）は prj-0001 で決める。prj-0002 の 7QR8 は、これと prj-0001 の PJR-QX7H（worktree ごとの手元の設定）が prj-0002 の develop に入ってから設定を反映する。
- 起票の経路: prj-0002 の作業ツリーの CLI（0.12.0）は、prj-0001 の同期ブランチの agent-members.yaml の antigravity の member を拒んで起票できなかったため、prj-0001 の作業ツリーの CLI で起票した。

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
