---
specdojo:
  id: prj-0001:xer-pjr-epys-20261130t171010z-43b4d25b
  type: exec-result
  task_id: PJR-EPYS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-EPYS/20261130T171010Z-43b4d25b/plan.md
  started_at: "2026-11-30T17:10:16.177Z"
  completed_at: "2026-11-30T17:20:52.268Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- bps-derived-project-scoped・bps-derived-document-wide・bps-derived-standalone を新規作成し、PJR-EPYS 個票を更新した。executor 担当の整形・検証は成功。result と登録簿の状態は変更していない。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/030-business-model/bps-derived-document-wide.md`: 追加、+103 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md`: 追加、+104 / -0 行
- `docs/ja/product/010-business-specs/030-business-model/bps-derived-standalone.md`: 追加、+104 / -0 行

## 3. 申し送り

- 統合後の型 grade は、個票の指示に従いオーケストレーターが実行する。個票の作業内容 No 6 は理由付きで open とした。
- 親検証は runner が実施する。個票の作業内容 No 5 は理由付きで open とした。result は reporter・runner が記入する。
- 判断: 現行 CDFD が進捗報告の生成ビューを P-10 から除外するため、実行情報の再計算は P-04、進捗表示は P-09 に委ねた。廃止済みの旧 CDFD に含まれた成果物本体の材料化も、現行 sf-index の SF-PLAN-01 に合わせて対象外とした。
- 仮定: 現行 CDFD に個別プロセス一覧がないため、カタログの概要から P-10-01=対象確定、P-10-02=生成、P-10-03=閲覧提供と仮に対応付けた。CDFD の定義確定後に再照合する。
- 未決: bes-derived-content-requested の明示要求と更新要求が重なる場合の件数・識別規則、および実際の閲覧の証跡は未確定。推測で補わず各 BPS と個票に記録した。
- PJR-AK5V への材料: SF-VIEW-02 の BPS 欄は project-scoped 1件のみ。残り2文書の対応と、カタログ・登録簿表示の SF-PLAN-01・SF-REG-01 との責務のまたがりを照合する。sf-index・bes-index・カタログは変更していない。
- CHANGELOG に書く事項は「なし」と個票に記録した。
- 適用外の検証: `npm run validate:schema:file`（executor の変更は Markdown 4文書のみで、YAML ファイルを変更していない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
