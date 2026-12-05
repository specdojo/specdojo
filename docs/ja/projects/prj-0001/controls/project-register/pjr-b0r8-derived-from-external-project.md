---
specdojo:
  id: prj-0001:pjr-b0r8-derived-from-external-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  registered_at: "2026-12-05T13:47:02Z"
---

# PJR-B0R8 derived_from が external_projects の project の項目を確かめられず、register build が止まる

## 1. 課題内容

src/register/derivation.ts の derived_from の確認は config.projects の project しか見ないため、prj-0001 を external_projects にした prj-0002 の設定では、prj-0001 の項目を --from で指す個票があると register build が止まる

## 2. 入力

- 由来: prj-0002 の PJR-7QR8（prj-0002 の develop の設定を、`current_project` を prj-0002 にし prj-0001 を `external_projects` として宣言する形に直す、期限 12/17）を feature ブランチで試しに当てた（2026-12-05、prj-0001 の develop 1ba752cc68 を取り込んだ後）。
- 試しに当てた設定: 共有の設定で `current_project` を prj-0002 にし、projects.prj-0001 を外し、`external_projects.prj-0001`（`project_id` prj-0001、path ../specdojo-prj-0001）を足した。linked worktree の手元の設定で `external_projects.prj-0001.path` を . にした。QX7H の手元の設定の重ね合わせと、BPYT の hook の --all-projects は期待どおり動き、--project を付けないときは prj-0002 を相手に動いた。
- register build --project prj-0002 が exit 1 で止まった。Invalid register item files として、`derived_from` で prj-0001 の項目を指す 5 件（pjr-7mb3・pjr-9gb9・pjr-jj3g・pjr-ns33・pjr-vjk8）が「Cannot verify `derived_from` item: unknown project prj-0001」になった。configuredItemIds は config.projects[projectId] が無いと例外を投げ、`external_projects` を見ない。
- 直し方（`external_projects` の project の登録簿を相手のリポジトリやブランチから確かめる、確かめられないときは警告にする、など）は prj-0001 で決める。prj-0002 の 7QR8 は、これが prj-0002 の develop に入るまで設定を反映しない。試しに当てた設定は元に戻した。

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
