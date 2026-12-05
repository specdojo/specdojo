---
specdojo:
  id: prj-0001:pjr-v303-migrate-run-records-moves-missing
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-05T13:44:22Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T14:07:00Z"
  conclusion: plan か result が欠けた組は移す対象と参照の書き換えから外して古い置き場に残し、missing に残したファイルと理由を出すようにした。--dry-run と実際の実行で同じ組を示す
---

# PJR-V303 移行のスクリプトが、dry-run で移せないと示した記録を実際には移す

## 1. 課題内容

dist/migrations/migrate-run-records.js は dry-run で missing（plan がない）と示した result を実際の実行では今の置き場へ移し、移した先で exec validate --records-only が plan と evidence の欠落の ERROR になる

## 2. 入力

- 由来: prj-0002 の PJR-VJK8（prj-0001 の PJR-WG00 のスクリプトで、prj-0002 の古い置き場の記録を移す、2026-12-05）。
- dry-run の結果は moves 166・updates 93・missing 1・skipped 0 で、missing は stem pjr-g4qn-20261011T082829Z-0c63（missing: plan）だった。実際に流した結果も同じ件数を出したが、その result（execution/exec/results/pjr-g4qn-20261011T082829Z-0c63-result.md）も execution/runs/register/PJR-G4QN/20261011T082829Z-0c63/result.md へ移していた。
- 移した後、exec validate --project prj-0002 --records-only が、その run の evidence.json と plan.md の欠落（[missing] required run record is missing or not a regular file）で失敗した。prj-0002 では、その 1 件だけを古い置き場へ戻して検査を通し、165 ファイルの移行を commit した（7ebb4fdd00）。
- ほかの project で流しても同じことが起きる見込み。直し方（missing の記録を移さない、移した件数と dry-run の件数の違いを示す、など）は prj-0001 で決める。

## 3. 影響範囲

| 観点         | 影響                                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------- |
| スコープ     | `src/migrations/migrate-run-records.ts` の移す対象の決め方と、その統合テスト                   |
| スケジュール | 期限 12/17。移行のスクリプトは v0.14.0 で初めて配るため、v0.14.0 に含める                      |
| コスト       | 移す対象から欠けた組を外す直しと、統合テスト                                                   |
| 品質         | `--dry-run` と実際の実行で同じ組を示し、移した後に `exec validate --records-only` が通る       |
| 関係者       | DEV、移行のスクリプトを流す各 project のオーケストレーター（prj-0002 は 1 件を戻して済ませた） |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                      |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `src/migrations/migrate-run-records.ts` は、plan か result が欠けた組を `missing` に数えるだけで、移す対象から外していない                                |
| 対応策   | 利用者の判断（2026-12-05）: 欠けた組は移さずに古い置き場に残す（古い置き場は `exec validate` の検査の対象外）。`--dry-run` と実際の実行で示す組をそろえる |
| 依存事項 | なし                                                                                                                                                      |
| 完了条件 | 下の一覧                                                                                                                                                  |

完了条件:

- plan か result が欠けた組（`missing`）に属するファイルは、移す対象（`moves`）と参照の書き換え（`updates`）から外し、古い置き場に残す。`missing` の出力には、残したファイルの一覧と、残した理由を足す。
- `--dry-run` と実際の実行で、`moves`・`updates`・`missing` が同じになることを、実際の Git の統合テストで確かめる。prj-0002 の `pjr-g4qn-20261011T082829Z-0c63`（plan が無く result だけがある）と同じ形の fixture で、移した後に `exec validate --records-only` が通ることも確かめる。
- 移行の手順のガイド（PJR-WG00 で書いた節）の、移せない記録の扱いを直す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（v0.14.0 で初めて配るスクリプトのため、0.14.0 の節で WG00 の行と一緒に扱える文案にする）。

## 5. 対応結果

### 解決内容

- `src/migrations/migrate-run-records.ts` を修正し、plan または result が欠けた組（`missing`）に属するファイル（残っている plan または result と、結び付く evidence）を `moves` と `updates` から除外して旧配置（`execution/exec/`）に残すようにした。`execution: human` を明記した result 単独の記録は plan を必要としないため、`missing` とせずそのまま移行する。
- `RecordMigration` の `missing` 出力に、旧配置へ残したファイル一覧（`files`）と残した理由（`reason`）を追加した。`--dry-run` と本実行で同じ `moves`・`updates`・`missing` を出力し、他のそろった組の移行は止めない。
- `tests/src/migrations/migrate-run-records.test.ts` と `tests/src/migrations/migrate-run-records.integration.test.ts` を更新・追加し、prj-0002 の `pjr-g4qn-20261011T082829Z-0c63`（plan がなく result のみ）と同形の fixture および evidence 付き欠落 fixture について、`--dry-run` と本実行の出力一致、欠落組と参照の未変更、移行後の `exec validate --records-only` 通過、再実行時の `moves` 空を確認するテストを整備した。
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] の 2.3.2 節を更新し、`missing` に属するファイルを旧配置へ残す仕様と、出力項目（`files`・`reason`）・配置検査・再実行時の挙動・利用者の対応手順を反映した。

### 確認結果と再発防止策

- executor では Prettier による整形、`npm run build` による `dist/migrations/migrate-run-records.js` の生成確認、`npm run validate:history-links`、`npm run validate:catalog` を確認した。
- `typecheck`・`lint:ts`・`test:unit`・`test:integration`・`lint:md` などの親検証コマンドは、pipeline 規約に従い親 runner で実行・確定する。
- 再発防止として、実際の Git リポジトリで `--dry-run` と本実行の JSON 出力が完全一致すること、および欠落組を含む状態で本実行後に `exec validate --records-only` が通ることを統合テストで固定した。

### CHANGELOG に書く事項

- 区分: Added（v0.14.0 の `PJR-WG00` の行に統合して記載）
- 行の文案: npm 配布物に、旧実行記録を移す独立スクリプト `dist/migrations/migrate-run-records.js` を追加しました。`--project` と `--dry-run` で対象を確認し、`execution/exec/plans`・`results`・`evidence` を短い `execution/runs/` の配置へ `git mv` で移せます。plan または result が欠けた組は `moves`・`updates` から外して旧配置に残し、残したファイル一覧と理由を `missing` に出力するため、移行後の `exec validate --records-only` が通ります。使い方は [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]] を参照してください（PJR-WG00・PJR-V303）。

## 6. 関連ドキュメント

- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
- [[prj-0001:pjr-wg00-migrate-run-records-script|PJR-WG00 古い置き場の実行記録を今の置き場へ移す移行のスクリプトを用意する]]
