---
specdojo:
  id: prj-0001:pjr-pcbp-update-post-install-compare
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: low
  registered_at: "2026-12-05T10:41:29Z"
---

# PJR-PCBP 版を上げた後の update が、配ったファイルの差分を見落とす

## 1. 課題内容

`specdojo update --no-interactive` で版を上げた後、配ったファイルの比較が `lefthook` の 3 ファイル（`lefthook.yml` と `tools/` の 2 ファイル）しか示さず、雛形と違う 30 近いファイルを違うと示さなかった

## 2. 入力

- 利用側（coderdojo-lessons-specdojo）で 0.9.2 から `npx specdojo@0.13.0 update --to 0.13.0` を流した（2026-12-05）。版を上げる前の `--dry-run` では、オーケストレーターの定義・`.specdojo/claude/settings.edit.json` など 31 ファイルが違うと示された。
- `--no-interactive` で版を上げた直後の出力では、違うファイルとして `lefthook.yml` と `tools/` の新しい 2 ファイルだけが示された。diff で比べると、`.claude/agents/specdojo-orchestrator.md` などは `node_modules/specdojo/templates` と違ったままだった。
- 上げた後の比較が、入った版の雛形を「前の版」として扱っている可能性がある。`config scaffold --provider <name> --force` で雛形にそろえて回避した。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
