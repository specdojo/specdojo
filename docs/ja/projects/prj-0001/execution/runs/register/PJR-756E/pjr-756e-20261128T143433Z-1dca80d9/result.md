---
specdojo:
  id: prj-0001:xer-pjr-756e-20261128t143433z-1dca80d9
  type: exec-result
  task_id: PJR-756E
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-756E/pjr-756e-20261128T143433Z-1dca80d9/plan.md
  started_at: "2026-11-28T14:34:42.310Z"
  completed_at: "2026-11-28T14:50:13.776Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cdfd-d2-rulebook に図の種類ごとの描き方（全体概要: 業務のまとまりの囲み、プロセスグループ別: 担当のレーン・記録・保管・手順番号、ユースケース別: `sequence_diagram`）を足し、禁止事項を理由付きの表にした。主の CDFD rulebook 3 つの記述を合わせ、3 つの sample の図を業務の中身を変えずに描き直した。個票の作業内容と対応結果（決定理由・残課題・CHANGELOG の文案）を更新した。全 D2 ブロックが d2 v0.9.0（ELK）で描けることを確かめた。

## 2. 変更ファイル

- `docs/ja/specdojo/rulebooks/cdfd-d2-rulebook.md`: 変更、+179 / -44 行
- `docs/ja/specdojo/rulebooks/cdfd-overview-rulebook.md`: 変更、+3 / -2 行
- `docs/ja/specdojo/rulebooks/cdfd-rulebook.md`: 変更、+1 / -0 行
- `docs/ja/specdojo/rulebooks/cdfd-uc-rulebook.md`: 変更、+2 / -2 行
- `docs/ja/specdojo/samples/cdfd-overview-sample.md`: 変更、+69 / -51 行
- `docs/ja/specdojo/samples/cdfd-sample.md`: 変更、+125 / -62 行
- `docs/ja/specdojo/samples/cdfd-uc-sample.md`: 変更、+7 / -7 行

## 3. 申し送り

- レーンは grid-rows / grid-columns の帯にせず、direction: down の ELK 配置で担当の囲みを見えない線の順に上から並べた。d2 v0.9.0 で格子を試すと、セルをまたぐ線が直線で引かれ、ほかのノードやレーンを横切ったため。帯の形が要るかは indie が文書サイトで確かめて決める（個票の作業内容 5）。
- データストアと物理保管はレーンに入れず、一番下の「記録・保管」（`store_area`、破線の枠）にまとめた。外部主体と他グループの委譲先はその主体のレーンに置いた。イベントは出来事を起こした担当のレーンに置き、起こした担当を決められない出来事は起動するプロセスのレーンに置いた。
- 手順の番号は線一本に一つ振り、データストアの参照・更新と起動条件も数えた。分岐後は経路ごとにまとめて続きの番号を振り、経路ごとの範囲を図直後の注記に書いた（P-02: 受入品の経路 14〜19、返品の経路 20〜26）。
- ユースケース別の開始・終了の出来事は、一番左・一番右の六角形の縦の線にした。D2 の sequence diagram のノートは六角形にならないため。上からの並びが順序を表すので番号は付けず、groups・spans は使わない。
- 全体概要のまとまりの名前（「商品の流れ」: 仕入・販売・在庫、「つけと締め」: 顧客・締め）は図のために新たに付けた。一つのグループだけを囲むまとまりは作らない決まりにした。
- P-02 の図は縦に長くなった（2081×4993、元は 2147×3268）。幅は元とほぼ同じ。
- 範囲外の残課題: template（cdfd-overview-template・cdfd-template・cdfd-uc-template）と recipe は変えていない。cdfd-uc-template の D2 の骨組みは direction: down のままで rulebook の `sequence_diagram` と食い違い、cdfd-template にもレーンと番号の骨組みがない。別の todo でそろえる。
- CHANGELOG に書く事項（個票の対応結果にも記載）: 区分は「型と文書」。行の文案: CDFD の D2 記法ルールに図の種類ごとの描き方を足しました。全体概要は業務のまとまりで囲み、プロセスグループ別は担当のレーンと受け渡しの手順番号で、ユースケース別は `sequence_diagram` で描きます。全体概要・プロセスグループ別・ユースケース別の rulebook と 3 つの sample をこの描き方に合わせました（PJR-DM1N、PJR-756E）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
