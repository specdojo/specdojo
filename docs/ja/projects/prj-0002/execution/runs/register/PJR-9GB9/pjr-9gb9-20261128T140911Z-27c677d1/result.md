---
specdojo:
  id: prj-0002:xer-pjr-9gb9-20261128t140911z-27c677d1
  type: exec-result
  task_id: PJR-9GB9
  mode: edit
  status: blocked
  project_id: prj-0002
  origin: register
  plan_ref: runs/register/PJR-9GB9/pjr-9gb9-20261128T140911Z-27c677d1/plan.md
  started_at: "2026-11-28T14:11:03.787Z"
  completed_at: "2026-11-28T14:23:24.197Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: npm run validate:history-links"
---

# Edit Result

## 1. 実施内容

- specdojo-lp の日本語の各節を、理解の負債を中心の課題とするメッセージ（「人類最大の借金、理解の負債。」「記して、形にして、磨き続ける。」）に組み直し、Continuous Specification Engineering（CSpE）の名称と位置づけを載せた（PJR-T1TH を含む）。
- 再開の指示に従い、specdojo-lp の src と CHANGELOG.md は今回の再開では変えていない。個票の作業内容の 4 を `done` にし、対応結果の検証結果を更新した。
- 検証: specdojo-lp の `npm run typecheck`（0 errors）と `npm run build`（成功）は、specdojo-orchestrator が 2026-11-28 に sandbox の外で流して確かめた。個票の `prettier --check` は通った。親 runner の `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` は passed。
- `npm run validate:history-links` は failed だが、変えた個票 pjr-9gb9 は valid。失敗は統合先の develop に既にある PJR-9TSG の plan の違反で、この項目の範囲外のため完了の妨げにしない。

## 2. 変更ファイル

- `specdojo-lp:CHANGELOG.md`: LP のメッセージ書き直しに伴う変更履歴を追記した。
- `specdojo-lp:src/components/sections/GetStarted.astro`: 始め方の節の文言を、新しいメッセージに沿って組み直した。
- `specdojo-lp:src/components/sections/Hero.astro`: ヒーローを「人類最大の借金、理解の負債。」と「記して、形にして、磨き続ける。」に書き直した。
- `specdojo-lp:src/components/sections/Problems.astro`: 課題の節を、理解の負債を中心とする内容に組み直した。
- `specdojo-lp:src/components/sections/RegisterTypes.astro`: 登録簿の種類の節の文言を、新しいメッセージに合わせて調整した。
- `specdojo-lp:src/components/sections/Roadmap.astro`: ロードマップの節の文言を、新しいメッセージに合わせて調整した。
- `specdojo-lp:src/components/sections/ToolFit.astro`: ツールとの相性の節の文言を、新しいメッセージに合わせて調整した。
- `specdojo-lp:src/lib/links.ts`: 新しい節の構成に合わせてリンク定義を更新した。
- `specdojo-lp:src/pages/index.astro`: ページの title・description と節の並びを更新し、新設した節を組み込んだ。description は正式名称と CSpE を含めて始めた。
- `specdojo-lp:src/components/sections/Closing.astro`: 締めくくりの節を新規に追加した。
- `specdojo-lp:src/components/sections/Collaboration.astro`: 協働の節を新規に追加した。

## 3. 申し送り

- Roadmap の表の schedule・routine + job の状態を specdojo 0.10.0 に合わせて「いま使える」に替えるかは、indie の決定が必要。
- `validate:history-links` の失敗の解消は、PJR-9TSG の plan の修正として別途対応が必要。
- PJR-6V26 の完了後に、LP の理解の負債の定義と「記して・形にして・磨き続ける」の説明を正本（`specdojo-philosophy`）に照らし合わせる。
- Roadmap の表の schedule・routine + job の状態を、specdojo 0.10.0 に合わせて「いま使える」に替えるかを indie が決める。
- title は「SpecDojo — 人類最大の借金、理解の負債。記して、形にして、磨き続ける。」とし、description は正式名称を含めて「SpecDojo は、Continuous Specification Engineering（CSpE）の道場です。」で始めた（文案に frontmatter の案がなかったため。分野名で検索した人がたどり着けるようにするため）。
- `npm run validate:history-links` は `docs/ja/projects/prj-0002/execution/exec/plans/pjr-9tsg-20261102T110745Z-28a990e7-plan.md` の 38 行にある既存の違反で失敗する。この項目の範囲外で、別途直す必要がある。

## 4. 進め方

indie の文案をもとに specdojo-lp の日本語の各節を組み直し、CSpE の名称と位置づけを載せた。再開の指示により、LP の src と CHANGELOG.md は変えず、検証結果（typecheck と build は specdojo-orchestrator が確認）と個票の状態の更新だけを行った。
