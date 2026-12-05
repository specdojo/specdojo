---
specdojo:
  id: prj-0002:xer-pjr-kh17-20261012t051934z-ed7a
  type: exec-result
  task_id: PJR-KH17
  mode: edit
  status: complete
  project_id: prj-0002
  origin: register
  plan_ref: runs/register/PJR-KH17/20261012T051934113Z-a7a2fc44/plan.md
  started_at: "2026-10-12T05:19:34.191Z"
  completed_at: "2026-10-12T05:29:20.399Z"
  agent: codex-expert-executor
---

# Edit Result

## 1. 実施内容

- LP に困りごと別の6行の使い分け表、GitHub Issuesとの補完フロー、指定出典を追加し、個票を更新した。

## 2. 変更ファイル

- `specdojo-lp:src/pages/index.astro`: LP のコンテンツ更新。

## 3. 申し送り

- 個票の `npm run build` が sandbox 外での実行を必要とするため、orchestrator による実行が必要です。
- 人の確認が必要: `npm --prefix "$SPECDOJO_REPO_SPECDOJO_LP" run build`（個票の指定に従い、orchestratorがsandbox外で実行する必要がある。）

## 4. 進め方と実践の型の適用

LP (`specdojo-lp:src/pages/index.astro`) に、各ツールの使い分けを表形式で追加し、GitHub Issues から SpecDojo へのワークフローの記述を更新しました。併せて、個票 `docs/ja/projects/prj-0002/controls/project-register/pjr-kh17-lp-tool-fit-guide.md` の内容も更新し、登録簿の再生成およびインデックスの再生成を行いました。

## 5. トレーサビリティ

runner がプロダクトリポジトリを統合した後に記録した、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0002:PJR-KH17` を付けます。
PR が `not applicable` の行は、runner がローカルで統合し PR を経由していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository    | integration branch | PR             | commit snapshot                            | recorded at              |
| ------------------- | ------------- | ------------------ | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0002:PJR-KH17` | `specdojo-lp` | `main`             | not applicable | `42c8c11d02269260c09ff02adc57d6ddb4369c4d` | 2026-10-12T05:29:37.532Z |

<!-- markdownlint-enable MD013 -->
