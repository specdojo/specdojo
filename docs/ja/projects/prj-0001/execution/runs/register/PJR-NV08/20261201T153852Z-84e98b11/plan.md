---
specdojo:
  id: prj-0001:xep-pjr-nv08-20261201t153852z-84e98b11
  type: exec-plan
  rulebook: none
  task_id: PJR-NV08
  name: "プロセスグループ別の CDFD をカタログに定める"
  mode: edit
  status: ready
  project_id: prj-0001
  origin: register
  owner: BA
  approach: catalog-planning
  targets:
    - domain:data-flow
---

# Edit Plan: PJR-NV08 カタログの判定計画と生成

## 1. このフェーズで行うこと

dct-data-flow に、全体概要の 7 つのプロセスグループに対応するプロセスグループ別の CDFD を定め、古いグループ分けのアーカイブの項目を整理する。

対象単位・参照資料・実行コマンド・完了条件は「個票の追加完了条件」に展開する。

- result: `docs/ja/projects/prj-0001/execution/runs/register/PJR-NV08/20261201T153852Z-84e98b11/result.md`

## 2. 完了手順

1. 参照する kata・既存カタログと個票を読み、追加完了条件の手順を実行する。
2. 共通規約に従って必要な整形・静的検査を行う。
3. 個票の作業内容・対応結果を更新し、実行記録に判断根拠・変更ファイル・検証結果を残す。pipeline の executor は result を編集せず報告へ記入する。

## 3. 異常終了の条件

- 入力不足、対象不明、解消できない判定事項、生成・検査失敗があれば停止し、理由と次のアクションを報告する。
- 登録簿と個票のステータスを変更しない。

## 個票の追加完了条件

次の生成手順・完了条件と、個票が定める追加条件を満たす。

### 作業単位と既存カタログ

対象: `domain:data-flow`（project: `prj-0001`）。既存カタログは読み取り、scope と依存関係の判断に取り込む。

- `prj-0001:dct-architecture`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-architecture.yaml`（domain: `architecture`）
- `prj-0001:dct-business-acceptance-criteria`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-business-acceptance-criteria.yaml`（domain: `business-acceptance-criteria`）
- `prj-0001:dct-business-model-bes`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-business-model-bes.yaml`（domain: `business-model`）
- `prj-0001:dct-business-model-bps`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-business-model-bps.yaml`（domain: `business-model`）
- `prj-0001:dct-business-model-br`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-business-model-br.yaml`（domain: `business-model`）
- `prj-0001:dct-current-state`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-current-state.yaml`（domain: `current-state`）
- `prj-0001:dct-data-flow`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-flow.yaml`（domain: `data-flow`）
- `prj-0001:dct-data-model-bdd`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-model-bdd.yaml`（domain: `data-model`）
- `prj-0001:dct-data-model-ccd`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-model-ccd.yaml`（domain: `data-model`）
- `prj-0001:dct-data-model-cdsd`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-model-cdsd.yaml`（domain: `data-model`）
- `prj-0001:dct-data-model-cdt`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-model-cdt.yaml`（domain: `data-model`）
- `prj-0001:dct-data-model-stsd`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-model-stsd.yaml`（domain: `data-model`）
- `prj-0001:dct-external-interface-specs`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-external-interface-specs.yaml`（domain: `external-interface-specs`）
- `prj-0001:dct-glossary`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-glossary.yaml`（domain: `glossary`）
- `prj-0001:dct-impact-analysis`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-impact-analysis.yaml`（domain: `impact-analysis`）
- `prj-0001:dct-kata`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-kata.yaml`（domain: `kata`）
- `prj-0001:dct-migration-planning`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-migration-planning.yaml`（domain: `migration-planning`）
- `prj-0001:dct-non-functional-requirements`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-non-functional-requirements.yaml`（domain: `non-functional-requirements`）
- `prj-0001:dct-operations`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-operations.yaml`（domain: `operations`）
- `prj-0001:dct-planning`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-planning.yaml`（domain: `planning`）
- `prj-0001:dct-project-definition`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-project-definition.yaml`（domain: `project-definition`）
- `prj-0001:dct-project-management`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-project-management.yaml`（domain: `project-management`）
- `prj-0001:dct-system-acceptance-criteria`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-system-acceptance-criteria.yaml`（domain: `system-acceptance-criteria`）
- `prj-0001:dct-system-design`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-system-design.yaml`（domain: `system-design`）
- `prj-0001:dct-system-functions`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-system-functions.yaml`（domain: `system-functions`）
- `prj-0001:dct-test-specs`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-test-specs.yaml`（domain: `test-specs`）
- `prj-0001:dct-user-interface-model`: `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-user-interface-model.yaml`（domain: `user-interface-model`）

