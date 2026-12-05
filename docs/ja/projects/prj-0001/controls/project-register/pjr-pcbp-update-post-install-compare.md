---
specdojo:
  id: prj-0001:pjr-pcbp-update-post-install-compare
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T10:41:29Z"
  due_on: "2026-12-17"
  block_reason: "executor reported incomplete: 実際の npm 更新はオフライン依存不足で停止し、tarball の展開で代替した試行でも現象を再現できなかったため、修正は未完了。"
---

# PJR-PCBP 版を上げた後の update が、配ったファイルの差分を見落とす

## 1. 課題内容

`specdojo update --no-interactive` で版を上げた後、配ったファイルの比較が `lefthook` の 3 ファイル（`lefthook.yml` と `tools/` の 2 ファイル）しか示さず、雛形と違う 30 近いファイルを違うと示さなかった

## 2. 入力

- 利用側（coderdojo-lessons-specdojo）で 0.9.2 から `npx specdojo@0.13.0 update --to 0.13.0` を流した（2026-12-05）。版を上げる前の `--dry-run` では、オーケストレーターの定義・`.specdojo/claude/settings.edit.json` など 31 ファイルが違うと示された。
- `--no-interactive` で版を上げた直後の出力では、違うファイルとして `lefthook.yml` と `tools/` の新しい 2 ファイルだけが示された。diff で比べると、`.claude/agents/specdojo-orchestrator.md` などは `node_modules/specdojo/templates` と違ったままだった。
- 上げた後の比較が、入った版の雛形を「前の版」として扱っている可能性がある。`config scaffold --provider <name> --force` で雛形にそろえて回避した。

## 3. 影響範囲

| 観点         | 影響                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `src/update/run.ts` と、配ったファイル・生成物の差分の比べ方（`src/update/scaffold-drift.ts`・`generated-drift.ts`） |
| スケジュール | 期限 12/17                                                                                                           |
| コスト       | 再現の統合テストと直し                                                                                               |
| 品質         | 版を上げた後も、雛形と違う配ったファイルを見落とさずに示す                                                           |
| 関係者       | DEV、版を上げる利用者                                                                                                |

## 4. 対応方針

| 項目     | 内容                                                                                                            |
| -------- | --------------------------------------------------------------------------------------------------------------- |
| 原因     | 未確定。版を上げた後の比べ方で、比べる元（前の版の描画）が入った後の版の雛形になっている可能性がある            |
| 対応策   | 先に統合テストで再現して原因を決め、版を上げる前（`--dry-run`）と上げた後で、示すファイルの組がそろうように直す |
| 依存事項 | なし                                                                                                            |
| 完了条件 | 下の一覧                                                                                                        |

完了条件:

- 旧い版（雛形が今と違う版）を入れた一時的なリポジトリで `update --no-interactive` を流し、版を上げる前の `--dry-run` が示すファイルと、上げた後の出力が示すファイルを比べる統合テストを作り、報告の現象（上げた後に lefthook の 3 ファイルしか示さない）を再現する。再現できない場合は、試した条件と結果を対応結果に書いて止まる。
- 原因を対応結果に書き、版を上げた後も、利用者が直していない古い雛形のファイル（`stale`）と利用者が直したファイル（`modified`）を見落とさずに示すよう直す。
- 上の統合テストで、上げる前と上げた後で示すファイルの組がそろうことを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
