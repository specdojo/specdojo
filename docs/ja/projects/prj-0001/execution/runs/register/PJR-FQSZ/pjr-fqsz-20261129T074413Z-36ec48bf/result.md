---
specdojo:
  id: prj-0001:xer-pjr-fqsz-20261129t074413z-36ec48bf
  type: exec-result
  task_id: PJR-FQSZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FQSZ/pjr-fqsz-20261129T074413Z-36ec48bf/plan.md
  started_at: "2026-11-29T07:44:24.686Z"
  completed_at: "2026-11-29T07:46:44.972Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- kata-guide と practice-system-composition-guide に `kata_locale` の 1 文を足し、旧配置の記述を実装（0.10.0 でも読まれている）に合わせて直した。個票の作業内容・対応結果を更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/kata-guide.md`: 変更、+3 / -1 行
- `docs/ja/specdojo/guides/practice-system-composition-guide.md`: 変更、+3 / -1 行

## 3. 申し送り

- 設定リファレンスとコマンドリファレンスにも「0.4.4 のあいだ」の文言が残る。完了条件で対象外のため未修正。X-3 の「1 文書に正本を置いて他は参照にする」とあわせて別の todo で直す。
- 旧 docs/ja/kata/ の読み取りは src/kata/authoring.ts と src/kata/command.ts で今も有効。ガイドは版の限定を外し「移行互換として今も読む」とした。廃止時期は未定のため書いていない。
- CHANGELOG に書く事項: なし（文書の記述を実装に合わせただけ）。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
