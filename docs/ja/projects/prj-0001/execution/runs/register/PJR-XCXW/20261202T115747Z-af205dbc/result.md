---
specdojo:
  id: prj-0001:xer-pjr-xcxw-20261202t115747z-af205dbc
  type: exec-result
  task_id: PJR-XCXW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XCXW/20261202T115747Z-af205dbc/plan.md
  started_at: "2026-12-02T11:57:54.466Z"
  completed_at: "2026-12-02T12:03:33.190Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- change-scope の本文推定で、バッククォート内の Git ref 名（ブランチ・remote 追跡ブランチ・タグ）を除外し（ref を一覧できないときは従来どおり残す）、ルートの名前.拡張子 はファイルが実在するか既知の拡張子のときだけ範囲に入れるようにした。単体・統合テストを追加し、exec 運用ガイドと個票の対応結果（CHANGELOG の文案を含む）を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: 変更、+3 / -1 行
- `src/exec/run/change-scope.ts`: 変更、+50 / -5 行
- `tests/src/exec/run/change-scope.integration.test.ts`: 変更、+21 / -0 行
- `tests/src/exec/run/change-scope.test.ts`: 変更、+53 / -0 行

## 3. 申し送り

- CHANGELOG に書く事項（個票の対応結果に記載）: 区分 Fixed。文案「`exec run` の変更範囲の推定が、バッククォート内のブランチ名・タグ名（Git の ref に一致する語）と `it.fails` のようなコードの語をパスとして予約しなくなり、関係のない項目が順番待ちにならなくなった（PJR-XCXW）。」
- テスト用に `inferChangeScope` に任意の引数 `gitRefNames` を追加した（git の境界を差し替えるため）。
- 既知の拡張子と重なる語（例: `node.js`）は範囲に入る。範囲を広めに取る安全側の誤りとして許容した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
