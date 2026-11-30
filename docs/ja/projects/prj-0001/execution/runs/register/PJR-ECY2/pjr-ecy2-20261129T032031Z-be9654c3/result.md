---
specdojo:
  id: prj-0001:xer-pjr-ecy2-20261129t032031z-be9654c3
  type: exec-result
  task_id: PJR-ECY2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ECY2/pjr-ecy2-20261129T032031Z-be9654c3/plan.md
  started_at: "2026-11-29T03:20:36.443Z"
  completed_at: "2026-11-29T03:26:30.513Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 対象 8 本のガイドを今の CLI・リファレンス・運用ガイドと照らし、個票の対応結果にガイドごとの調査表、修正 todo の分け方の案、CHANGELOG に書く事項（なし）を記載した。ガイドとほかの文書は変更していない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 判断: ryu-guide の `catalog-planning`・`strategy-planning` の欠落は、ほかのガイドに説明があるため、実装の欠落ではなく説明の不足として扱った。
- 判断: kata の旧配置を「0.4.4 のあいだ」読むという記述は、旧配置を今も読むかを実装で確かめられなかったため、古いと判定せず「未確認」とした（KG-2・PC-2）。対応する 4 文書で重複しているため、確認後にまとめて直す。
- 判断: waza-guide の「講評 = `review`」（WG-3）は用語の決定（PJR-SV58）と重なるため、直し方を決めず「未確認」とした。
- 未確認: `exec scheduler` が `npx specdojo exec --help` の一覧に出ない理由（QS-4）。CLI 側の意図を確認する。
- 未確認: orchestrator-operation-guide の Codex 拡張と `agy` の説明（OG-4・OG-5）。公式文書または agy を使える環境で再確認する。
- 次の作業: orchestrator が個票 5.3 の案 A〜H から修正の todo を起票し、indie に見せる（作業内容の No.4）。
- ディレクトリレイアウトリファレンスも `execution/runs/&lt;origin&gt;/` を描いていない。ガイドの修正の案 D に含めた。
- 作業内容の表の No.3（`lint:md`・`validate:history-links` と親の検証）は、親 runner が実行するため `open` のままにしている。No.4 は orchestrator の作業のため `open` のままにしている。
- 適用外の検証: `npm run lint:md`（親 runner の検証（lint-md）として実行されるため、executor では実行しない。）
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
