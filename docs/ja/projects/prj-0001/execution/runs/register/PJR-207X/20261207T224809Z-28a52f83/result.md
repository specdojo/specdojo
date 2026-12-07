---
specdojo:
  id: prj-0001:xer-pjr-207x-20261207t224809z-28a52f83
  type: exec-result
  task_id: PJR-207X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-207X/20261207T224809Z-28a52f83/plan.md
  started_at: "2026-12-07T22:48:15.522Z"
  completed_at: "2026-12-07T22:55:51.681Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- publish.mjs の統合ブランチの決め打ちをやめ、`--develop-branch` と自動判定（`develop` と、設定の projects にある `&lt;id&gt;` の `project/&lt;id&gt;/develop`）を追加した。型定義・使い方の表示・CONTRIBUTING.md のリリースの節を合わせ、単体テストを追加した。個票の作業内容と対応結果に、選んだ方式と理由、SKILL.md を直す案、新しい specdojo-cli での最初の公開の手順、CHANGELOG の事項（なし）を書いた。今のリポジトリでの実物の --dry-run は利用者の確認として残した。

## 2. 変更ファイル

- `CONTRIBUTING.md`: 変更、+2 / -0 行
- `tests/tools/release-publish.test.ts`: 変更、+56 / -10 行
- `tools/release/publish.d.mts`: 変更、+8 / -1 行
- `tools/release/publish.mjs`: 変更、+55 / -13 行

## 3. 申し送り

- 今のリポジトリの `project/prj-0001/develop` で `node tools/release/publish.mjs --version &lt;版&gt; --dry-run` を流し、段 1 以降の表示が前と変わらないことを利用者が確かめる（個票の作業内容 No.6、open）。
- `.agents/skills/prj-0001-release/SKILL.md` を直す案（保護された設定のため未反映）: 手順 8・9 の `project/prj-0001/develop` を『統合ブランチ（今のリポジトリでは `project/prj-0001/develop`、specdojo-cli では `develop`）』に替える。手順 9 に『publish.mjs は統合ブランチを自動で判定し、ほかの名前からは `--develop-branch &lt;ブランチ&gt;` を足す』を加える。前提に『履歴なしで作った新しいリポジトリの最初の公開は publish.mjs を使わず、PJR-207X の対応結果の手順に従い、2 回目のリリースからこの skill に戻る』を加える。
- 最初の公開の手順（個票の対応結果「最初の公開の手順」）では、main を develop と同じ commit から作ることを要件にした。別の初期 commit から作ると develop と共通の履歴が無くなり、2 回目以降の publish.mjs の PR が作れないためである。
- 新しいリポジトリの `develop` を `guarded-push` が対象にできるかは未確認。できない場合は利用者が push する前提で手順を書いた。
- 人の確認が必要: `node tools/release/publish.mjs --version &lt;版&gt; --dry-run`（今のリポジトリの project/prj-0001/develop 上で、gh の認証とネットワークを使って dry-run の表示が前と同じことを利用者が確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
