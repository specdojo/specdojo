---
specdojo:
  id: prj-0001:pjr-fy4q-codeql-open-alerts
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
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

| 観点         | 影響                                                                                                                                                       |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | 入力の 11 件の警告の箇所（`src/commands/`・`src/exec/`・`src/register/`・`src/shared/`・`src/update/`）と、コマンドを起動する共通の経路（`platformSpawn`） |
| スケジュール | v0.13.0 には含めない。期限 12/17                                                                                                                           |
| コスト       | 1 件ずつ、入力の出どころと起動の経路を読む調べ。直すものは小さな変更とテスト                                                                               |
| 品質         | 本当に危ない経路を見落とさない。誤検知を閉じて、新しい警告が埋もれないようにする                                                                           |
| 関係者       | DEV（調べと直し）、利用者（GitHub の警告を閉じる操作）                                                                                                     |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 原因     | 未確定。CodeQL は、環境変数や手元のパスから組んだ文字列をコマンドとして起動する箇所と、`\` を逃がさずに特殊文字を逃がす箇所を警告している                    |
| 対応策   | 1 件ずつ、入力の出どころ（利用者の指定・設定・環境変数・リポジトリの中のパス）と起動の仕方（shell を介すか、引数の配列か）を確かめ、直すか、閉じる理由を書く |
| 依存事項 | GitHub の警告を閉じる操作（dismiss）は利用者が行う。閉じる理由の文案は個票に書く                                                                             |
| 完了条件 | 下の一覧                                                                                                                                                     |

完了条件:

- 入力の 11 件について、警告の番号・規則・箇所・入力の出どころ・起動の仕方・判断（直す・誤検知・想定どおり）・理由を表にして、個票の対応結果に書く。
- 直すと判断したものは直し、直した経路を確かめる単体テストを足す。shell を介さずに引数の配列で起動できる箇所は、その形に寄せる。Windows で `cmd.exe` を介す経路（`platformSpawn`）は、既存の escape の規則とテストを崩さない。
- 誤検知・想定どおりと判断したものは、GitHub で閉じるときの理由（`false positive` か `won't fix` と、1〜2 文の説明）を個票の対応結果に書く。
- 同じ種類の警告を今後どう扱うか（コードに注記を残すか、CodeQL の設定で除外するか）の案を書く。`.github/workflows/codeql.yml` などの保護された設定を変える場合は、全文の案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（直したものが無ければ「なし」）。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
