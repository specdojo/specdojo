---
specdojo:
  id: prj-0001:xer-pjr-5t8b-20261129t075607z-e4c809f9
  type: exec-result
  task_id: PJR-5T8B
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5T8B/pjr-5t8b-20261129T075607Z-e4c809f9/plan.md
  started_at: "2026-11-29T07:56:13.065Z"
  completed_at: "2026-11-29T07:59:38.694Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- project-move-guide を P1・P3・P4・P5 に合わせて修正し、個票の作業内容・対応結果（CHANGELOG 小節を含む）を記入した。P4 は実機未確認。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/project-move-guide.md`: 変更、+32 / -7 行

## 3. 申し送り

- P4（専用ブランチの扱い）は register-operation-guide・command-reference・設定リファレンスの記述と src/project/move-check.ts が sync を点検しない点を根拠に書いた。移行先での register branch-push の手順は実機未確認のため、人による確認が必要。
- project move --check は専用ブランチを点検しないため、ガイドでは手で確かめる手順にした。点検の拡張は別 todo の候補。
- P2（register build など）は現行ガイドが既に build --only を使っており、この todo では直す箇所が無かった。
- CHANGELOG に書く事項: 区分 Documentation、project-move-guide を project move --check と専用ブランチ（sync）の運用に合わせた。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
