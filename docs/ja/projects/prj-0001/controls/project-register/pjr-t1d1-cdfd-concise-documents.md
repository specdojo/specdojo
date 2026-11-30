---
specdojo:
  id: prj-0001:pjr-t1d1-cdfd-concise-documents
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-10-31T14:16:17Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-8TQJ
  depends_on:
    - PJR-8TQJ
    - PJR-TE2N
    - PJR-AD33
---

# PJR-T1D1 残りの CDFD の文書を要点に絞った形に書き直す

## 1. 概要

PJR-8TQJ で直した rulebook と、書き直した cdfd-overview.md に合わせて、残りの 8 つの CDFD の文書（プロセスグループ別 6、ユースケース別 2）を要点に絞った形に書き直す

## 2. 入力

- PJR-8TQJ の結果を利用者が確かめてから行う（2026-10-31 の対話で利用者が案 A を選択）
- 要点に絞る書き直しと D2 への移行を 1 回で行うため、CDFD の D2 版の rulebook（PJR-TE2N）の後に行う（2026-11-01 の対話で推奨を採用）

## 3. 完了条件

- prj-0001 の残りの CDFD の文書（cdfd-overview 以外のプロセスグループ別・ユースケース別の 8 つ）を、2026-11-30 に確定した rulebook の描き方（業務のまとまりの囲み、担当のレーン、受け渡しの手順番号、シーケンス図の記法の冊、共通の凡例）に合わせて書き直す。対象の文書の一覧と、それぞれで何を直したかを個票の対応結果に表で書く。
- 図の中身（プロセス・データストア・受け渡し）は、今の文書の内容を変えずに描き方だけを直す。内容の誤りに気付いたら直さず、個票の対応結果に書く。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが opus の評価者で流す。
- `npm run -s lint:md`・`npm run lint:d2`・`npm run lint:mermaid` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・lockfile・`lefthook.yml`・`.github/workflows/` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
