---
specdojo:
  id: prj-0001:pjr-pbkp-bps-register
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-30T14:32:24Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-05T23:03:33Z"
  conclusion: BPS の文書（register-required・register-response・register-resume-audit）を作り、型の grade がすべて pass した
  derived_from:
    - PJR-AK5V
---

# PJR-PBKP 登録簿定義（P-02）の BPS を作る

## 1. 概要

業務プロセス領域 P-02 の BPS（bps-register-required・bps-register-response・bps-register-resume-audit）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-register-required`・`bps-register-response`・`bps-register-resume-audit` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-02 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                   | 担当               | 状態 | メモ                                                                                                             |
| --- | -------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------------------------------------------- |
| 1   | カタログ・型・関連設計と現行動作の照合 | BA                 | done | 配置・ID・領域・イベントと、コマンド・runner・ガイド・PJR-EWZG の記録を照合した                                  |
| 2   | P-02 の BPS 3件の作成                  | BA                 | done | 起票、対応結果の反映、再開・監査・識別復旧を draft で作成した                                                    |
| 3   | 分岐・例外・検証条件と照合材料の確認   | BA                 | done | トリガーから成果までをたどり、未確定事項と仕様差異を5章に記録した                                                |
| 4   | 整形・カタログ・履歴・登録簿の検査     | BA                 | done | Prettier、カタログ検証、履歴リンク検証、登録簿の整合検査・再生成が成功した。指定された親検証は runner が実行する |
| 5   | 型の grade                             | オーケストレーター | open | agent を起動するため executor では実施しない。統合後に3文書を対象として流す                                      |

## 5. 対応結果

### 5.1. 実施内容と根拠

- カタログ `dct-business-model-bps` の配置に従い、`docs/ja/product/010-business-specs/030-business-model/` に [[bps-register-required|登録簿・必須プロセス]]、[[bps-register-response|登録簿・対応・調査]]、[[bps-register-resume-audit|登録簿・再開・監査・ID復旧]] を作成した。いずれも `type: flow`、`status: draft`、`rulebook: specdojo:bps-rulebook` とし、確認した先行成果物 `bes-index` だけを `based_on` に記載した。
- bps-rulebook と template の構成に沿って、開始・終了、責任、入出力、条件分岐、停止範囲と再開条件、正常・条件付き・例外の検証条件を記載した。処理表は業務上の活動と受け渡しで記述した。
- 復元の根拠は登録簿・exec の運用ガイド、`src/register/` の起票・状態遷移・履歴・再採番、`src/exec/` の登録簿実行・再開・同期・post-review。記録例は [[prj-0001:pjr-ewzg-register-resume-ticket-edits-lost|PJR-EWZG]]、`events/pjr-ewzg.yaml`、実行記録 `execution/runs/register/PJR-EWZG/pjr-ewzg-20261116T112739Z-1829802f/result.md` とした。実行記録は当該 run の証跡として参照し、現行動作は実装とガイドで確認した。

### 5.2. 判断した点と PJR-AK5V への照合材料

- 3文書とも領域 `P-02`、システム化機能は sf-index の `SF-REG-01`（登録簿管理）に対応する。起票では bes-index の `bes-register-item-found`・`bes-decision-made` を使用し、対応・再開・監査は既存項目の後続処理として扱った。BES にないイベント ID は追加していない。sf-index が主要業務プロセスとして挙げる BPS は `bps-register-required` だけなので、残る2文書の割当てを一覧へ明示する必要性は PJR-AK5V で判断する。
- 個別番号: カタログの3件はいずれも `P-02-01` を挙げるが、現行の cdfd-overview と cdfd-uc-register に個別番号はない。新 BPS の処理表は確認できる `P-02` とし、required の `U-01` に `_UNDECIDED_` と根拠を残した。番号を BPS だけで新設しない判断である。PJR-AK5V で CDFD とカタログの対応を確定する。
- 完了判断: bps-task-completion・cdfd-uc-register は人間の完了判断を定めるが、現行 `src/exec/run/register-post-review.ts` と exec-operation-guide 2.7 は、post-review が完了可能で作業表に不備がなく runner 実装の変更でない todo・issue を自動 close する。人間の承認をどの証跡で満たすかは、この確認範囲では確定しない。response の `U-01` に `_UNDECIDED_` として残し、P-02 は結果の引き渡しまでとした。PJR-AK5V で既存 BPS・状態定義と現行自動化の整合を確認する。品質評価と完了可否の分離は既存2 BPS に従った。
- 再開・監査・ID復旧は、カタログの単位を保ち、追跡可能性の確認結果を共通成果としてまとめた。履歴確認の後に必要な再開・識別復旧だけを行い、監査のみの場合は状態を変えない。監査結果の自動保存機能があるとは記載していない。
- ID が重複した際にどちらを移すかは実装とガイドだけでは決まらない。resume-audit の `U-01` に `_UNDECIDED_` として記録し、担当者が対象を一意に選ぶまで変更せず、復旧範囲と判断根拠を補う扱いとした。

### 5.3. 検証と後続作業

- 3文書のトリガー、処理の分岐・例外、業務成果と受入条件を机上で対応付けた。単なる履歴閲覧、先行未完了による非起動、項目の reopen と中断実行の resume を区別した。
- 変更4文書への Prettier 整形、`node --import tsx tools/catalog-validate-if-configured.mjs`、`npm run validate:history-links`、`node --import tsx src/specdojo.ts register build --project prj-0001` は終了コード0。カタログ検証は未作成成果物や既存の参照等の警告を伴うが、対象の `dct-business-model-bps.yaml` は成功した。登録簿の再生成は派生ビューだけを出力し、状態遷移は行っていない。Markdown・frontmatter・Mermaid など指定された親検証は runner が実行する。
- 型の grade は完了条件どおり executor では流していない。統合後にオーケストレーターが3文書を評価する。
- result は pipeline の reporter・runner が更新する。上記の判断・未決事項と grade の引き継ぎを報告の `handoff` にも残す。
- 成果物カタログ、sf-index、bes-index、既存 BPS、登録簿の状態、保護された設定は変更していない。

### 5.4. CHANGELOG に書く事項

なし。製品の業務仕様3件の追加であり、CLI の動作や配布設定の変更はない。

## 6. 関連ドキュメント

- [[specdojo:bps-rulebook|業務プロセス仕様 作成ルール]]
- [[bes-index|業務イベント一覧]]、[[sf-index|システム化機能一覧]]
- [[cdfd-overview|概念データフロー図（全体概要）]]、[[cdfd-uc-register|登録簿起票から完了まで]]
- [[bps-task-completion|タスク完了]]、[[bps-deliverable-evaluation|成果物評価]]
- [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V：BPS 作成後の対応照合]]
