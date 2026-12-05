---
specdojo:
  id: prj-0001:pjr-c816-bps-config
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
  registered_at: "2026-11-30T14:34:45Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-05T23:04:24Z"
  conclusion: BPS の文書（config-change-proposal-approval・config-change-evaluation・config-change-apply-verify）を作り、型の grade がすべて pass した
  derived_from:
    - PJR-AK5V
---

# PJR-C816 稼働構成管理（P-12）の BPS を作る

## 1. 概要

業務プロセス領域 P-12 の BPS（bps-config-change-evaluation・bps-config-change-proposal-approval・bps-config-change-apply-verify）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-config-change-evaluation`・`bps-config-change-proposal-approval`・`bps-config-change-apply-verify` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-12 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                               | 担当               | 状態 | メモ                                                                           |
| --- | -------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------ |
| 1   | コマンド・ガイド・登録簿から P-12 の流れを復元する | BA（executor）     | done | `exec handoff apply`・`update`・`kata`・保護機構とガイド・運用メモを照合した   |
| 2   | `bps-config-change-evaluation` を作る              | BA（executor）     | done | 変更対象の層・要否・影響・承認範囲の評価                                       |
| 3   | `bps-config-change-proposal-approval` を作る       | BA（executor）     | done | 構成案の 4 項目、権限と安全の境界、人間の承認                                  |
| 4   | `bps-config-change-apply-verify` を作る            | BA（executor）     | done | 申し送りの適用・版の更新・手作業の 3 経路の反映と検証、再開の要求              |
| 5   | sf-index・bes-index・CDFD・既存 BPS との照合       | BA（executor）     | done | 食い違いは対応結果に記録した                                                   |
| 6   | 型の grade                                         | オーケストレーター | open | agent を起動するため executor では流さない。統合の後にオーケストレーターが流す |

## 5. 対応結果

### 5.1. 実施内容

- 成果物カタログ `dct-business-model-bps` の `base_path` と `path` に従い、[[bps-config-change-evaluation|構成変更・変更要件評価]]、[[bps-config-change-proposal-approval|構成案作成・承認]]、[[bps-config-change-apply-verify|設定変更・検証]] を `draft` で作った。
- 中身は 2026-12-01 時点の `src/exec/handoff.ts`・`src/update/run.ts`・`src/kata/command.ts`・`src/shared/specdojo-config.ts`・`src/exec/agent-protected-config.ts` と、exec設定ガイド・exec運用ガイド・Quick Start ガイド・実践の型活用ガイド・運用メモ `pm-orchestrator-playbook.md`、登録簿の PJR-BJH6・PJR-RCVS から復元した。読み取れない点は各 BPS の未決事項に `_ASSUMPTION_` / `_UNDECIDED_` と根拠のファイルで示した。

### 5.2. 決めた点と理由

- 3 件の境界: 評価は「稼働構成を変える要否・影響・承認範囲」まで、構成案作成・承認は「反映できる差分をそろえ人間が判断する」まで、設定変更・検証は「実行の外での反映・記録・検証と再開の要求」とした。カタログの `overview` と、agent が提案し人が実行の外で適用する現行の分担（exec設定ガイドの変更ガードの節）に合わせるため。
- 処理の CDFD プロセス列は、カタログの概要の範囲指定に従い `P-12-01`（評価・承認）と `P-12-02`（反映・検証）とした（`_ASSUMPTION_`）。CDFD に個別番号がないため、P-13 の BPS と同じ扱いにした。
- 主担当は CDFD の主な担当に従い ARC とした。承認者は「承認の権限を持つ人間」とし、ロールは未決とした（CDFD に承認のロールがなく、運用メモは利用者の承認とするため）。
- 反映の経路は、申し送りの適用（`exec handoff apply`）・版の更新（`update`）・手作業の反映（運用メモの作業ブランチでの反映、Kata の eject など）の 3 つに分け、同じ業務成果へ収束するとして 1 文書にまとめた。
- 権限と安全の境界の違反（agent に保護された設定を書かせる変更など）は、承認でも許さないとした。agent 用の解除手段がないという exec設定ガイドの記述に拠る。
- 反映後の検証の失敗では反映を戻さず、直す変更を新しい変更要求として扱うとした（`_UNDECIDED_`）。現行の仕組みが記録の後に検証し、自動では戻さないため。

### 5.3. 照合で見つけた食い違い（PJR-AK5V の材料）

- カタログは 3 件を `P-12-01`・`P-12-02` に割り当てるが、`cdfd-overview` には領域 `P-12` しかない。
- sf-index の `SF-SETUP-02` は代表 BPS を `bps-config-change-evaluation` とするが、照合表の概要「承認済みの変更だけの反映と、反映後の検査による不備の検出」は `bps-config-change-apply-verify` の内容に当たる。
- sf-index の `SF-SETUP-02` は CLI に `config`・`project` を挙げるが、現行の反映は `exec handoff apply`・`update`・`kata`（`status`・`eject`）が担う。`config` は `show`（実効の値の確認）と `scaffold`（配布）だけが関わる。
- カタログの `bps-config-change-apply-verify` の概要は反映先に「成果物カタログ」を含めるが、CDFD の `P-12` は成果物カタログへ書かない。BPS 側では含めず、`P-03` に委ねた（同 BPS の未決事項）。
- bes-index には `P-12` の起点 `bes-runtime-config-change-requested` しかなく、承認・反映の完了に当たるイベントはない。BPS 側では領域内の引き渡しとした。
- CDFD は `pm-members.yaml` を稼働構成のプロジェクト層に含めるが、保護機構は通常の成果物として扱い agent が書ける。BPS 側では、保護されていないプロジェクト層の設定も変更の前に人間の承認を要するとした（`bps-config-change-evaluation` の `S-04`）。
- 既存 BPS のうち `bps-task-edit`・`bps-routine-job-run`・`bps-task-selection-preparation` は `P-12` への引き渡しを書いており、今回の 3 件と食い違わない。`bps-task-completion`・`bps-deliverable-evaluation` とは扱う領域が重ならない。

### 5.4. CHANGELOG に書く事項

- なし（プロジェクトの製品仕様文書の追加で、SpecDojo の利用者向けの変更を含まないため）。

### 5.5. 残課題

- 型の grade は統合の後にオーケストレーターが流す。

## 6. 関連ドキュメント

- 成果物: [[bps-config-change-evaluation|構成変更・変更要件評価]]、[[bps-config-change-proposal-approval|構成案作成・承認]]、[[bps-config-change-apply-verify|設定変更・検証]]
- 根拠: [[cdfd-overview|概念データフロー図（全体概要）]]、[[bes-index|業務イベント一覧]]、[[sf-index|システム化機能一覧]]、[[specdojo:exec-config-guide|exec設定ガイド]]、[[prj-0001:pm-orchestrator-playbook|オーケストレーター運用メモ]]
- 追跡先: [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]
