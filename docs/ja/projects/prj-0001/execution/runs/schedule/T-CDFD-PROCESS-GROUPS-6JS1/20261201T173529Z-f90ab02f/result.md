---
specdojo:
  id: prj-0001:xer-t-cdfd-process-groups-6js1-20261201t173529z-f90ab02f
  type: exec-result
  task_id: T-CDFD-PROCESS-GROUPS-6JS1
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-CDFD-PROCESS-GROUPS-6JS1/20261201T173529Z-f90ab02f/plan.md
  started_at: "2026-12-01T17:35:39.666Z"
  completed_at: "2026-12-01T17:41:59.315Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cdfd-deprecation
---

# Edit Result

## 1. 実施内容

- 成果物 `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md` を rulebook、recipe、D2 記法、全体概要および実装エビデンスと照合し、磨き込みを行った。
- 既存の草案が `done_criteria` を満たしていたため、共通規約に基づき `cdfd-orchestrator` を指すバッククォート仮置きを wikilink に修正する最小限の変更にとどめた。

## 2. 変更ファイル

- `docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md`: 共通規約に従い、`cdfd-orchestrator` への参照をバッククォート仮置きから wikilink へ修正した。

## 3. 申し送り

- 加筆・修正の根拠: 既存の `cdfd-orchestrator` を指すバッククォート仮置きが、適用範囲の対象外とグループ外への委譲の表に 1 か所ずつあった。共通規約（既存文書は `[[id|title]]` で書く）に従い、ほかの委譲先と同じ wikilink に置き換えた。表のセルでは `|` をエスケープした。ほかの記述は rulebook の必須要素と禁止事項に照らして不備がなく、`done_criteria`（BA・ARC・QE・PO）も満たしていたため変えていない。削除・統合した記述はない。
- 実践の型の適用: `cdfd-rulebook` を構造の基準とし、`cdfd-d2-rulebook`（レーン・手順の番号・データストアをレーン外に置くこと・注記）、`cdfd-recipe`（仕上げチェック・レビュー観点）、`cdfd-sample`（形式の参照のみ）を読んで照合した。`cdfd-mermaid-rulebook` は、全体概要の凡例が D2 を採っているため適用外とした。
- 実装エビデンス（`src/deliverable/trash.ts`・`src/deliverable/deliverable.ts`）と照合した結果: `E-13-02`〜`E-13-06`（カタログに `local_id` がない・文書がない・移動先が既にある・対象外の配置・`path` を書き換えた後の確認に失敗）と `E-13-07`（status が deprecated でなければ警告して続行）は、現在の動作と食い違わない。
- 未決事項は 2 件とも残した（決定者の判断が要るため）: `E-13-07` で状態が廃止でない文書の移動を止めるか（PO・ARC）、後継文書のない廃止の扱い（PO・PM）。どちらも `stsd-deliverable` の確定前に決める。
- 適用外の検証: `npm run validate:history-links`（変更したのは product 成果物 `cdfd-deprecation.md` だけで、plan・result・個票は変更していない）
- 適用外の検証: `npm run validate:catalog`（変更は `docs/ja/product/` 配下だけで、`docs/ja/projects/` には及んでいない）

## 4. 進め方と実践の型の適用

fully-guided
