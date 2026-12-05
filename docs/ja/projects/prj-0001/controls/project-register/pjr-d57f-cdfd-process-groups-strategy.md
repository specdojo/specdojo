---
specdojo:
  id: prj-0001:pjr-d57f-cdfd-process-groups-strategy
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-01T14:27:00Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T16:26:30Z"
  conclusion: track cdfd-process-groups の strategy と track を作った。7 文書 × 5 段の 35 タスクで、タスク ID は `T-CDFD-PROCESS-GROUPS-<4 桁>` の形になった。
  derived_from:
    - PJR-0YZX
  depends_on:
    - PJR-NV08
  approach: strategy-planning
  targets:
    - track:cdfd-process-groups
---

# PJR-D57F プロセスグループ別の CDFD の strategy と track を作る

## 1. 概要

track cdfd-process-groups の strategy を作り、schedule build で track を作る。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- track `cdfd-process-groups` の strategy（`sch-strategy-cdfd-process-groups.yaml`）を作る。範囲は `dct-data-flow` のプロセスグループ別の CDFD の 7 項目とする。`approach_rules` の intent は、今の SpecDojo のコマンドと runner の動きから復元するため `reflect-implementation` を基本とし、違う intent が要る項目があれば理由を書く。
- `schedule strategy generate --track cdfd-process-groups` で strategy を生成し、`schedule build --track cdfd-process-groups` で track を作る。担当のロールは BA を基本とし、確定（finalize）は人のタスクにする。
- 作った track で、タスク ID が 28 文字を超えるものは `T-CDFD-PROCESS-GROUPS-<4 桁>` の形になることと、成果物と段の対応を、個票の対応結果に表で書く。
- `exec validate`・`npm run -s lint:md`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                           | 担当 | 状態 | メモ                                                                |
| --- | ------------------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------- |
| 1   | epic・既存カタログ・Kata・schedule 設計を確認し、scope・intent・担当を宣言する | BA   | done | プロセスグループ別 7 件、全件実装反映                               |
| 2   | strategy の生成差分を確認して保存し、track を生成する                          | BA   | done | 35 タスク、3 ゲート、1 ドメイン完了マイルストーン                   |
| 3   | タスク ID・段・依存・担当を照合し、整形・検証を行う                            | BA   | done | sandbox 内の検証は成功。親検証とホスト側の refresh は後続へ引き継ぐ |

## 5. 対応結果

### 5.1. 範囲・intent・担当の判断

- 親の [[prj-0001:pjr-0yzx-cdfd-process-groups|PJR-0YZX]] は `domains: [data-flow]`、`depends_on` の指定なし。対象の既存 strategy はなく、互換用 `tml-index.yaml` にも当該 track はない。dashboard と strategy が共用するカタログ検出はファイル名ではなく `domain` を照合し、`data-flow` は [[prj-0001:dct-data-flow|データフローのカタログ]] 1 ファイルに解決する。他のカタログも依存を確認し、この track の対象には加えなかった。
- [[prj-0001:pjr-nv08-cdfd-process-groups-catalog|PJR-NV08]] の決定どおり、「プロセスグループ別 CDFD」群の 7 件を `scope.catalogs[].local_ids` に列挙した。`include_kinds: [work]` とし、全体概要・ユースケース別・アーカイブ項目は選ばない。カタログパスはリポジトリルートを起点とする `/docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-flow.yaml`。
- 全件を `intent: reflect-implementation` とした。現行コマンドと runner の動きを復元する目的に一致し、24 件の `evidence_refs` の参照先も実在するため、生成器が `retrofit` profile を導出した。例外の intent はない。この intent の導出は解決済み実装根拠を条件とし、Kata の grade を選択条件としないため、追加評価・`kata_target`・`bootstrap_scope`・人の context 記入は不要と判断した。
- 主担当は個票の指定とロール一覧に基づき、7 件すべての `owner_rules` に BA を宣言した。`done_criteria.roles` からは導出していない。初回 dry-run ではゲート・マイルストーンの担当が未解決だったため、`--default-owner BA` を加え、それらも BA とした。
- [[specdojo:sch-rulebook|スケジュール作成ルール]] と [[specdojo:schedule-design-guide|Schedule 設計ガイド]] の標準 profile に従い、実装反映 → 磨き込み → 冗長整理 → 実装照合レビュー → 確定の 5 段を採用した。確定 7 タスクは `execution: human`、他 28 タスクは `agent`。human 用 plan は生成していない。

### 5.2. 生成した成果物とタスク ID

- [[prj-0001:sch-strategy-cdfd-process-groups|スケジュール戦略（cdfd-process-groups）]]: scope・intent・担当を宣言した入力から `schedule strategy generate --project prj-0001 --track cdfd-process-groups --default-owner BA --dry-run` で差分を確認し、同じ引数の `--force` で標準の段・ゲート・マイルストーンを保存した。
- [[prj-0001:sch-track-cdfd-process-groups|スケジュールトラック（cdfd-process-groups）]]: `schedule build --project prj-0001 --track cdfd-process-groups` で 35 タスクを生成した。track は直接編集していない。
- [[prj-0001:sch-milestones|マイルストーン一覧]]: 今回の 3 ゲートとドメイン完了の計 4 件を追加した。build が併せて変更した旧 track の依存リストの並びは元に戻し、既存マイルストーンの内容が変わっていないことを照合した。

基本形式が 28 文字を超える全 35 件は、`T-CDFD-PROCESS-GROUPS-<4 桁>` の形（26 文字）で保存された。末尾は登録簿と同じ英数字集合から採る 4 桁で、全 ID が一意。各セルは生成された実 ID を示す。

