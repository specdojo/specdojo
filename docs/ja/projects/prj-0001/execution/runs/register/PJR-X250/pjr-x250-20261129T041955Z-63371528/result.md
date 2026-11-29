---
specdojo:
  id: prj-0001:xer-pjr-x250-20261129t041955z-63371528
  type: exec-result
  task_id: PJR-X250
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-X250/pjr-x250-20261129T041955Z-63371528/plan.md
  started_at: "2026-11-29T04:20:00.870Z"
  completed_at: "2026-11-29T04:26:54.185Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 対象 7 ガイドを今の CLI・リファレンス・CHANGELOG・コードと照合し、ガイドごとの表、修正 todo 9 件の分割案、CHANGELOG 事項「なし」を個票の対応結果に書いた。ガイドと他の文書は変更していない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 個票の 5.9 に修正 todo の分割案 T1 から T9 を書いた。orchestrator が indie に見せて起票を決める（作業内容の行 4 は open のまま）。
- 決めたこと: `register build`・`dashboard build`・`index build` などの内部互換の入口は、動くため誤りではなく「推奨の入口と違う」と判定した（G2・P2・E1・G1）。
- 決めたこと: S2 は、ガイドとリファレンスの `runs/` の食い違いのうちリファレンス側（`directory-layout-reference`）が古いと見て、ガイドではなくリファレンスを直す案にした。直す側は todo で確定する。
- 決めたこと: 配布するガイドが本体の script（`worktree:sync`・`docs:build`・`npm run check`）や prj-0001 の個票 id を指す点は、利用者の環境で動かない可能性として拾った。意図した記述なら、本体の開発者向けと明記する方向にする。
- 決めたこと: 版固有の `release-v0-3-0-migration-guide` を残すか削るかの方針が無いため、V6 を直す量「大」として T4 で decision を先に置く案にした。
- 決めたこと: `docs-structure-guide` の `ryu-guide` への参照は「実践の進め方」の言い方に当たるため、拾わなかった。
- 未確認: E6（docs-site の Mermaid/ELK）、R5（`gh` の権限の説明）、V5 の公開手順の正本、`kata list` の `SOURCE` の出力、`pipeline-state.json` の `stages.integrate.repos` と `SPECDOJO_REPO_&lt;NAME&gt;`、`xrp-*`・`xrr-*` の中身、actor の nickname の一部。これらは古いとは判定していない。
- CLI の help の文言（`register --help` の `pjr-index.md`）は、ガイドの todo ではなく別の小さな todo として起票する案。
- 担当・期限は未定のまま。個票の入力どおり、置き換えていない。
- 適用外の検証: `npm run lint:md`（親 runner が実行する許可済みの検証。親の結果が正）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
