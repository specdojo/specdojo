---
specdojo:
  id: prj-0001:xer-pjr-4efh-20261129t040332z-86d81b98
  type: exec-result
  task_id: PJR-4EFH
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4EFH/pjr-4efh-20261129T040332Z-86d81b98/plan.md
  started_at: "2026-11-29T04:03:38.018Z"
  completed_at: "2026-11-29T04:17:56.233Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-4EFH は調査を終え、個票（作業内容・対応結果・関連ドキュメント）だけを更新した。コードと設定は変えていない。ただし add/update/close を --commit 付きで通しで流す計測はしていない。表の数字は、実際の専用ブランチの worktree で各段の処理を書き込みなしで 1 つずつ測り、1 件あたりの回数をコードから数えて足した推定（約 32〜38 s。ext4 なら約 15 s）。原因の主なものは、worktree がホストの bind mount にあること（git status 1.3〜1.5 s 対 0.07 s）と、hook の index-build・register-build・catalog-validate が全体を作り直すこと（hook の全体 11.7〜16.3 s）。案 5 つとその効果・影響、通しで測り直す手順を個票に書いた。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 決めたこと: add/update/close を --commit 付きで通しで流す計測はしなかった。sandbox では clone も、本体リポジトリの .git（専用ブランチの worktree はこの中にある）への書き込みも、GitHub への push もできない。本物の登録簿に測定用の項目を作って push するのも、調査を超えた副作用になる。代わりに、実際の専用ブランチの worktree で各段の処理を書き込みなしで測り、回数をコードから数えて合計を推定した。測定用の項目は作っていないので、reject で片づけるものはない。
- 人の手当て: 個票の対応結果「通しの測り直し」のコマンド（`GIT_TRACE2_PERF` を付けた register add・update・reject の --commit）を、ホストの側の本体リポジトリで流してほしい。推定の 32〜38 s が合うか、PJR-6V26 の update が 120 s を超えた原因（未確認）を確かめる。
- 起票の判断（indie）: 案 1〜5 を、それぞれ --from PJR-4EFH を付けた todo にするか決めてほしい。案 1（専用ブランチの commit で index-build・register-build・catalog-validate を飛ばす）は lefthook.yml の変更、案 2（worktree の置き場を ext4 にできる設定）は .specdojo/ または .devcontainer/ に関わるので、どちらも案として書いただけである。
- ついでに見つけたこと: 専用ブランチの worktree には `node_modules/tsx` が無いため、pre-push の tools/check-register-push.mjs と tools/check-run-record-layout-push.mjs が飛ばされている。手元の push では検査が効いておらず、残っているのは CI の検査だけである。
- 人の確認が必要: `GIT_TRACE2_PERF=&lt;file&gt; time npx specdojo register add|update|reject --project prj-0001 ... --commit`（Run on the host side the end-to-end --commit timing written in the ticket section 「通しの測り直し」 to confirm the estimated breakdown; the sandbox cannot write the shared .git or push to GitHub.）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
