---
specdojo:
  id: prj-0001:pjr-vrwk-resume-note-escape-placeholders
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-11-29T13:07:26Z"
  due_on: "2026-12-10"
  completed_at: "2026-11-29T21:03:35Z"
  conclusion: --resume-note の山括弧を含む語を、plan に書く前にインラインコードで囲むようにした
  derived_from:
    - PJR-XFCT
---

# PJR-VRWK 再開の指示の山括弧が plan に素のまま入り、lint で親の検証が落ちないようにする

## 1. 概要

exec run の --resume-note の文を plan に書くとき、山括弧のプレースホルダが素のまま入り lint-fm-changed で親の検証が落ちるため、plan に書く前に安全な形にする

## 2. 入力

- オーケストレーターの観測（2026-11-29）: PJR-XFCT の再開で、指示文の reporter-attempt と山括弧の n が plan の 72 行目に素のまま入り、lint-fm-changed で止まった。plan の行を手で直して流し直した
- 担当 DEV・期限 2026-12-10 は indie の承認（推奨どおり）

## 3. 完了条件

- runner が `--resume-note` の文を plan に書くとき、山括弧のプレースホルダ（`<n>` など）が素のまま入り、frontmatter の lint（`lint-fm-changed`）で親の検証が落ちる（2026-11-29 の PJR-XFCT で起きた）。plan に書く前に、山括弧を含む語をコードの書式で囲むか、別の安全な形にする。
- 直し方は executor が決め、理由を個票の対応結果に書く。すでにコードの書式で書かれた部分は二重に囲まない。
- 山括弧を含む再開の指示で plan を作り、lint が通ることを単体テストまたは統合テストで確かめる。
- コマンドリファレンスの `--resume-note` の記述に、書き方の注意が要れば足す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えず、変更が要る場合は案を個票の対応結果と報告の `handoff` に書く。作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                                       |
| --- | ------------------------------------------------ | ---- | ---- | ---------------------------------------------------------- |
| 1   | 再開の指示の山括弧をコードの書式で囲む処理を追加 | DEV  | done | `escapeAnglePlaceholders` を `resumeNotesSection` で適用   |
| 2   | 単体テストとコマンドリファレンスの更新           | DEV  | done | 山括弧入りの指示で plan を作る確認と、`--resume-note` 注記 |

## 5. 対応結果

- `src/exec/run/resume-notes.ts` に `escapeAnglePlaceholders` を追加し、plan に書く前に山括弧を含む語（`reporter-attempt-<n>` など）を連結した語ごとインラインコードで囲む。lint の検出（`remark-no-unescaped-angle-placeholder`）と同じ単位で囲む。
- 直し方の理由: 利用者の文を変えず、lint が見る単位で囲めば意味を保ったまま通る。既存のコードスパンは先に切り出して除外するため二重に囲まない。
- テスト: `tests/src/exec/run/resume-notes.test.ts` に、囲む・二重に囲まない・plan にコード外の山括弧が残らないことを確かめる 2 件を追加した。
- `docs/ja/specdojo/references/command-reference.md` の `--resume-note` に自動で囲む旨を追記した。
- 保護された設定の変更は不要。

### 5.1. CHANGELOG に書く事項

- 区分: Fixed
- 案: `exec run --resume-note` の指示に含まれる山括弧のプレースホルダを、plan へ書く前にインラインコードで囲み、`lint-fm-changed` で親の検証が落ちないようにした。

## 6. 関連ドキュメント

- 派生元: PJR-XFCT
