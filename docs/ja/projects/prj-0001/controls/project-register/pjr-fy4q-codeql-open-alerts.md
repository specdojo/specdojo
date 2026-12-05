---
specdojo:
  id: prj-0001:pjr-fy4q-codeql-open-alerts
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T09:27:47Z"
  due_on: "2026-12-17"
---

# PJR-FY4Q CodeQL の開いた警告 11 件を確かめ、直すか理由を付けて閉じる

## 1. 課題内容

code scanning に開いたままの CodeQL の警告 11 件（js/incomplete-sanitization 2 件・js/shell-command-injection-from-environment 9 件）を 1 件ずつ確かめ、直すか、誤検知・想定どおりとして理由を付けて閉じる。v0.13.0 の PR #50 で CodeQL の確認が失敗として出た

## 2. 入力

- 利用者の判断（2026-12-05）: v0.13.0 は CodeQL の警告を開いたままリリースし、警告は別の issue で 1 件ずつ確かめる。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: PR #50（develop → main）で CodeQL の確認が「10 new alerts including 1 high」で失敗した。開いた警告は #9・#11〜#20 の 11 件で、いずれも最新の検出は refs/heads/main にあり、12-03 以前から main にある。PR の差分で行が動いたため新しいものとして数えられたと見ている
- 警告の一覧: #9 js/incomplete-sanitization src/commands/nightly-integration-tests.ts:105、#20 js/incomplete-sanitization src/commands/orchestrator.ts:113、#11 doctor.ts:43、#12 nightly-integration-tests.ts:208、#13 exec/parent-validation.ts:630、#14 exec/worktree-ops-commit.ts:727、#15 exec/worktree-process.ts:55、#16 register/external-project.ts:215、#17 shared/dist-freshness.ts:163、#18 update/system.ts:17、#19 update/system.ts:125（#11〜#19 は js/shell-command-injection-from-environment）
- オーケストレーターの見立て（確かめていない）: #20 は glob の特殊文字を逃がす前に \ を / へ置き換えており、誤検知の見込み。#11〜#19 は手元の CLI が環境変数や手元のパスからコマンドを組んで起動するもので、多くは想定どおりの見込み。Windows で cmd.exe を介す platformSpawn の経路を含む
- 運用メモの「依存とコードのセキュリティ検査」では CodeQL は止めない扱いで、結果は Security タブの code scanning に出る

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