### 参照する実践の型

- rulebook: `docs/ja/specdojo/rulebooks/dct-rulebook.md`
- recipe: `_MISSING_`
- sample: `docs/ja/specdojo/samples/dct-sample.yaml`
- template: `_MISSING_`

### 判定・生成手順と完了条件

- domain の雛形: `specdojo:dct-data-flow-template`（`docs/ja/specdojo/templates/dct-data-flow-template.yaml`）

1. `specdojo catalog plan prompt --project prj-0001 --domain data-flow` を実行し、その入力文書・判定規約に従う。データフローがない場合は、個票が指定する上流資料を `--input <path>` で明示する。入力不足なら停止して必要資料を申し送る。
2. agent の判定を YAML に出力する。インスタンス・根拠・除外・未確定事項を記録する。既存カタログと kata を優先して参照し、テンプレート由来の構造を独自に再作成しない。
3. `specdojo catalog plan scaffold --project prj-0001 --domain data-flow --from <agent-output>.yaml` で `docs/ja/projects/prj-0001/010-deliverables-catalog/plans/dct-plan-data-flow.yaml` に検証保存する。prompt に入力を追加した場合は同じ `--input` を渡す。
4. `specdojo catalog plan validate --project prj-0001 --domain data-flow` を通す。blocking な `open_questions` を解消する。
5. `specdojo catalog scaffold --project prj-0001 --domain data-flow --plan` で `dct-data-flow.yaml`（物理分割時は全 part）を生成する。`dct-index.yaml` の `size` がない場合は個票の範囲に合わせて `--size <small|medium|large>` を明示する。既存ファイルは差分を確認し、必要な場合だけ `--force` を使う。
6. `specdojo catalog validate --project prj-0001` を通す。先に `dct-index.yaml` の全 domain の索引を整備し、生成した domain を登録する（物理分割も同じ domain の一項目とする）。判定計画とカタログの保存、参照・依存・完了条件の整合を完了基準とする。
7. `evidence_refs` がある成果物は参照先を読み、状態遷移・判定・検証の本体を含むファイルが参照にあるか確認する。re-export だけのファイルを根拠にせず、転送先をたどって本体を特定する。不足する本体の参照を補い、`catalog validate` を再実行する。確認した本体のパス・判断根拠・未確認範囲を記録する。
8. 個票の作業内容・対応結果と実行記録に判断・検証結果を記録する。todo の close は runner と人が行う。close 後の `dashboard build` がカタログの状態を導出する。`tml-index.yaml` は変更しない。

- 成果物カタログ `dct-data-flow` に、全体概要の CDFD（`cdfd-overview`）の 7 つのプロセスグループに対応するプロセスグループ別の CDFD を、1 グループ 1 項目で定める。`local_id`・名前・置き場（カタログの `base_path` の下）・rulebook（`specdojo:cdfd-rulebook`）・実装の根拠（`evidence_refs`）を書く。`local_id` は短く分かりやすい名前にし、`T-CDFD-PROCESS-GROUPS-<local_id>-<段>` が長くなりすぎないかは気にしなくてよい（長い ID は schedule が短くする）。
- 古いグループ分けの項目（置き場が `/archive/ja/product/trash/` のもの）の扱いを決める。新しい 7 項目と対応するものは置き換え、対応しないものはカタログから外すか、アーカイブのまま残すかを executor が決め、理由を個票の対応結果に書く。ユースケース別の CDFD（`cdfd-uc-*`）と全体概要は変えない。
- 全体概要の CDFD の「詳細 CDFD 一覧」の章を、新しい 7 項目に合わせる（文書の中身はまだ作らない）。
- `npm run validate:catalog`（または `catalog validate`）・`npm run -s lint:md`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の計画のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 再開の指示（2026-12-01T16:12:34.587Z）

利用者が再開の前に足した指示である。これまでの申し送りとあわせて、この指示に従って作業を続ける。

- 親の検証 validate-schema が落ちた。新しく作った docs/ja/projects/prj-0001/010-deliverables-catalog/plans/dct-plan-data-flow.yaml の先頭に yaml-language-server の $schema の行が無い。ほかの YAML と同じ形で、docs/specdojo/schemas/v1/dct-plan.schema.yaml を指す相対パスの $schema の行を先頭に足し、npm run validate:schema が通ることを確かめる。ほかの成果物は変えなくてよい。

`共通規約 sha256:e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e` `docs/ja/projects/prj-0001/execution/conventions/e7dd6ff2a0dec2f12ed4ffc905cd185aca2d6f9c3922c56a249c88cb45b2a14e.txt`
