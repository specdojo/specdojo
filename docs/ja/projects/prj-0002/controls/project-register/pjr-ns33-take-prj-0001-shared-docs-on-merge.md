---
specdojo:
  id: prj-0002:pjr-ns33-take-prj-0001-shared-docs-on-merge
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: high
  registered_at: "2026-11-28T23:38:04Z"
  completed_at: "2026-12-05T03:21:14Z"
  conclusion: main（v0.12.0）を prj-0002 の develop に取り込んだとき（c8249c3a8b）、specdojo-philosophy のぶつかりは main（prj-0001 の版）を採った。README は main と同じで、prj-0002 の側だけの変更は残っていない
  derived_from:
    - prj-0001:PJR-6V26
---

# PJR-NS33 次の取り込みで、共有の文書（philosophy・README）は prj-0001 の版を採る

## 1. 概要

prj-0002 の develop だけにある specdojo-philosophy（PW1Y）と README（P8G7）の変更を、次に prj-0001 の develop を取り込むとき prj-0001 の版に置き換える

## 2. 入力

- prj-0002 の develop には、共有の文書を prj-0002 の側だけで変えた commit がある: specdojo-philosophy の「分野: Continuous Specification Engineering」の章（58d39fc6e3、PJR-PW1Y、2026-11-21）と、README の冒頭（4b244c6569・5e03e544f0、PJR-P8G7、2026-11-28）
- indie の判断（2026-11-29）: specdojo 本体の文書の修正は prj-0001 の責務とする。PW1Y の章は prj-0001 の PJR-6V26 の 3 回目で prj-0001 の philosophy に取り込み、CSpE の定義の正本にする。README は prj-0001 の PJR-3FPD で直す
- prj-0001 の develop にこれらが統合された後に prj-0002 が取り込むと、2 つのファイルで衝突する。衝突したら prj-0001 の版を採り、prj-0002 の側の変更は残さない
- prj-0001 の 6V26・3FPD が統合されるまで着手しない。担当・期限は未定

## 3. 完了条件

- 次に共通の変更を取り込んだとき、`specdojo-philosophy`・`README.md`・`README.ja.md` が prj-0001 の版（`main`）と同じになっている。

## 4. 作業内容

| No  | 作業                                                          | 担当                  | 状態 | メモ                                                         |
| --- | ------------------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------ |
| 1   | `main` の取り込みでぶつかった共有の文書を prj-0001 の版にする | specdojo-orchestrator | done | c8249c3a8b。philosophy は main を採り、README は main と同じ |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
