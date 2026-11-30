---
specdojo:
  id: prj-0001:xer-pjr-je7c-20261129t234732z-a06d5e1f
  type: exec-result
  task_id: PJR-JE7C
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JE7C/pjr-je7c-20261129T234732Z-a06d5e1f/plan.md
  started_at: "2026-11-29T23:47:37.421Z"
  completed_at: "2026-11-29T23:51:57.358Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- trc-requirements-to-tests の rulebook と sample を tag 生成ビューへ改訂し、個票の作業内容・対応結果（PJR-RJV2 確認、CHANGELOG 事項含む）を更新した。型の grade は executor では流していない。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/trc-requirements-to-tests-rulebook.md`: 変更、+58 / -59 行
- `docs/ja/specdojo/samples/trc-requirements-to-tests-sample.md`: 変更、+52 / -61 行

## 3. 申し送り

- 決めた内容: tag の書式は `@req:&lt;要求文書ID&gt;:&lt;項目ID&gt;`（Playwright の tag は @ 始まりが必要なため）。充足状況は、カタログ概要が割り当てた段に有効なテスト（skip・fixme でない）があるかで判定し、テストの合否は扱わない。
- 生成コマンドは PJR-32BZ に委ね、rulebook の `_UNDECIDED_` はそれで解消した。recipe・template は追加しない。
- PJR-RJV2 の論点は要求→テストについて満たされる。要求→仕様（`trc-requirements-to-specs`）は対象外で残る。全件レビューの trc の sample の段の扱いは PJR-RJV2 の決定に委ねる。
- CHANGELOG に書く事項（Changed）: `trc-requirements-to-tests` の型を、テストコードの tag から生成するビューに改め、「トレース」の表と `trace_key` を廃止した。個票の対応結果の「CHANGELOG に書く事項」にも記載済み。
- 残課題: 型の grade（opus）を統合後にオーケストレーターが流す。atc・stc の rulebook と sample に「トレース」の表と `trace_key` の記述が残り、PJR-0GMT で改訂する。`dct-test-specs.yaml` の目録は変えていない。
- 保護された設定は変更していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
