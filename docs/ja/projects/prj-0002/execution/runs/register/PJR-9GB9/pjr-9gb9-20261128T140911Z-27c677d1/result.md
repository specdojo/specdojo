---
specdojo:
  id: prj-0002:xer-pjr-9gb9-20261128t140911z-27c677d1
  type: exec-result
  task_id: PJR-9GB9
  mode: edit
  status: complete
  project_id: prj-0002
  origin: register
  plan_ref: runs/register/PJR-9GB9/pjr-9gb9-20261128T140911Z-27c677d1/plan.md
  started_at: "2026-11-28T14:11:03.787Z"
  completed_at: "2026-11-28T14:27:38.448Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- specdojo-lp の日本語の本文の書き直しは、前回の時点で完了条件を満たしている。今回は再開の指示に従い、個票の対応結果と作業内容の記述だけを更新した。範囲を絞った履歴のリンクの検査は valid だった。

## 2. 変更ファイル

- `specdojo-lp:CHANGELOG.md`: 変更
- `specdojo-lp:src/components/sections/GetStarted.astro`: 変更
- `specdojo-lp:src/components/sections/Hero.astro`: 変更
- `specdojo-lp:src/components/sections/Problems.astro`: 変更
- `specdojo-lp:src/components/sections/RegisterTypes.astro`: 変更
- `specdojo-lp:src/components/sections/Roadmap.astro`: 変更
- `specdojo-lp:src/components/sections/ToolFit.astro`: 変更
- `specdojo-lp:src/lib/links.ts`: 変更
- `specdojo-lp:src/pages/index.astro`: 変更
- `specdojo-lp:src/components/sections/Closing.astro`: 追加
- `specdojo-lp:src/components/sections/Collaboration.astro`: 追加

## 3. 申し送り

- 履歴のリンクの検査は、この項目で変えた個票だけに絞って `node packages/docs-lint/bin/specdojo-docs-lint.js history-links docs/ja/projects/prj-0002/controls/project-register/pjr-9gb9-lp-comprehension-debt-message.md` で流し、valid だった。全体の `npm run validate:history-links` は、統合先の develop にもともとある PJR-9TSG の plan の違反で失敗するため流していない。PJR-9TSG の plan はこの項目の範囲の外のため直していない。
- title と description: 個票の文案には frontmatter の案が含まれていないため、文案の言葉から作った。description は正式名称 Continuous Specification Engineering（CSpE）から始め、Hero での位置づけとそろえた。
- 理解の負債の定義: prj-0001 の PJR-6V26 は open のため、文案の定義をそのまま使った。6V26 が終わったら、LP の定義と「記して・形にして・磨き続ける」の説明を正本に合わせる。
- Roadmap の表にある schedule と routine + job の状態を、specdojo 0.10.0 に合わせて「いま使える」に替えるかは indie の判断を待つ。
- 英語版の本文は変えていない。英語の文案は、英語話者の確認の後に別の todo で扱う。
- executor は specdojo-lp の `git status` を承認が要るため実行できず、差分を自分で確かめていない。specdojo-lp の各ファイルの `target_coverage` は、渡された一覧と個票の記録に基づいて changed としている。
- 適用外の検証: `npm run validate:history-links`（統合先にもともとある PJR-9TSG の plan の違反で失敗し、この項目の範囲の外にあたる。利用者の指示で、この項目で変えた個票に絞った検査に置き換えた。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0002:PJR-9GB9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository        | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ----------------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0002:PJR-9GB9` | `specdojo-lp`     | `develop`          | `exec/prj-0002-PJR-9GB9` | merged    | not applicable | `cea0cc638177837d01b44dbfd20b34565734b458` | 2026-11-28T14:28:01.324Z |
| `prj-0002:PJR-9GB9` | `specdojo-assets` | `develop`          | `exec/prj-0002-PJR-9GB9` | unchanged | not applicable | not applicable (no changes)                | 2026-11-28T14:28:01.324Z |

<!-- markdownlint-enable MD013 -->
