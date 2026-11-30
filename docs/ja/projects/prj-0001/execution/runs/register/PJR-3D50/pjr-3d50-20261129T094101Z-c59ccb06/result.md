---
specdojo:
  id: prj-0001:xer-pjr-3d50-20261129t094101z-c59ccb06
  type: exec-result
  task_id: PJR-3D50
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3D50/pjr-3d50-20261129T094101Z-c59ccb06/plan.md
  started_at: "2026-11-29T09:44:39.693Z"
  completed_at: "2026-11-29T09:50:10.341Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- README.md を英語化し、日本語本文を README.ja.md へ移して、両方の頭に絶対 URL の言語リンクを置いた。個票の作業内容と対応結果を更新した。README.ja.md は npm パッケージに同梱されない。package.json は保護された設定のため変更せず、案を handoff に書いた。

## 2. 変更ファイル

- `README.md`: 変更、+110 / -117 行
- `README.ja.md`: 追加、+273 / -0 行

## 3. 申し送り

- npm pack --dry-run の結果、README.ja.md は同梱されない。package.json の files は README.md のみのため。同梱する場合は indie の承認のもとオーケストレーターが files に "README.ja.md" を足す。不要なら変更なし。
- package.json の description の案（PJR-3FPD の案と同じ）: A dojo for Continuous Specification Engineering (CSpE), the discipline of keeping specifications and designs current: record decisions with a register, author specs with kata, verify them through grading, and keep sharpening them with AI. 反映は indie の承認のもとオーケストレーターが行う。
- CHANGELOG に書く事項: 区分は Changed。文案は「README を英語の README.md と日本語の README.ja.md に分け、頭に言語を切り替えるリンクを置いた」。CHANGELOG.md は変えていない。
- 判断: 英語の概要の節は独立した節にせず冒頭の説明へ取り込んだ。英語版のない文書サイトのページは日本語ページへリンクし (Japanese) と付けた。README.md の相対リンクは元のまま残した。
- README の節や文言を参照する文書・テスト・スクリプトは見つからず、直したものはない。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）
- 最上位に追加したファイル: `README.ja.md`

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