| 成果物                | 実装反映 010                 | 磨き込み 070                 | 冗長整理 080                 | 実装照合レビュー 090         | 確定 140                     |
| --------------------- | ---------------------------- | ---------------------------- | ---------------------------- | ---------------------------- | ---------------------------- |
| `cdfd-project-config` | `T-CDFD-PROCESS-GROUPS-B7E5` | `T-CDFD-PROCESS-GROUPS-EJG1` | `T-CDFD-PROCESS-GROUPS-K9YG` | `T-CDFD-PROCESS-GROUPS-CHAX` | `T-CDFD-PROCESS-GROUPS-GE89` |
| `cdfd-register`       | `T-CDFD-PROCESS-GROUPS-R9M0` | `T-CDFD-PROCESS-GROUPS-Q0VQ` | `T-CDFD-PROCESS-GROUPS-Y365` | `T-CDFD-PROCESS-GROUPS-A9D5` | `T-CDFD-PROCESS-GROUPS-P67D` |
| `cdfd-schedule`       | `T-CDFD-PROCESS-GROUPS-EFGT` | `T-CDFD-PROCESS-GROUPS-ZXXT` | `T-CDFD-PROCESS-GROUPS-5R15` | `T-CDFD-PROCESS-GROUPS-45EH` | `T-CDFD-PROCESS-GROUPS-A6AR` |
| `cdfd-routine`        | `T-CDFD-PROCESS-GROUPS-ENNF` | `T-CDFD-PROCESS-GROUPS-FH7N` | `T-CDFD-PROCESS-GROUPS-2P3V` | `T-CDFD-PROCESS-GROUPS-G70F` | `T-CDFD-PROCESS-GROUPS-S93Q` |
| `cdfd-exec-cycle`     | `T-CDFD-PROCESS-GROUPS-02BE` | `T-CDFD-PROCESS-GROUPS-6PQZ` | `T-CDFD-PROCESS-GROUPS-9H5K` | `T-CDFD-PROCESS-GROUPS-5ZHN` | `T-CDFD-PROCESS-GROUPS-3D4Q` |
| `cdfd-deprecation`    | `T-CDFD-PROCESS-GROUPS-WAH2` | `T-CDFD-PROCESS-GROUPS-6JS1` | `T-CDFD-PROCESS-GROUPS-K1NB` | `T-CDFD-PROCESS-GROUPS-BFX4` | `T-CDFD-PROCESS-GROUPS-9ECK` |
| `cdfd-orchestrator`   | `T-CDFD-PROCESS-GROUPS-FWF4` | `T-CDFD-PROCESS-GROUPS-ATXE` | `T-CDFD-PROCESS-GROUPS-5QQ1` | `T-CDFD-PROCESS-GROUPS-VFFS` | `T-CDFD-PROCESS-GROUPS-8YVF` |

### 5.3. 依存と完了判定の注意

- 最初の 6 文書の `depends_on` は scope 外の既存文書 `cdfd-overview` を参照する。全体概要は調査入力として参照し、この track に作成タスクを加えない。Orchestrator の実装反映は他 6 文書の実装反映タスクに依存する。これは共通の初回ゲートまでを依存境界にする生成規則と一致する。
- 3 ゲートが各段の 7 タスクを待つこと、各文書の段が直前の段を待つことを照合した。ドメイン完了マイルストーンは、既存生成器の「カタログ依存で末端になる文書の finalize」規則により `cdfd-orchestrator` の確定だけを待つ。他 6 文書の確定を推移的には待たないため、これだけを epic の完了根拠にしてはならない。親 epic の完了条件どおり全 35 タスクの完了を確認する。生成器の一般的な改善を別項目にするかはオーケストレーターへ引き継ぐ。

### 5.4. 検証結果と引き継ぎ

- 本体の起動手順に従い `npm run build` 後の `npm start --` で CLI を実行した。strategy generate と schedule build は成功した。
- 保存後の strategy generate の dry-run は `Unchanged`（35 タスク、4 マイルストーン）。`register build --project prj-0001` も成功した。
- `exec validate --project prj-0001` は成功。旧 `data-flow`・`data-flow-pdca` の生成差分、過去イベントの未定義 ID、未宣言 sample の警告は対象外として残した。実行中の evidence 未作成の警告は後続 reporter / runner が扱う。
- `node --import tsx tools/catalog-validate-if-configured.mjs` は成功。未作成文書など既存の警告は残る。
- strategy・track・milestones の `validate:schema:file` と、変更 YAML の Prettier 整形は成功した。7 件の intent・担当の網羅、24 件の根拠パス、全タスクの段・ID・依存、既存マイルストーンの不変も機械的に照合した。
- `exec refresh --project prj-0001` は検証後、sandbox 外の Git 共通領域で同期ロックを作れず `EROFS` となった。設定を変えず、統合後のホスト側で `npm start -- exec refresh --project prj-0001` を再実行する必要がある。
- `npm run validate:history-links` は個票の記録後に成功した。Markdown lint を含む設定済みの親検証は pipeline の指示に従い後続 runner に委ねる。
- カタログ本体・`tml-index.yaml`・保護された設定・`CHANGELOG.md`・result は変更していない。個票の状態も変更していない。新規 strategy / track は `draft` を維持した。

### 5.5. CHANGELOG に書く事項

- なし（プロジェクト内の文書作成計画のみ）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-0yzx-cdfd-process-groups|PJR-0YZX]]: 親 epic。
- [[prj-0001:pjr-nv08-cdfd-process-groups-catalog|PJR-NV08]]: 対象 7 件とカタログ依存の判断根拠。
- [[prj-0001:dct-data-flow|データフローのカタログ]]: scope と実装根拠の正本。
- [[specdojo:sch-rulebook|スケジュール作成ルール]]、[[specdojo:schedule-design-guide|Schedule 設計ガイド]]: profile・短縮 ID・生成規則。
