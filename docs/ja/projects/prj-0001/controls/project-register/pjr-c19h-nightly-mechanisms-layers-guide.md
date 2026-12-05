---
specdojo:
  id: prj-0001:pjr-c19h-nightly-mechanisms-layers-guide
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-04T23:37:13Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T23:47:31Z"
  conclusion: 登録簿運用ガイドに、routine（いつ）・Job（何を・記録と統合）・orchestrator night（承認済み項目の実行と朝報告）の 3 層と呼び出しの関係の表と、手で流すときの orchestrator night と exec queue、定期の実行の使い分けを足した。routine 運用ガイドは登録簿運用ガイドを正本として参照する。CLI・設定・routine の定義は変えていない
  derived_from:
    - PJR-Y7FF
---

# PJR-C19H 夜間の仕組み（routine・job・orchestrator night）の層と使い分けをガイドに書く

## 1. 概要

PJR-Y7FF の決定（B'）に沿って、routine はいつ流すか、job は何を流し記録と統合をどうするか、orchestrator night は承認済みの項目を流して朝報告を書く中身、という層と使い分けを利用者向けのガイドに書く

## 2. 入力

- 利用者の判断（2026-12-05）: Y7FF は B' で決め、ガイドへの反映の todo を起票する。担当は ARC、期限は 12/17
- Y7FF の回答: 3 つとも残す。routine はいつ流すか、job は何を流すかと記録・commit・review・統合、orchestrator night は承認済みの todo・issue を流して朝報告を書く中身で、job（job-night-approved-register）から呼ばれ、手で直接使うこともできる。手で一晩流すときは orchestrator night か exec queue、定期の実行は routine を使う

## 3. 完了条件

- 利用者向けのガイド（`routine-operation-guide` と、`orchestrator night` を案内しているガイド）に、3 つの層の役割と呼び出しの関係を書く。関係は図（Mermaid か表）で示し、`job-night-approved-register` が `orchestrator night` を呼ぶことを、実装（`src/`）と job の定義で確かめて書く。
- 使い分け（手で一晩流すときは `orchestrator night` か `exec queue`、定期の実行は routine）を書き、`exec queue` との違い（任意の段を順に流す予約か、承認済みの項目を選んで流して朝報告を書くか）を書く。
- ガイドどうしで同じことを 2 か所に書かず、片方は参照にする。どちらを正とするかを個票の対応結果に書く。
- CLI の動き・設定・routine の定義は変えない。
- 作業を終える前に `npm run -s lint:md` と `npm run lint:mermaid` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                        |
| --- | ------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | 夜間実行の層と使い分けをガイドに反映 | ARC  | done | Job 定義と実装・設計を確認し、登録簿運用ガイドを正本として routine 運用ガイドから参照した。 |

## 5. 対応結果

- 登録簿運用ガイドに 3 層の関係表と、手動の `orchestrator night`・`exec queue`、定期実行の使い分けを追加した。routine 運用ガイドには正本への参照を追加した。
- `job-night-approved-register.yaml` の `task.command` と `src/commands/night-orchestrator.ts`、Job 実行設計を照合した。CLI・設定・routine 定義は変更していない。
- 残課題なし。Markdown と Mermaid の全体検査は親 runner が実行する。

### CHANGELOG に書く事項

- 区分: Changed
- 文案: 夜間実行の routine・Job・`orchestrator night` の役割と、手動実行・定期実行の使い分けをガイドに追加。

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|登録簿運用ガイド]]
- [[specdojo:routine-operation-guide|routine運用ガイド]]
- [[sysd-job-execution|Job実行設計]]
