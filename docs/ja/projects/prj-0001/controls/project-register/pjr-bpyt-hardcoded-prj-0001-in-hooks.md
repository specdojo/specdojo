---
specdojo:
  id: prj-0001:pjr-bpyt-hardcoded-prj-0001-in-hooks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T05:14:05Z"
  due_on: "2026-12-17"
  block_reason: "parent validation failed: test-integration"
---

# PJR-BPYT 本体の hook や設定が prj-0001 を決め打ちし、prj-0001 を外部の project にした checkout で動かない

## 1. 課題内容

lefthook.yml・index-config.yaml・routine の cron・tools/grade が --project prj-0001 などを決め打ちしており、prj-0002 を主にし prj-0001 を external_projects にした checkout（prj-0002 の PJR-7QR8）で hook などが止まる

## 2. 入力

- 由来: prj-0002 の PJR-7QR8（prj-0002 の develop の設定を、`current_project` を prj-0002 にし prj-0001 を `external_projects` として宣言する形に直す、期限 12/17）の洗い出しから切り出した（2026-12-05、indie の判断）。本体のファイルを prj-0002 の develop だけで変えると取り込みのたびに衝突するため、prj-0001 で直す。
- prj-0001 の develop で prj-0001 を決め打ちしている箇所: lefthook.yml の 9 行目（git --project prj-0001 --warn-unlocked）・14〜15 行目（register branch-guard --project prj-0001 と prj-0001 の登録簿の glob）・106 行目（pre-push の check-run-record-layout-push と check-register-push の --project prj-0001）、.specdojo/index-config.yaml の 26 行目（prj-0001 の pm-review-viewpoints.yaml）、.devcontainer/specdojo-routine.cron の 14 行目（routine run --project prj-0001）、tools/grade/run-per-document.sh の既定の project。
- とくに pre-push の hook は、prj-0002 の作業ツリーで projects.prj-0001 を外すと prj-0001 を解決できず、guarded-push が止まるおそれがある。.github/workflows/onboarding.yml の --project prj-0001 は新しいリポジトリでの検証のため、影響があるかは prj-0001 で確かめる。
- 直し方（`current_project` を使う、project の一覧から決める、主の project の記録だけを検査する、など）は prj-0001 で決める。prj-0002 の 7QR8 は、これと prj-0001 の PJR-QX7H（worktree ごとの手元の設定）が prj-0002 の develop に入ってから設定を反映する。
- 起票の経路: prj-0002 の作業ツリーの CLI（0.12.0）は、prj-0001 の同期ブランチの agent-members.yaml の antigravity の member を拒んで起票できなかったため、prj-0001 の作業ツリーの CLI で起票した。

## 3. 影響範囲

| 観点         | 影響                                                                                                                                                                                                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `lefthook.yml`・`.specdojo/index-config.yaml`・`.devcontainer/specdojo-routine.cron`・`tools/grade/run-per-document.sh`・`.github/workflows/check-run-record-layout.yml`・`.github/workflows/deploy.yml`（116〜117 行目）・`tools/validate-orchestrator-sync.mjs` と、hook から呼ぶコマンド |
| スケジュール | prj-0002 の PJR-7QR8 と、別の Windows の端末で本体に prj-0002 を置く並びの前提。v0.13.0（PJR-79FE）に含める                                                                                                                                                                                 |
| コスト       | hook のコマンドに複数の project を順に検査する指定を足す実装と、保護された設定の反映                                                                                                                                                                                                        |
| 品質         | どの project を本体に置いた checkout でも、hook・CI・routine が動く                                                                                                                                                                                                                         |
| 関係者       | DEV（実装）、OPS（保護された設定の反映）、prj-0002 のオーケストレーター                                                                                                                                                                                                                     |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                  |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 本体の hook・設定・CI・routine が、prj-0001 だけを持つ checkout を前提に `--project prj-0001` やパスを決め打ちしている                                                                                                                                                                |
| 対応策   | 案 A（利用者の判断、2026-12-05）: その作業ツリーの設定で外部でない project を対象にする。hook の glob は `docs/ja/projects/*/…` に広げ、コマンドの側で、設定にある project のうち `sync` を有効にしたものだけを検査する。`--project` の決め打ちは `current_project`（解決順）に任せる |
| 依存事項 | 保護された設定（`lefthook.yml`・`.specdojo/index-config.yaml`・workflow）の反映は、利用者の承認のもとオーケストレーターが feature ブランチで行う                                                                                                                                      |
| 完了条件 | 下の一覧                                                                                                                                                                                                                                                                              |

完了条件:

- 個票の入力と次の箇所の決め打ちを洗い出し、直すもの・直さないもの（理由つき）を表にする: `lefthook.yml` の 9・14〜15・106 行目、`.specdojo/index-config.yaml` の 26 行目、`.devcontainer/specdojo-routine.cron` の 14 行目、`tools/grade/run-per-document.sh` の既定、`.github/workflows/check-run-record-layout.yml` の 25 行目、`.github/workflows/deploy.yml` の 116〜117 行目、`tools/validate-orchestrator-sync.mjs`、`.github/workflows/onboarding.yml`（新しいリポジトリの検証として直さない見込みを確かめる）。
- hook から呼ぶコマンド（`git --warn-unlocked`・`register branch-guard`・pre-push の記録の検査など）に、設定にある外部でない project を順に検査する指定（例: `--all-projects`）を足すか、`--project` を省いたときの解決で足りるようにする。`sync` を有効にしていない project は登録簿のブランチの検査から外す。指定の名前は既存のコマンドに合わせて決め、理由を書く。
- prj-0001 だけを持つ今の checkout（prj-0001 の develop）では、hook・CI・routine の動きが変わらない。
- prj-0001 を外部の project にし、別の project を主にした設定（prj-0002 の PJR-7QR8 の形）の一時的な checkout で、pre-commit と pre-push の hook が止まらないことを、統合テストで確かめる。
- 保護された設定（`lefthook.yml`・`.specdojo/index-config.yaml`・`.github/workflows/*`・`.devcontainer/*`）は executor が変えず、変更の全文の案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
