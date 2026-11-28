---
specdojo:
  id: prj-0002:pjr-066m-night-2026-11-28-decisions
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-11-28T14:44:25Z"
---

# PJR-066M 2026-11-28 夜の自律の作業の後に判断が要る事項

## 1. 確認事項

夜に進めた PJR-9GB9・PJR-P8G7・PJR-TC7V の扱いと、着手を見送った PJR-B3W9・PJR-KGH2・PJR-7SE0 の進め方について、利用者の判断を待つ

## 2. 入力

- PJR-PW1Y・PJR-MR7S は review のまま。確認は済んでおり、close するかを決める。
- PJR-9GB9 は LP の develop に統合済みで review。LP の型検査・ビルド・ESLint・Prettier は specdojo-orchestrator が確かめた。見た目と文面を確認して close するかを決める。残課題は PJR-6V26 の後の定義の照合と、Roadmap の表の提供状況を 0.10.0 に合わせるか。
- PJR-P8G7 は README を直して review。package.json の description の案は個票の対応結果にある。反映してよいかを決める。
- PJR-TC7V は waiting。2 つの plan（pjr-9tsg の plan の 38 行目と、TC7V の 1 回目の run の plan の 36 行目）のラベル付きリンクを、specdojo-orchestrator が直接直して commit してよいかを決める。直すまで develop の validate:history-links と npm run check は失敗する。
- PJR-B3W9 は waiting のまま。待っていた PJR-P14M は done。T01P と 50RQ で test は path に合うときだけ流れるため、残りは lint の数本と validate-schema を `parent_validations_exclude` で外すかと、prj-0002 での CLI の起動方法（npx ではなく node dist/specdojo.js）を決めるか。
- PJR-KGH2 は、prj-0001 の PJR-6V26（open）も概要ガイドを見直すため、着手を見送った。6V26 との順番を決める。
- PJR-7SE0 は担当と期限が未定のため、着手を見送った。

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容   | 利点   | 懸念   |
| ---- | ------ | ------ | ------ |
| A    | _TODO_ | _TODO_ | _TODO_ |

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
