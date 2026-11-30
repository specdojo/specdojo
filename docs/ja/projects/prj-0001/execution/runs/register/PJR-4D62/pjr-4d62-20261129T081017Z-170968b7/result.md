---
specdojo:
  id: prj-0001:xer-pjr-4d62-20261129t081017z-170968b7
  type: exec-result
  task_id: PJR-4D62
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4D62/pjr-4d62-20261129T081017Z-170968b7/plan.md
  started_at: "2026-11-29T08:10:33.809Z"
  completed_at: "2026-11-29T08:14:51.153Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- docs-editing-guide（E2〜E5）と remote-host-development-guide（R1〜R4）を実装に合わせて修正し、個票の作業内容・対応結果を更新した。E6・R5 は突き合わせの結果、記述が正しく変更なし。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-editing-guide.md`: 変更、+13 / -7 行
- `docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更、+6 / -4 行

## 3. 申し送り

- 判断: remark を schema 検査の唯一の手段として推奨維持し、markdownlint との使い分けを docs-editing-guide に追記した。
- 判断: R3（remoteEnv・shutdownAction の 2 節）は削らず旧版向けと明記して残した。
- 未確認: SpecDojo 拡張の Marketplace 公開状況は外部の状態で確かめられないため、既存の「公開していない」の記述を維持した。公開時は 1.1 節の手順の差し替えが要る。
- E6（Mermaid 12・ELK 既定）と R5（gh の権限）は突き合わせの結果、記述が実装と一致するため変更なし。
- CHANGELOG に書く事項: なし。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
