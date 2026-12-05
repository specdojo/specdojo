---
specdojo:
  id: prj-0001:pjr-pcbp-update-post-install-compare
  type: project
  status: deprecated
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: rejected
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T10:41:29Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T12:00:48Z"
  conclusion: 不具合ではなかった。利用側が update の出力を grep -vE '^CHANGELOG|^  - \.' で絞って読み、. で始まるパスの 29 ファイルを隠していた。update は版を上げた後も正しく示していた（利用側と本家の両方の再現で確認）
---

# PJR-PCBP 版を上げた後の update が、配ったファイルの差分を見落とす

## 1. 課題内容

`specdojo update --no-interactive` で版を上げた後、配ったファイルの比較が `lefthook` の 3 ファイル（`lefthook.yml` と `tools/` の 2 ファイル）しか示さず、雛形と違う 30 近いファイルを違うと示さなかった

## 2. 入力

- 利用側（coderdojo-lessons-specdojo）で 0.9.2 から `npx specdojo@0.13.0 update --to 0.13.0` を流した（2026-12-05）。版を上げる前の `--dry-run` では、オーケストレーターの定義・`.specdojo/claude/settings.edit.json` など 31 ファイルが違うと示された。
- `--no-interactive` で版を上げた直後の出力では、違うファイルとして `lefthook.yml` と `tools/` の新しい 2 ファイルだけが示された。diff で比べると、`.claude/agents/specdojo-orchestrator.md` などは `node_modules/specdojo/templates` と違ったままだった。
- 上げた後の比較が、入った版の雛形を「前の版」として扱っている可能性がある。`config scaffold --provider <name> --force` で雛形にそろえて回避した。
- 2026-12-05 追記（利用側のオーケストレーター）: 本家の確認の依頼を受けて調べ直した結果、**この不具合は利用側の報告の誤りだった**。利用側は `update` の出力を `grep -vE '^CHANGELOG|^  - \.'` で絞ってから読んでいた。CHANGELOG の行を除くつもりの `^  - \.` が、`.` で始まるパスの行をすべて消し、`lefthook.yml` と `tools/` の 2 ファイルを除く 29 ファイルを隠していた。`update` は版を上げた後も、正しく示していた。
- 再現（2026-12-05）: 版を上げる直前の commit（`d0b5a8f`、0.9.2）から別の clone を作り、実際と同じく `exec-defaults.yaml` の変更を当ててから流した。版を上げる前の `npx specdojo@0.13.0 update --to 0.13.0 --dry-run --no-interactive` と、版を上げる `--no-interactive` は、どちらも同じ 32 ファイルを違うと示した（skill 10、agy 6、claude 5、codex 3、copilot 2、opencode 3、lefthook 3。ほかに比べられない `.devcontainer/devcontainer.json` が 1 つ）。違いは、後者の末尾に `Changed files: package.json / package-lock.json` が付くことだけだった。同じ絞り込みを正しい出力に当てると、報告と同じ 3 行だけが残る。
- 版を上げる前の `.specdojo/agent-members.yaml` の provider: antigravity 5・claude 5・codex 5・copilot 3・opencode 3（ほかに alias 18）。
- init した版と手直し: 2026-10-18 に `specdojo@^0.4.0` で導入し、0.4.2・0.4.5・0.7.0 のころを経て 0.9.2 に上げた。配ったファイルは手で直していた（オーケストレーターの定義・`.specdojo/claude/settings.*.json`・opencode の agent 定義・agy の設定・`lefthook.yml`）。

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

提供された 0.9.2 と 0.13.0 の tarball を展開し、一時リポジトリの `node_modules/specdojo` に 0.9.2 を配置した。旧版の Claude orchestrator を利用側にコピーし、0.13.0 の CLI から更新先 tarball を指定した `--dry-run --no-interactive` は、同ファイルを `stale` として含む 11 ファイルを示した。

実際の `--no-interactive` は、オフラインの npm cache に依存パッケージ `ajv` がなく `ENOTCACHED` で停止した。代わりに npm の実行を tarball の展開による `node_modules/specdojo` の置換に差し替えた試行では、更新後も同じ 11 ファイルが表示され、報告された見落としは再現しなかった。この試行は npm の実際の導入処理や利用側の構成を再現していない。原因は未確定のため修正と統合テストの追加は行っていない。

完了条件の「再現できない場合は、試した条件と結果を対応結果に書いて止まる」に従い、報告の現象は再現できなかったものとして止まる。コードは変えていない。

### 試した条件と結果

| 試行者           | 条件                                                                                                      | 上げる前（`--dry-run`）                                                       | 上げた後（`--no-interactive`）  | 結果             |
| ---------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------- | ---------------- |
| executor         | 0.9.2・0.13.0 の tarball を展開。旧版の Claude orchestrator を写し、npm の導入を tarball 展開に差し替えた | 11 ファイル                                                                   | 同じ 11 ファイル                | 現象は再現しない |
| executor         | 同条件で実際の npm 更新を実行                                                                             | -                                                                             | オフラインで `ajv` がなく停止   | 比較に至らず     |
| オーケストレータ | ネットワークのある環境で空のリポジトリに 0.9.2 を入れて init し、`npx specdojo@0.13.0 update --to 0.13.0` | provider が claude のみで 15 ファイル、codex と lefthook の構成で 12 ファイル | 上げる前と同じ 15 / 12 ファイル | 現象は再現しない |

原因は未確定のため、修正と統合テストの追加は行っていない。利用側（coderdojo-lessons-specdojo）の構成にだけ現れる条件が残る。

### CHANGELOG に書く事項

なし（修正は未実施）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]
